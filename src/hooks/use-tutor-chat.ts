"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { DEFAULT_TUTOR_MODE, type TutorModeId } from "@/lib/tutor-modes";

export type TutorMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

interface UseTutorChatOptions {
  courseTitle?: string;
  initialMode?: TutorModeId;
}

function createId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function useTutorChat({
  courseTitle,
  initialMode = DEFAULT_TUTOR_MODE,
}: UseTutorChatOptions = {}) {
  const [messages, setMessages] = useState<TutorMessage[]>([]);
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<TutorModeId>(initialMode);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const abortRef = useRef<AbortController | null>(null);
  const messagesRef = useRef<TutorMessage[]>([]);
  const failedPromptRef = useRef<string | null>(null);

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const sendMessage = useCallback(
    async (rawText?: string, opts?: { isRetry?: boolean }) => {
      const text = (rawText ?? input).trim();
      if (!text || isLoading) return;

      setError(null);
      failedPromptRef.current = null;

      if (rawText === undefined) {
        setInput("");
      }

      const baseHistory = messagesRef.current;
      const userMessage: TutorMessage = {
        id: createId(),
        role: "user",
        content: text,
      };
      const assistantId = createId();

      // When retrying, avoid duplicating the last user message if it's already in history.
      const last = baseHistory[baseHistory.length - 1];
      const historyForRequest =
        opts?.isRetry && last?.role === "user" && last.content === text
          ? baseHistory
          : [...baseHistory, userMessage];

      setMessages(historyForRequest);
      messagesRef.current = historyForRequest;
      setIsLoading(true);

      const controller = new AbortController();
      abortRef.current = controller;

      let assistantCreated = false;
      let streamedText = "";

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: historyForRequest.map(({ role, content }) => ({ role, content })),
            courseTitle,
            mode,
          }),
          signal: controller.signal,
        });

        if (!res.ok) {
          const serverError = (await res.text()).trim();
          throw new Error(serverError || `Request failed (${res.status}).`);
        }

        if (!res.body) {
          throw new Error("The server returned an empty stream.");
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          if (!chunk) continue;

          streamedText += chunk;

          if (!assistantCreated) {
            assistantCreated = true;
            setMessages((prev) => [
              ...prev,
              { id: assistantId, role: "assistant", content: streamedText },
            ]);
          } else {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId ? { ...m, content: streamedText } : m
              )
            );
          }
        }

        const tail = decoder.decode();
        if (tail) {
          streamedText += tail;
          if (!assistantCreated) {
            assistantCreated = true;
            setMessages((prev) => [
              ...prev,
              { id: assistantId, role: "assistant", content: streamedText },
            ]);
          } else {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId ? { ...m, content: streamedText } : m
              )
            );
          }
        }

        if (!streamedText.trim()) {
          throw new Error("AI Tutor returned an empty response. Please try again.");
        }
      } catch (err) {
        if (controller.signal.aborted) {
          return;
        }
        const message =
          err instanceof Error && err.message
            ? err.message
            : "Something went wrong while contacting the AI Tutor.";
        setError(message);
        failedPromptRef.current = text;

        // Drop a partial empty assistant placeholder if nothing was received.
        if (assistantCreated && !streamedText.trim()) {
          setMessages((prev) => prev.filter((m) => m.id !== assistantId));
        }
      } finally {
        if (abortRef.current === controller) {
          abortRef.current = null;
        }
        setIsLoading(false);
      }
    },
    [courseTitle, input, isLoading, mode]
  );

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      await sendMessage();
    },
    [sendMessage]
  );

  const stop = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    setIsLoading(false);
  }, []);

  const retry = useCallback(async () => {
    const prompt = failedPromptRef.current;
    if (!prompt) return;
    await sendMessage(prompt, { isRetry: true });
  }, [sendMessage]);

  const clear = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    messagesRef.current = [];
    failedPromptRef.current = null;
    setMessages([]);
    setError(null);
    setInput("");
    setIsLoading(false);
  }, []);

  return {
    messages,
    input,
    setInput,
    mode,
    setMode,
    isLoading,
    error,
    sendMessage,
    handleSubmit,
    stop,
    retry,
    clear,
  };
}
