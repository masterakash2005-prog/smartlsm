"use client";

import { useEffect, useRef } from "react";
import { AlertCircle, Bot, RotateCcw, Send, Square, Trash2, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { CopyButton } from "@/components/copy-button";
import { MarkdownMessage } from "@/components/markdown-message";
import { useTutorChat } from "@/hooks/use-tutor-chat";
import { getTutorMode, TUTOR_MODES } from "@/lib/tutor-modes";
import { cn } from "@/lib/utils";

export default function AITutorPage() {
  const {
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
  } = useTutorChat();

  const bottomRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const activeMode = getTutorMode(mode);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading, error]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [input]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (input.trim() && !isLoading) {
        void sendMessage();
      }
    }
  };

  return (
    <div className="space-y-4 h-full flex flex-col max-h-[calc(100vh-8rem)] min-h-0">
      <div className="flex items-start justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">AI Tutor</h1>
          <p className="text-muted-foreground mt-1">
            Ask me anything about your courses or learning topics.
          </p>
        </div>
        {messages.length > 0 && (
          <Button variant="outline" size="sm" onClick={clear} className="shrink-0">
            <Trash2 className="h-4 w-4 mr-2" />
            Clear chat
          </Button>
        )}
      </div>

      <div className="flex-1 flex flex-col border rounded-xl overflow-hidden bg-white dark:bg-zinc-900 min-h-[460px]">
        {/* Study mode selector */}
        <div className="border-b px-4 py-2.5 bg-zinc-50/70 dark:bg-zinc-900/80 shrink-0 space-y-1">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Study mode">
            {TUTOR_MODES.map((m) => {
              const selected = m.id === mode;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  disabled={isLoading}
                  aria-pressed={selected}
                  className={cn(
                    "rounded-full px-3 py-1 text-xs font-medium transition-colors disabled:opacity-50",
                    selected
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "bg-background border text-muted-foreground hover:text-foreground hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  )}
                >
                  {m.label}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-muted-foreground">{activeMode.description}</p>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 min-h-0">
          {messages.length === 0 && !error && (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-3 text-muted-foreground">
              <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Bot className="h-8 w-8 text-primary" />
              </div>
              <div>
                <p className="font-medium text-foreground">
                  Hello! I&apos;m your AI Tutor ({activeMode.label} mode)
                </p>
                <p className="text-sm mt-1">{activeMode.description}</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-4">
                {activeMode.suggestedPrompts.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => void sendMessage(q)}
                    disabled={isLoading}
                    className="text-left text-xs border rounded-lg p-3 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition text-muted-foreground hover:text-foreground disabled:opacity-50"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((m, idx) => {
            const isStreamingThis =
              isLoading && idx === messages.length - 1 && m.role === "assistant";
            return (
              <div
                key={m.id}
                className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}
              >
                <div
                  className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${
                    m.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-zinc-100 dark:bg-zinc-800"
                  }`}
                >
                  {m.role === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </div>
                <div
                  className={cn(
                    "max-w-[80%] min-w-0 space-y-1",
                    m.role === "user" ? "items-end flex flex-col" : ""
                  )}
                >
                  <div
                    className={cn(
                      "rounded-2xl px-4 py-2.5",
                      m.role === "user"
                        ? "bg-primary text-primary-foreground text-sm leading-relaxed whitespace-pre-wrap break-words"
                        : "bg-zinc-100 dark:bg-zinc-800"
                    )}
                  >
                    {m.role === "assistant" ? (
                      <MarkdownMessage content={m.content} />
                    ) : (
                      m.content
                    )}
                  </div>
                  {m.role === "assistant" && !isStreamingThis && (
                    <div className="pl-1">
                      <CopyButton text={m.content} label="Copy reply" />
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {isLoading && messages[messages.length - 1]?.role !== "assistant" && (
            <div className="flex gap-3">
              <div className="h-8 w-8 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                <Bot className="h-4 w-4" />
              </div>
              <div className="rounded-2xl px-4 py-2.5 bg-zinc-100 dark:bg-zinc-800 flex gap-1 items-center">
                <span className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce" />
                <span className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                <span className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-950 dark:border-red-900 dark:bg-red-950/40 dark:text-red-100"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <div className="flex-1 space-y-2">
                <p>{error}</p>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => void retry()}
                  disabled={isLoading}
                >
                  <RotateCcw className="h-3.5 w-3.5 mr-1.5" />
                  Retry
                </Button>
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="border-t p-4 shrink-0 space-y-1.5">
          <form onSubmit={handleSubmit} className="flex items-end gap-2">
            <Textarea
              ref={textareaRef}
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={activeMode.placeholder}
              className="flex-1 min-h-10 max-h-40 resize-none py-2.5"
              disabled={isLoading}
            />
            {isLoading ? (
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="h-10 w-10 shrink-0"
                onClick={stop}
                aria-label="Stop response"
              >
                <Square className="h-4 w-4" />
              </Button>
            ) : (
              <Button
                type="submit"
                size="icon"
                className="h-10 w-10 shrink-0"
                disabled={!input.trim()}
                aria-label="Send message"
              >
                <Send className="h-4 w-4" />
              </Button>
            )}
          </form>
          <p className="text-[11px] text-muted-foreground">
            Press Enter to send, Shift+Enter for a new line.
          </p>
        </div>
      </div>
    </div>
  );
}
