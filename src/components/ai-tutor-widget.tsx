"use client";

import { useEffect, useRef, useState } from "react";
import { AlertCircle, Bot, RotateCcw, Send, Square, Trash2, User, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { CopyButton } from "@/components/copy-button";
import { MarkdownMessage } from "@/components/markdown-message";
import { useTutorChat } from "@/hooks/use-tutor-chat";
import { getTutorMode, TUTOR_MODES } from "@/lib/tutor-modes";
import { cn } from "@/lib/utils";

interface AITutorWidgetProps {
  courseTitle: string;
}

export const AITutorWidget = ({ courseTitle }: AITutorWidgetProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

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
  } = useTutorChat({ courseTitle });

  const activeMode = getTutorMode(mode);

  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading, error, isOpen]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 100)}px`;
  }, [input, isOpen]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (input.trim() && !isLoading) {
        void sendMessage();
      }
    }
  };

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg"
        size="icon"
        aria-label="Open AI Tutor"
      >
        <Bot className="h-6 w-6" />
      </Button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-80 sm:w-96 h-[540px] max-h-[calc(100vh-3rem)] bg-white dark:bg-zinc-950 border shadow-xl rounded-xl flex flex-col overflow-hidden z-50">
      {/* Header */}
      <div className="flex items-center justify-between p-3.5 border-b bg-primary/5 shrink-0">
        <div className="flex items-center gap-x-2 min-w-0">
          <Bot className="h-5 w-5 text-primary shrink-0" />
          <h3 className="font-semibold text-sm truncate">AI Tutor</h3>
        </div>
        <div className="flex items-center gap-1">
          {messages.length > 0 && (
            <Button
              onClick={clear}
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              aria-label="Clear chat"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          )}
          <Button
            onClick={() => setIsOpen(false)}
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            aria-label="Close AI Tutor"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Study modes */}
      <div className="flex gap-1 overflow-x-auto border-b px-3 py-2 bg-zinc-50/70 dark:bg-zinc-900/70 shrink-0" role="group" aria-label="Study mode">
        {TUTOR_MODES.map((m) => {
          const selected = m.id === mode;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              disabled={isLoading}
              aria-pressed={selected}
              title={m.description}
              className={cn(
                "shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-colors disabled:opacity-50",
                selected
                  ? "bg-primary text-primary-foreground"
                  : "bg-background border text-muted-foreground hover:text-foreground"
              )}
            >
              {m.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0">
        {messages.length === 0 && !error && (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-2 text-muted-foreground">
            <Bot className="h-10 w-10 text-primary/40" />
            <p className="text-sm">
              Hi! I&apos;m your AI tutor for {courseTitle} ({activeMode.label} mode).
            </p>
            <p className="text-xs">{activeMode.description}</p>
          </div>
        )}

        {messages.map((m, idx) => {
          const isStreamingThis =
            isLoading && idx === messages.length - 1 && m.role === "assistant";
          return (
            <div
              key={m.id}
              className={`flex gap-x-2 ${m.role === "user" ? "flex-row-reverse" : ""}`}
            >
              <div
                className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${
                  m.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-zinc-200 dark:bg-zinc-800"
                }`}
              >
                {m.role === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
              </div>
              <div
                className={cn(
                  "max-w-[82%] min-w-0 space-y-1",
                  m.role === "user" ? "items-end flex flex-col" : ""
                )}
              >
                <div
                  className={cn(
                    "rounded-lg px-3 py-2",
                    m.role === "user"
                      ? "bg-primary text-primary-foreground text-sm whitespace-pre-wrap break-words"
                      : "bg-zinc-100 dark:bg-zinc-900"
                  )}
                >
                  {m.role === "assistant" ? (
                    <MarkdownMessage content={m.content} />
                  ) : (
                    m.content
                  )}
                </div>
                {m.role === "assistant" && !isStreamingThis && (
                  <CopyButton text={m.content} label="Copy" />
                )}
              </div>
            </div>
          );
        })}

        {isLoading && messages[messages.length - 1]?.role !== "assistant" && (
          <div className="flex gap-x-2">
            <div className="h-8 w-8 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center">
              <Bot className="h-4 w-4" />
            </div>
            <div className="rounded-lg px-3 py-2 bg-zinc-100 dark:bg-zinc-900 flex space-x-1 items-center">
              <div className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" />
              <div className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce [animation-delay:0.2s]" />
              <div className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-xs text-red-950 dark:border-red-900 dark:bg-red-950/40 dark:text-red-100"
          >
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <div className="flex-1 space-y-2">
              <p>{error}</p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-7 text-xs"
                onClick={() => void retry()}
                disabled={isLoading}
              >
                <RotateCcw className="h-3 w-3 mr-1" />
                Retry
              </Button>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="p-3 border-t shrink-0">
        <form onSubmit={handleSubmit} className="flex items-end gap-x-2">
          <Textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={activeMode.placeholder}
            className="flex-1 min-h-9 max-h-[100px] resize-none py-2 text-sm"
            disabled={isLoading}
          />
          {isLoading ? (
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="h-9 w-9 shrink-0"
              onClick={stop}
              aria-label="Stop response"
            >
              <Square className="h-4 w-4" />
            </Button>
          ) : (
            <Button
              type="submit"
              size="icon"
              className="h-9 w-9 shrink-0"
              disabled={!input.trim()}
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </Button>
          )}
        </form>
      </div>
    </div>
  );
};
