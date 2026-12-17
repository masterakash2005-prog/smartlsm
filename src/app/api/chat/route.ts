import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { streamText, type ModelMessage } from "ai";
import { google } from "@ai-sdk/google";
import { parseTutorMode } from "@/lib/tutor-modes";

const MAX_HISTORY_MESSAGES = 24;
const MAX_OUTPUT_TOKENS = 2048;

type IncomingMessage = {
  role?: unknown;
  content?: unknown;
  parts?: unknown;
};

function extractText(message: IncomingMessage): string {
  if (typeof message.content === "string") {
    return message.content.trim();
  }
  if (Array.isArray(message.parts)) {
    return message.parts
      .filter(
        (part): part is { type: "text"; text: string } =>
          typeof part === "object" &&
          part !== null &&
          (part as { type?: unknown }).type === "text" &&
          typeof (part as { text?: unknown }).text === "string"
      )
      .map((part) => part.text)
      .join("")
      .trim();
  }
  return "";
}

function normalizeMessages(raw: unknown): ModelMessage[] {
  if (!Array.isArray(raw)) return [];

  const result: ModelMessage[] = [];
  for (const item of raw) {
    if (typeof item !== "object" || item === null) continue;
    const msg = item as IncomingMessage;
    const role = msg.role;
    if (role !== "user" && role !== "assistant") continue;
    const content = extractText(msg);
    if (!content) continue;
    result.push({ role, content });
  }
  const sliced = result.slice(-MAX_HISTORY_MESSAGES);
  const firstUserIdx = sliced.findIndex((msg) => msg.role === "user");
  return firstUserIdx === -1 ? [] : sliced.slice(firstUserIdx);
}

function formatProviderError(error: unknown, modelId: string): { status: number; message: string } {
  const err = (error ?? {}) as {
    statusCode?: number;
    message?: string;
    data?: { error?: { code?: number; message?: string; status?: string } };
  };

  const upstreamStatus = err.statusCode ?? err.data?.error?.code;
  const rawMessage = err.data?.error?.message || err.message || "Unknown AI provider error.";
  const lower = rawMessage.toLowerCase();

  if (lower.includes("leaked")) {
    return {
      status: 403,
      message:
        "Gemini API key was blocked because it was reported as leaked. Create a new key in Google AI Studio, update GOOGLE_GENERATIVE_AI_API_KEY in .env, and restart the server.",
    };
  }

  if (
    upstreamStatus === 401 ||
    lower.includes("api key not valid") ||
    lower.includes("api_key_invalid")
  ) {
    return {
      status: 401,
      message:
        "Invalid Gemini API key. Check GOOGLE_GENERATIVE_AI_API_KEY in .env and restart the server.",
    };
  }

  if (upstreamStatus === 403) {
    return {
      status: 403,
      message: `Gemini API rejected the request: ${rawMessage}`,
    };
  }

  if (
    upstreamStatus === 429 ||
    lower.includes("quota") ||
    lower.includes("resource_exhausted")
  ) {
    return {
      status: 429,
      message:
        "Gemini API rate limit or quota exceeded. Wait a moment or check your Google AI Studio quota.",
    };
  }

  if (upstreamStatus === 404 || lower.includes("not found")) {
    return {
      status: 502,
      message: `The Gemini model "${modelId}" is unavailable. Set GEMINI_MODEL in .env to a supported model (for example: gemini-3.5-flash-lite).`,
    };
  }

  return {
    status: 502,
    message: `AI Tutor failed to respond: ${rawMessage}`,
  };
}

export async function POST(req: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return new NextResponse("Unauthorized. Please sign in to use the AI Tutor.", {
        status: 401,
      });
    }

    if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY?.trim()) {
      return new NextResponse(
        "AI Tutor is not configured. Add a valid GOOGLE_GENERATIVE_AI_API_KEY to .env and restart the server.",
        { status: 503 }
      );
    }

    let body: { messages?: unknown; courseTitle?: unknown; mode?: unknown };
    try {
      body = await req.json();
    } catch {
      return new NextResponse("Invalid JSON request body.", { status: 400 });
    }

    const messages = normalizeMessages(body?.messages);
    if (messages.length === 0 || messages[messages.length - 1].role !== "user") {
      return new NextResponse("Please enter a question to send to the AI Tutor.", {
        status: 400,
      });
    }

    const courseTitle =
      typeof body?.courseTitle === "string" && body.courseTitle.trim()
        ? body.courseTitle.trim()
        : undefined;

    const mode = parseTutorMode(body?.mode);
    const modelId = process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite";

    const basePrompt = courseTitle
      ? `You are a helpful, encouraging, and highly knowledgeable AI Tutor specifically assisting a student with the course "${courseTitle}".
Your goal is to explain concepts clearly, provide concrete examples, and answer questions about the course material.
Keep your answers clear, well-structured, concise, and supportive.`
      : `You are a helpful AI Tutor for an online learning platform. Help students understand concepts, solve problems, and learn effectively. Be encouraging, clear, well-structured, and concise.`;

    const systemPrompt = `${basePrompt}\n\nTeaching mode (${mode.label}): ${mode.promptAddition}`;

    const result = streamText({
      model: google(modelId),
      system: systemPrompt,
      messages,
      maxOutputTokens: MAX_OUTPUT_TOKENS,
      abortSignal: req.signal,
    });

    const iterator = result.fullStream[Symbol.asyncIterator]();
    let firstText = "";

    while (true) {
      const next = await iterator.next();
      if (next.done) {
        return new NextResponse(
          "AI Tutor returned an empty response. Please try rephrasing your question.",
          { status: 502 }
        );
      }

      const part = next.value;
      if (part.type === "error") {
        console.error("[CHAT_POST_PROVIDER_ERROR]", part.error);
        const formatted = formatProviderError(part.error, modelId);
        return new NextResponse(formatted.message, { status: formatted.status });
      }

      if (part.type === "abort") {
        return new NextResponse("Request cancelled.", { status: 499 });
      }

      if (part.type === "text-delta" && part.text.length > 0) {
        firstText = part.text;
        break;
      }
    }

    const encoder = new TextEncoder();
    const stream = new ReadableStream<Uint8Array>({
      async start(controller) {
        try {
          controller.enqueue(encoder.encode(firstText));

          while (true) {
            const next = await iterator.next();
            if (next.done) break;

            const part = next.value;
            if (part.type === "text-delta" && part.text.length > 0) {
              controller.enqueue(encoder.encode(part.text));
            } else if (part.type === "error") {
              console.error("[CHAT_POST_STREAM_ERROR]", part.error);
              const formatted = formatProviderError(part.error, modelId);
              controller.error(new Error(formatted.message));
              return;
            }
          }

          controller.close();
        } catch (err) {
          controller.error(err);
        }
      },
      async cancel() {
        await iterator.return?.();
      },
    });

    return new Response(stream, {
      status: 200,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
      },
    });
  } catch (error) {
    if (req.signal.aborted) {
      return new NextResponse("Request cancelled.", { status: 499 });
    }
    console.error("[CHAT_POST]", error);
    const modelId = process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite";
    const formatted = formatProviderError(error, modelId);
    return new NextResponse(formatted.message, { status: formatted.status });
  }
}
