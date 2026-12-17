"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowUpRight,
  BrainCircuit,
  RotateCcw,
  Send,
  Sparkles,
  Square,
  Trash2,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CopyButton } from "@/components/copy-button";
import { MarkdownMessage } from "@/components/markdown-message";
import { useTutorChat } from "@/hooks/use-tutor-chat";
import type { TutorModeId } from "@/lib/tutor-modes";
import { cn } from "@/lib/utils";

interface AIStudyCoachProps {
  enrolledCourses: string[];
  catalogCourses: string[];
  quizzesTaken: number;
  avgQuizScore: number | null;
}

export function AIStudyCoach({
  enrolledCourses,
  catalogCourses,
  quizzesTaken,
  avgQuizScore,
}: AIStudyCoachProps) {
  const focusOptions =
    enrolledCourses.length > 0 ? enrolledCourses : catalogCourses;
  const [selectedCourse, setSelectedCourse] = useState<string>("");

  const {
    messages,
    input,
    setInput,
    setMode,
    isLoading,
    error,
    sendMessage,
    handleSubmit,
    stop,
    retry,
    clear,
  } = useTutorChat({ courseTitle: selectedCourse || undefined });

  const latestAssistant = [...messages]
    .reverse()
    .find((m) => m.role === "assistant");

  const runQuickAction = (prompt: string, mode: TutorModeId) => {
    setMode(mode);
    void sendMessage(prompt);
  };

  const contextSummary =
    enrolledCourses.length > 0
      ? `My enrolled courses: ${enrolledCourses.join(", ")}.`
      : catalogCourses.length > 0
        ? `Available courses in Smart LMS: ${catalogCourses.join(", ")}. I haven't enrolled yet.`
        : "I'm exploring Smart LMS AI & ML topics.";

  const quizSummary =
    quizzesTaken > 0 && avgQuizScore !== null
      ? `I've completed ${quizzesTaken} quiz(es) with an average score of ${avgQuizScore}%.`
      : "I haven't taken any quizzes yet.";

  const focusLabel = selectedCourse ? `specifically for "${selectedCourse}"` : "across my learning path";

  const quickActions: { label: string; mode: TutorModeId; prompt: string }[] = [
    {
      label: "7-day plan",
      mode: "summarize",
      prompt: `Create a practical, bite-sized 7-day study plan ${focusLabel} (30-45 minutes/day). ${contextSummary} ${quizSummary}`,
    },
    {
      label: "What next?",
      mode: "general",
      prompt: `Based on my current progress, recommend the single best next lesson or topic to tackle today ${focusLabel} and explain why in under 120 words. ${contextSummary} ${quizSummary}`,
    },
    {
      label: "Quick quiz",
      mode: "quiz",
      prompt: `Give me 1 quick practice question ${focusLabel} to test my understanding right now. ${contextSummary}`,
    },
  ];

  return (
    <Card className="flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-1">
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              AI Study Coach
            </CardTitle>
            <CardDescription>
              Personalized guidance grounded in your courses &amp; quizzes.
            </CardDescription>
          </div>
          <Link
            href="/dashboard/ai-tutor"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "shrink-0 h-8 px-2 text-xs"
            )}
          >
            Full Tutor
            <ArrowUpRight className="ml-1 h-3.5 w-3.5" />
          </Link>
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col gap-3">
        {focusOptions.length > 0 && (
          <div className="space-y-1">
            <label htmlFor="coach-course" className="text-[11px] font-medium text-muted-foreground">
              Focus course
            </label>
            <select
              id="coach-course"
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              disabled={isLoading}
              className="w-full rounded-md border bg-background px-2.5 py-1.5 text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
            >
              <option value="">All my AI &amp; ML courses</option>
              {focusOptions.map((title) => (
                <option key={title} value={title}>
                  {title}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="flex flex-wrap gap-1.5">
          {quickActions.map((action) => (
            <button
              key={action.label}
              type="button"
              disabled={isLoading}
              onClick={() => runQuickAction(action.prompt, action.mode)}
              className="inline-flex items-center gap-1 rounded-full border bg-zinc-50 dark:bg-zinc-900 px-3 py-1 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors disabled:opacity-50"
            >
              <BrainCircuit className="h-3 w-3 text-primary" />
              {action.label}
            </button>
          ))}
        </div>

        {/* Live response pane */}
        <div className="flex-1 min-h-[160px] max-h-[260px] overflow-y-auto rounded-lg border bg-zinc-50/70 dark:bg-zinc-900/60 p-3">
          {error ? (
            <div role="alert" className="flex items-start gap-2 text-xs text-red-700 dark:text-red-300">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <div className="space-y-2">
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
          ) : latestAssistant ? (
            <div className="space-y-2">
              <MarkdownMessage content={latestAssistant.content} />
              {!isLoading && (
                <div className="flex items-center justify-between pt-1 border-t border-zinc-200/70 dark:border-zinc-800">
                  <CopyButton text={latestAssistant.content} label="Copy" />
                  <button
                    type="button"
                    onClick={clear}
                    className="inline-flex items-center gap-1 text-[11px] text-muted-foreground hover:text-foreground"
                  >
                    <Trash2 className="h-3 w-3" />
                    Clear
                  </button>
                </div>
              )}
            </div>
          ) : isLoading ? (
            <div className="flex h-full items-center justify-center gap-1.5 py-8 text-xs text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-primary/60 animate-bounce" />
              <span className="h-2 w-2 rounded-full bg-primary/60 animate-bounce [animation-delay:0.15s]" />
              <span className="h-2 w-2 rounded-full bg-primary/60 animate-bounce [animation-delay:0.3s]" />
            </div>
          ) : (
            <div className="flex h-full flex-col items-center justify-center text-center py-6 space-y-1.5 text-muted-foreground">
              <BrainCircuit className="h-7 w-7 text-primary/40" />
              <p className="text-xs font-medium text-foreground">
                Pick a quick action or ask a question
              </p>
              <p className="text-[11px] max-w-[220px]">
                Get a study plan, quick quiz, or concept breakdown right here.
              </p>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask your study coach..."
            className="flex-1 h-9 text-xs"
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
              <Square className="h-3.5 w-3.5" />
            </Button>
          ) : (
            <Button
              type="submit"
              size="icon"
              className="h-9 w-9 shrink-0"
              disabled={!input.trim()}
              aria-label="Ask AI Study Coach"
            >
              <Send className="h-3.5 w-3.5" />
            </Button>
          )}
        </form>
      </CardContent>
    </Card>
  );
}
