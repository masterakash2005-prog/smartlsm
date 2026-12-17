"use client";

import { useState } from "react";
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
import { BarChart3, TrendingUp } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface QuizChartPoint {
  label: string;
  quizTitle: string;
  score: number;
}

export interface CourseChartPoint {
  name: string;
  fullTitle: string;
  value: number;
}

interface DashboardChartsProps {
  quizData: QuizChartPoint[];
  courseData: CourseChartPoint[];
  courseMetric: "progress" | "lessons";
}

type ChartTab = "quizzes" | "courses";

export function DashboardCharts({
  quizData,
  courseData,
  courseMetric,
}: DashboardChartsProps) {
  const defaultTab: ChartTab = quizData.length > 0 ? "quizzes" : "courses";
  const [tab, setTab] = useState<ChartTab>(defaultTab);

  const courseLabel =
    courseMetric === "progress" ? "Progress (%)" : "Published Lessons";

  return (
    <Card className="flex flex-col">
      <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <CardTitle>Learning Analytics</CardTitle>
          <CardDescription>
            {tab === "quizzes"
              ? "Your recent quiz scores over time."
              : courseMetric === "progress"
                ? "Completion progress across your enrolled courses."
                : "Lesson breakdown across published courses in the catalog."}
          </CardDescription>
        </div>

        <div
          className="inline-flex rounded-lg border bg-muted/40 p-1 self-start sm:self-auto"
          role="tablist"
          aria-label="Chart view"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === "quizzes"}
            onClick={() => setTab("quizzes")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
              tab === "quizzes"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <TrendingUp className="h-3.5 w-3.5" />
            Quizzes
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "courses"}
            onClick={() => setTab("courses")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
              tab === "courses"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <BarChart3 className="h-3.5 w-3.5" />
            Courses
          </button>
        </div>
      </CardHeader>

      <CardContent className="flex-1">
        {tab === "quizzes" ? (
          quizData.length === 0 ? (
            <div className="flex h-[280px] flex-col items-center justify-center rounded-lg border border-dashed bg-muted/20 p-6 text-center space-y-3">
              <TrendingUp className="h-10 w-10 text-muted-foreground/40" />
              <div className="space-y-1">
                <p className="text-sm font-medium">No quiz attempts yet</p>
                <p className="text-xs text-muted-foreground max-w-xs">
                  Complete a quiz inside any AI or ML course to track your score trend and earn XP.
                </p>
              </div>
              <Link
                href="/search"
                className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
              >
                Browse Courses
              </Link>
            </div>
          ) : (
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={quizData} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
                  <defs>
                    <linearGradient id="quizScoreFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                  <XAxis
                    dataKey="label"
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    domain={[0, 100]}
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v) => `${v}%`}
                  />
                  <Tooltip
                    formatter={(value) => [`${value}%`, "Score"]}
                    labelFormatter={(_, payload) =>
                      payload?.[0]?.payload?.quizTitle || ""
                    }
                    contentStyle={{
                      borderRadius: "8px",
                      border: "1px solid rgba(148,163,184,0.3)",
                      backgroundColor: "var(--popover)",
                      color: "var(--popover-foreground)",
                      fontSize: "12px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="score"
                    stroke="#2563eb"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#quizScoreFill)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )
        ) : courseData.length === 0 ? (
          <div className="flex h-[280px] flex-col items-center justify-center rounded-lg border border-dashed bg-muted/20 p-6 text-center space-y-2">
            <BarChart3 className="h-10 w-10 text-muted-foreground/40" />
            <p className="text-sm font-medium">No courses available yet</p>
            <p className="text-xs text-muted-foreground">
              Published courses will appear here once connected to MongoDB.
            </p>
          </div>
        ) : (
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={courseData} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} vertical={false} />
                <XAxis
                  dataKey="name"
                  stroke="#888888"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  domain={courseMetric === "progress" ? [0, 100] : [0, "auto"]}
                  allowDecimals={false}
                  stroke="#888888"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => (courseMetric === "progress" ? `${v}%` : `${v}`)}
                />
                <Tooltip
                  formatter={(value) => [
                    courseMetric === "progress" ? `${value}%` : value,
                    courseLabel,
                  ]}
                  labelFormatter={(_, payload) =>
                    payload?.[0]?.payload?.fullTitle || ""
                  }
                  contentStyle={{
                    borderRadius: "8px",
                    border: "1px solid rgba(148,163,184,0.3)",
                    backgroundColor: "var(--popover)",
                    color: "var(--popover-foreground)",
                    fontSize: "12px",
                  }}
                />
                <Bar
                  dataKey="value"
                  fill="#2563eb"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={56}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
