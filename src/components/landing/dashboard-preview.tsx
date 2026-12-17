"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Bot,
  BrainCircuit,
  Compass,
  LayoutDashboard,
  Sparkles,
  Trophy,
  User,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type PreviewTab = "overview" | "tutor" | "courses" | "analytics";
type PreviewMode = "general" | "simple" | "quiz" | "flashcards";

const SAMPLE_COURSES = [
  {
    title: "Foundations of Artificial Intelligence",
    short: "AI Found.",
    category: "Artificial Intelligence",
    thumbnail: "/courses/ai-foundations.jpg",
    lessons: 6,
    progress: 75,
  },
  {
    title: "Machine Learning Fundamentals with Python",
    short: "ML Basics",
    category: "Machine Learning",
    thumbnail: "/courses/ml-fundamentals.jpg",
    lessons: 6,
    progress: 50,
  },
  {
    title: "Deep Learning & Neural Networks",
    short: "Deep Learn",
    category: "Deep Learning",
    thumbnail: "/courses/deep-learning.jpg",
    lessons: 6,
    progress: 25,
  },
  {
    title: "Generative AI, LLMs & Prompt Engineering",
    short: "Gen AI",
    category: "Generative AI",
    thumbnail: "/courses/generative-ai.jpg",
    lessons: 6,
    progress: 10,
  },
];

const SAMPLE_QUIZ_TREND = [
  { label: "Quiz 1", topic: "AI Foundations", score: 72 },
  { label: "Quiz 2", topic: "Search & Heuristics", score: 80 },
  { label: "Quiz 3", topic: "Supervised Learning", score: 85 },
  { label: "Quiz 4", topic: "Neural Nets", score: 90 },
  { label: "Quiz 5", topic: "LLMs & Prompting", score: 94 },
];

const TUTOR_SAMPLES: Record<
  PreviewMode,
  { label: string; prompt: string; reply: string }
> = {
  general: {
    label: "Tutor",
    prompt: "How does self-attention work in Transformers?",
    reply:
      "Self-attention lets every token weigh how relevant every other token is when building meaning. Each token produces a Query (Q), Key (K), and Value (V) vector. Comparing Q against all Ks gives attention weights, which blend the Vs into a context-aware representation.",
  },
  simple: {
    label: "Explain Simply",
    prompt: "Explain overfitting with an analogy.",
    reply:
      "Imagine studying for an exam by memorizing the exact answer key instead of learning the rules. You ace the practice sheet (high training score) but struggle on new questions (low test score). Regularization and more examples fix that.",
  },
  quiz: {
    label: "Quiz Me",
    prompt: "Quiz me on supervised learning.",
    reply:
      "Quick check! Predicting next month's house price in dollars is an example of:\nA) Regression\nB) Classification\nC) Clustering\nD) Tokenization\n\nSign in to answer live and earn XP!",
  },
  flashcards: {
    label: "Flashcards",
    prompt: "Flashcards for RAG basics.",
    reply:
      "1. Q: What problem does RAG solve?\n   A: Grounds LLM answers in real retrieved documents to reduce hallucinations.\n\n2. Q: Why split documents into chunks?\n   A: So vector search pulls focused, relevant passages into the prompt.",
  },
};

const NAV_ITEMS: { id: PreviewTab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "tutor", label: "AI Tutor", icon: BrainCircuit },
  { id: "courses", label: "Courses", icon: BookOpen },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
];

const emptySubscribe = () => () => {};

export function DashboardPreview() {
  const [tab, setTab] = useState<PreviewTab>("overview");
  const [mode, setMode] = useState<PreviewMode>("general");
  const [typedLength, setTypedLength] = useState(TUTOR_SAMPLES.general.reply.length);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
      }
    };
  }, []);

  const selectTutorMode = (nextMode: PreviewMode) => {
    setMode(nextMode);
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
    }
    const targetText = TUTOR_SAMPLES[nextMode].reply;
    setTypedLength(0);
    intervalRef.current = window.setInterval(() => {
      setTypedLength((prev) => {
        if (prev >= targetText.length) {
          if (intervalRef.current !== null) {
            window.clearInterval(intervalRef.current);
            intervalRef.current = null;
          }
          return targetText.length;
        }
        return Math.min(prev + 4, targetText.length);
      });
    }, 18);
  };

  const activeSample = TUTOR_SAMPLES[mode];

  return (
    <div className="relative rounded-2xl border bg-card shadow-2xl overflow-hidden text-left">
      {/* Window chrome */}
      <div className="flex items-center justify-between gap-3 border-b bg-zinc-50/90 dark:bg-zinc-900/90 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-2 hidden sm:inline-block rounded-md border bg-background px-2.5 py-0.5 text-[11px] font-mono text-muted-foreground">
            localhost:3000/dashboard
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="text-[10px] font-medium gap-1">
            <Sparkles className="h-3 w-3 text-primary" />
            Interactive Preview
          </Badge>
          <Link
            href="/sign-up"
            className="hidden sm:inline-flex items-center gap-1 text-[11px] font-medium text-primary hover:underline"
          >
            Try live app
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>

      {/* App shell */}
      <div className="grid md:grid-cols-[190px_1fr] min-h-[450px]">
        {/* Sidebar (desktop) */}
        <aside className="hidden md:flex flex-col border-r bg-zinc-50/50 dark:bg-zinc-950/50 p-3 justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-2 px-2 py-1">
              <div className="bg-primary p-1.5 rounded-md">
                <BrainCircuit className="h-3.5 w-3.5 text-primary-foreground" />
              </div>
              <span className="font-semibold text-sm tracking-tight">Smart LMS</span>
            </div>

            <nav className="space-y-1" aria-label="Dashboard preview sections">
              {NAV_ITEMS.map((item) => {
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    className={cn(
                      "w-full flex items-center gap-2.5 rounded-md px-2.5 py-2 text-xs font-medium transition-colors text-left",
                      active
                        ? "bg-secondary text-secondary-foreground"
                        : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                    )}
                  >
                    <item.icon className="h-3.5 w-3.5 shrink-0" />
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="rounded-lg border bg-background p-2.5 space-y-1.5">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded-full bg-primary/15 flex items-center justify-center">
                <Trophy className="h-3 w-3 text-primary" />
              </div>
              <div>
                <p className="text-[11px] font-medium leading-none">Level 3</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">240 XP (sample)</p>
              </div>
            </div>
            <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden">
              <div className="h-full w-2/5 rounded-full bg-primary" />
            </div>
          </div>
        </aside>

        {/* Main area */}
        <div className="flex flex-col min-w-0 bg-background">
          {/* Mobile tabs */}
          <div className="flex md:hidden gap-1 overflow-x-auto border-b px-3 py-2 bg-zinc-50/50 dark:bg-zinc-950/50">
            {NAV_ITEMS.map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={cn(
                    "shrink-0 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors",
                    active
                      ? "bg-primary text-primary-foreground"
                      : "border bg-background text-muted-foreground"
                  )}
                >
                  <item.icon className="h-3 w-3" />
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Content */}
          <div className="flex-1 p-4 md:p-5 space-y-4">
            {tab === "overview" && (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-semibold tracking-tight">
                      Welcome back, Learner!
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Sample view of your live AI &amp; ML learning hub.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setTab("tutor")}
                      className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-7 text-xs")}
                    >
                      <BrainCircuit className="mr-1 h-3 w-3" />
                      Try AI Tutor
                    </button>
                    <Link
                      href="/search"
                      className={cn(buttonVariants({ size: "sm" }), "h-7 text-xs")}
                    >
                      <Compass className="mr-1 h-3 w-3" />
                      Browse Courses
                    </Link>
                  </div>
                </div>

                {/* KPI strip */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
                  {[
                    { label: "AI & ML Courses", value: "4", sub: "Free catalog" },
                    { label: "Lessons", value: "24", sub: "Text, Quiz & Projects" },
                    { label: "Avg Quiz Score", value: "84%", sub: "Sample trend" },
                    { label: "XP Progress", value: "Lvl 3", sub: "240 XP" },
                  ].map((kpi) => (
                    <div
                      key={kpi.label}
                      className="rounded-lg border bg-zinc-50/60 dark:bg-zinc-900/50 p-3"
                    >
                      <p className="text-[11px] text-muted-foreground">{kpi.label}</p>
                      <p className="text-lg font-bold tracking-tight mt-0.5">{kpi.value}</p>
                      <p className="text-[10px] text-muted-foreground">{kpi.sub}</p>
                    </div>
                  ))}
                </div>

                {/* Chart + quick list */}
                <div className="grid lg:grid-cols-5 gap-3">
                  <div className="lg:col-span-3 rounded-lg border p-3">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-xs font-semibold">Quiz Score Trend</p>
                      <span className="text-[10px] text-muted-foreground">Sample data</span>
                    </div>
                    <div className="h-[190px] w-full">
                      {mounted && (
                        <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={190}>
                          <AreaChart
                            data={SAMPLE_QUIZ_TREND}
                            margin={{ top: 6, right: 8, left: -24, bottom: 0 }}
                          >
                            <defs>
                              <linearGradient id="previewScoreFill" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#2563eb" stopOpacity={0.02} />
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                            <XAxis
                              dataKey="label"
                              fontSize={10}
                              stroke="#888888"
                              tickLine={false}
                              axisLine={false}
                            />
                            <YAxis
                              domain={[50, 100]}
                              fontSize={10}
                              stroke="#888888"
                              tickLine={false}
                              axisLine={false}
                              tickFormatter={(v) => `${v}%`}
                            />
                            <Tooltip
                              formatter={(v) => [`${v}%`, "Score"]}
                              labelFormatter={(_, payload) =>
                                payload?.[0]?.payload?.topic || ""
                              }
                              contentStyle={{
                                borderRadius: "8px",
                                border: "1px solid rgba(148,163,184,0.3)",
                                backgroundColor: "var(--popover)",
                                color: "var(--popover-foreground)",
                                fontSize: "11px",
                              }}
                            />
                            <Area
                              type="monotone"
                              dataKey="score"
                              stroke="#2563eb"
                              strokeWidth={2}
                              fill="url(#previewScoreFill)"
                            />
                          </AreaChart>
                        </ResponsiveContainer>
                      )}
                    </div>
                  </div>

                  <div className="lg:col-span-2 rounded-lg border p-3 flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-semibold">AI &amp; ML Track</p>
                      <button
                        type="button"
                        onClick={() => setTab("courses")}
                        className="text-[11px] font-medium text-primary hover:underline"
                      >
                        See all
                      </button>
                    </div>
                    <div className="space-y-2 flex-1">
                      {SAMPLE_COURSES.slice(0, 3).map((course) => (
                        <div
                          key={course.title}
                          className="flex items-center gap-2.5 rounded-md border p-2"
                        >
                          <div className="relative h-10 w-14 rounded overflow-hidden shrink-0 bg-zinc-100 dark:bg-zinc-800">
                            <Image
                              src={course.thumbnail}
                              alt={course.title}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0 flex-1 space-y-1">
                            <p className="text-[11px] font-medium truncate">
                              {course.title}
                            </p>
                            <div className="h-1 w-full rounded-full bg-secondary overflow-hidden">
                              <div
                                className="h-full rounded-full bg-primary"
                                style={{ width: `${course.progress}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )}

            {tab === "tutor" && (
              <div className="flex flex-col h-full gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-semibold tracking-tight flex items-center gap-1.5">
                      <Sparkles className="h-4 w-4 text-primary" />
                      AI Tutor Modes Preview
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Click any mode to preview how Smart LMS teaches differently.
                    </p>
                  </div>
                  <Link
                    href="/sign-up"
                    className={cn(buttonVariants({ size: "sm" }), "h-7 text-xs")}
                  >
                    Chat live
                    <ArrowRight className="ml-1 h-3 w-3" />
                  </Link>
                </div>

                <div className="flex flex-wrap gap-1.5" role="group" aria-label="Preview study mode">
                  {(Object.keys(TUTOR_SAMPLES) as PreviewMode[]).map((id) => {
                    const active = mode === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => selectTutorMode(id)}
                        className={cn(
                          "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                          active
                            ? "bg-primary text-primary-foreground"
                            : "border bg-background text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {TUTOR_SAMPLES[id].label}
                      </button>
                    );
                  })}
                </div>

                <div className="flex-1 rounded-xl border bg-zinc-50/70 dark:bg-zinc-900/50 p-4 space-y-3 min-h-[260px]">
                  <div className="flex justify-end gap-2">
                    <div className="rounded-2xl bg-primary text-primary-foreground px-3.5 py-2 text-xs max-w-[80%]">
                      {activeSample.prompt}
                    </div>
                    <div className="h-7 w-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0">
                      <User className="h-3.5 w-3.5" />
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <div className="h-7 w-7 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center shrink-0">
                      <Bot className="h-3.5 w-3.5" />
                    </div>
                    <div className="rounded-2xl border bg-background px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap max-w-[85%]">
                      {activeSample.reply.slice(0, typedLength)}
                      {typedLength < activeSample.reply.length && (
                        <span className="inline-block ml-0.5 h-3 w-1 bg-primary animate-pulse align-middle" />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {tab === "courses" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-semibold tracking-tight">
                      Free AI &amp; ML Course Catalog
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      4 published courses with written lessons, quizzes &amp; assignments.
                    </p>
                  </div>
                  <Link
                    href="/search"
                    className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-7 text-xs")}
                  >
                    Open catalog
                    <ArrowRight className="ml-1 h-3 w-3" />
                  </Link>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  {SAMPLE_COURSES.map((course) => (
                    <Link
                      key={course.title}
                      href="/search"
                      className="group rounded-lg border overflow-hidden bg-background hover:shadow-md transition-shadow flex flex-col"
                    >
                      <div className="relative aspect-[16/8] w-full bg-zinc-100 dark:bg-zinc-900 overflow-hidden">
                        <Image
                          src={course.thumbnail}
                          alt={course.title}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-3 space-y-1.5">
                        <Badge variant="secondary" className="text-[10px]">
                          {course.category}
                        </Badge>
                        <p className="text-xs font-semibold line-clamp-1 group-hover:text-primary transition-colors">
                          {course.title}
                        </p>
                        <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                          <span>{course.lessons} lessons</span>
                          <span className="font-medium text-foreground">Free</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {tab === "analytics" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-semibold tracking-tight">
                      Progress &amp; Catalog Breakdown
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Sample completion across each track (live data once signed in).
                    </p>
                  </div>
                  <Link
                    href="/dashboard"
                    className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-7 text-xs")}
                  >
                    Open dashboard
                    <ArrowRight className="ml-1 h-3 w-3" />
                  </Link>
                </div>

                <div className="rounded-lg border p-4">
                  <div className="h-[270px] w-full">
                    {mounted && (
                      <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={270}>
                        <BarChart
                          data={SAMPLE_COURSES}
                          margin={{ top: 8, right: 12, left: -16, bottom: 0 }}
                        >
                          <CartesianGrid
                            strokeDasharray="3 3"
                            strokeOpacity={0.2}
                            vertical={false}
                          />
                          <XAxis
                            dataKey="short"
                            fontSize={11}
                            stroke="#888888"
                            tickLine={false}
                            axisLine={false}
                          />
                          <YAxis
                            domain={[0, 100]}
                            fontSize={11}
                            stroke="#888888"
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(v) => `${v}%`}
                          />
                          <Tooltip
                            formatter={(v) => [`${v}%`, "Sample Progress"]}
                            labelFormatter={(_, payload) =>
                              payload?.[0]?.payload?.title || ""
                            }
                            contentStyle={{
                              borderRadius: "8px",
                              border: "1px solid rgba(148,163,184,0.3)",
                              backgroundColor: "var(--popover)",
                              color: "var(--popover-foreground)",
                              fontSize: "11px",
                            }}
                          />
                          <Bar
                            dataKey="progress"
                            fill="#2563eb"
                            radius={[6, 6, 0, 0]}
                            maxBarSize={64}
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
