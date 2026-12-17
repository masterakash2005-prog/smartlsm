import Link from "next/link";
import Image from "next/image";
import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  Compass,
  GraduationCap,
  PlayCircle,
  Trophy,
} from "lucide-react";
import { db } from "@/lib/db";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DashboardCharts,
  type CourseChartPoint,
  type QuizChartPoint,
} from "./_components/dashboard-charts";
import { AIStudyCoach } from "./_components/ai-study-coach";
import { cn } from "@/lib/utils";

function shortLabel(title: string, maxLen = 16): string {
  if (title.length <= maxLen) return title;
  const words = title.split(" ");
  let out = "";
  for (const w of words) {
    if ((out + " " + w).trim().length > maxLen) break;
    out = (out + " " + w).trim();
  }
  return out || title.slice(0, maxLen - 1) + "…";
}

function countPublishedLessons(
  modules: { lessons: { id: string }[] }[]
): number {
  return modules.reduce((sum, m) => sum + m.lessons.length, 0);
}

export default async function DashboardPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  const clerkUser = await currentUser();
  let firstName = clerkUser?.firstName || "Learner";
  let points = 0;
  let dbUnavailable = false;

  type EnrolledItem = {
    courseId: string;
    title: string;
    thumbnail: string | null;
    category: string | null;
    progress: number;
    lessonCount: number;
    firstLessonId: string | null;
  };

  type CatalogItem = {
    courseId: string;
    title: string;
    description: string | null;
    thumbnail: string | null;
    category: string | null;
    price: number;
    lessonCount: number;
  };

  let enrolledItems: EnrolledItem[] = [];
  let catalogItems: CatalogItem[] = [];
  let quizData: QuizChartPoint[] = [];
  let quizzesTaken = 0;
  let avgQuizScore: number | null = null;

  try {
    const dbUser = await db.user.findUnique({
      where: { clerkId: userId },
      select: { id: true, firstName: true, points: true },
    });

    if (dbUser?.firstName) {
      firstName = dbUser.firstName;
    }
    points = dbUser?.points ?? 0;

    const catalogCourses = await db.course.findMany({
      where: { isPublished: true },
      select: {
        id: true,
        title: true,
        description: true,
        thumbnail: true,
        category: true,
        price: true,
        modules: {
          where: { isPublished: true },
          select: {
            lessons: {
              where: { isPublished: true },
              select: { id: true },
              orderBy: { order: "asc" },
            },
          },
          orderBy: { order: "asc" },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    catalogItems = catalogCourses.map((c) => ({
      courseId: c.id,
      title: c.title,
      description: c.description,
      thumbnail: c.thumbnail,
      category: c.category,
      price: c.price,
      lessonCount: countPublishedLessons(c.modules),
    }));

    if (dbUser) {
      const [enrollments, quizResults] = await Promise.all([
        db.enrollment.findMany({
          where: { studentId: dbUser.id },
          include: {
            course: {
              select: {
                id: true,
                title: true,
                thumbnail: true,
                category: true,
                modules: {
                  where: { isPublished: true },
                  select: {
                    lessons: {
                      where: { isPublished: true },
                      select: { id: true },
                      orderBy: { order: "asc" },
                    },
                  },
                  orderBy: { order: "asc" },
                },
              },
            },
          },
          orderBy: { createdAt: "desc" },
        }),
        db.quizResult.findMany({
          where: { studentId: dbUser.id },
          include: {
            quiz: { select: { title: true } },
          },
          orderBy: { completedAt: "asc" },
          take: 12,
        }),
      ]);

      enrolledItems = enrollments.map((e) => ({
        courseId: e.course.id,
        title: e.course.title,
        thumbnail: e.course.thumbnail,
        category: e.course.category,
        progress: Math.round(e.progress),
        lessonCount: countPublishedLessons(e.course.modules),
        firstLessonId: e.course.modules[0]?.lessons[0]?.id ?? null,
      }));

      quizzesTaken = quizResults.length;
      if (quizResults.length > 0) {
        const totalScore = quizResults.reduce((s, r) => s + r.score, 0);
        avgQuizScore = Math.round(totalScore / quizResults.length);
        quizData = quizResults.map((r, idx) => ({
          label: `#${idx + 1}`,
          quizTitle: r.quiz.title,
          score: Math.round(r.score),
        }));
      }
    }
  } catch (error) {
    console.error("[DASHBOARD_PAGE_DB_ERROR]", error);
    dbUnavailable = true;
  }

  const enrolledIds = new Set(enrolledItems.map((e) => e.courseId));
  const recommendedCourses = catalogItems.filter((c) => !enrolledIds.has(c.courseId));

  const level = Math.floor(points / 100) + 1;
  const xpIntoLevel = points % 100;
  const enrolledLessonsTotal = enrolledItems.reduce((s, e) => s + e.lessonCount, 0);
  const catalogLessonsTotal = catalogItems.reduce((s, c) => s + c.lessonCount, 0);

  const courseMetric: "progress" | "lessons" =
    enrolledItems.length > 0 ? "progress" : "lessons";

  const courseData: CourseChartPoint[] =
    courseMetric === "progress"
      ? enrolledItems.map((e) => ({
          name: shortLabel(e.title),
          fullTitle: e.title,
          value: e.progress,
        }))
      : catalogItems.map((c) => ({
          name: shortLabel(c.title),
          fullTitle: c.title,
          value: c.lessonCount,
        }));

  const primaryResumeCourse = enrolledItems.find((e) => e.firstLessonId) ?? enrolledItems[0];
  const primaryHref = primaryResumeCourse
    ? primaryResumeCourse.firstLessonId
      ? `/courses/${primaryResumeCourse.courseId}/lessons/${primaryResumeCourse.firstLessonId}`
      : `/courses/${primaryResumeCourse.courseId}`
    : "/search";

  return (
    <div className="flex-1 space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Welcome back, {firstName}!
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">
            {enrolledItems.length > 0
              ? `You're enrolled in ${enrolledItems.length} ${enrolledItems.length === 1 ? "course" : "courses"} — keep your momentum going.`
              : `Explore ${catalogItems.length} free AI & ML courses or plan your path with the AI Study Coach.`}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/dashboard/ai-tutor"
            className={cn(buttonVariants({ variant: "outline" }))}
          >
            <BrainCircuit className="mr-2 h-4 w-4" />
            Ask AI Tutor
          </Link>
          <Link href={primaryHref} className={cn(buttonVariants())}>
            {primaryResumeCourse ? (
              <>
                <PlayCircle className="mr-2 h-4 w-4" />
                Resume Learning
              </>
            ) : (
              <>
                <Compass className="mr-2 h-4 w-4" />
                Browse Courses
              </>
            )}
          </Link>
        </div>
      </div>

      {/* Live KPI cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Enrolled Courses</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {dbUnavailable ? "—" : enrolledItems.length}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {dbUnavailable
                ? "Database unavailable"
                : `${catalogItems.length} published in catalog`}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {enrolledItems.length > 0 ? "Lessons in Your Path" : "Catalog Lessons"}
            </CardTitle>
            <GraduationCap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {dbUnavailable
                ? "—"
                : enrolledItems.length > 0
                  ? enrolledLessonsTotal
                  : catalogLessonsTotal}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {dbUnavailable
                ? "Database unavailable"
                : enrolledItems.length > 0
                  ? "Across your enrolled courses"
                  : "Free written lessons, quizzes & projects"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Quizzes Completed</CardTitle>
            <BrainCircuit className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {dbUnavailable ? "—" : quizzesTaken}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {dbUnavailable
                ? "Database unavailable"
                : avgQuizScore !== null
                  ? `Average score: ${avgQuizScore}%`
                  : "Earn XP by completing quizzes"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Level &amp; XP</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-2xl font-bold">
              {dbUnavailable ? "—" : `Level ${level}`}
            </div>
            {!dbUnavailable && (
              <div className="space-y-1">
                <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden">
                  <div
                    className="h-full rounded-full bg-primary transition-all"
                    style={{ width: `${xpIntoLevel}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  {points} XP ({100 - xpIntoLevel} XP to Level {level + 1})
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Main interactive grid */}
      <div className="grid gap-4 lg:grid-cols-7">
        <div className="lg:col-span-4 min-w-0">
          <DashboardCharts
            quizData={quizData}
            courseData={courseData}
            courseMetric={courseMetric}
          />
        </div>
        <div className="lg:col-span-3 min-w-0">
          <AIStudyCoach
            enrolledCourses={enrolledItems.map((e) => e.title)}
            catalogCourses={catalogItems.map((c) => c.title)}
            quizzesTaken={quizzesTaken}
            avgQuizScore={avgQuizScore}
          />
        </div>
      </div>

      {/* Continue Learning (if enrolled) */}
      {enrolledItems.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold tracking-tight">Continue Learning</h2>
            <Link
              href="/dashboard/courses"
              className="text-sm font-medium text-primary hover:underline inline-flex items-center gap-1"
            >
              My Courses
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {enrolledItems.map((course) => {
              const targetHref = course.firstLessonId
                ? `/courses/${course.courseId}/lessons/${course.firstLessonId}`
                : `/courses/${course.courseId}`;
              return (
                <Card key={course.courseId} className="overflow-hidden flex flex-col">
                  {course.thumbnail && (
                    <div className="relative aspect-video w-full bg-zinc-100 dark:bg-zinc-900">
                      <Image
                        src={course.thumbnail}
                        alt={course.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <CardContent className="p-4 flex-1 flex flex-col gap-3">
                    <div className="space-y-1">
                      {course.category && (
                        <Badge variant="secondary" className="text-[11px]">
                          {course.category}
                        </Badge>
                      )}
                      <h3 className="font-semibold leading-snug line-clamp-2">
                        {course.title}
                      </h3>
                    </div>
                    <div className="space-y-1 mt-auto">
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>{course.lessonCount} lessons</span>
                        <span>{course.progress}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                        <div
                          className="h-full rounded-full bg-primary transition-all"
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>
                    </div>
                    <Link
                      href={targetHref}
                      className={cn(buttonVariants({ size: "sm" }), "w-full")}
                    >
                      <PlayCircle className="mr-1.5 h-4 w-4" />
                      Continue
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* Recommended / Catalog courses */}
      {recommendedCourses.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold tracking-tight">
                {enrolledItems.length > 0
                  ? "Recommended Next"
                  : "Explore AI & ML Courses"}
              </h2>
              <p className="text-xs text-muted-foreground">
                Enroll for free and start learning with the built-in AI Tutor.
              </p>
            </div>
            <Link
              href="/search"
              className="text-sm font-medium text-primary hover:underline inline-flex items-center gap-1"
            >
              View all
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {recommendedCourses.slice(0, 4).map((course) => (
              <Link
                key={course.courseId}
                href={`/courses/${course.courseId}`}
                className="group"
              >
                <Card className="overflow-hidden h-full flex flex-col transition-shadow hover:shadow-md">
                  {course.thumbnail && (
                    <div className="relative aspect-video w-full bg-zinc-100 dark:bg-zinc-900 overflow-hidden">
                      <Image
                        src={course.thumbnail}
                        alt={course.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <CardContent className="p-4 flex-1 flex flex-col gap-2">
                    {course.category && (
                      <Badge variant="secondary" className="w-fit text-[11px]">
                        {course.category}
                      </Badge>
                    )}
                    <h3 className="font-semibold text-sm leading-snug group-hover:text-primary transition-colors line-clamp-2">
                      {course.title}
                    </h3>
                    <div className="mt-auto pt-2 flex items-center justify-between text-xs text-muted-foreground">
                      <span>{course.lessonCount} lessons</span>
                      <span className="font-medium text-foreground">
                        {course.price === 0 ? "Free" : `$${course.price.toFixed(2)}`}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      )}

      {!dbUnavailable && catalogItems.length === 0 && (
        <Card>
          <CardHeader>
            <CardTitle>No courses published yet</CardTitle>
            <CardDescription>
              Once courses are published, they will appear here for quick access.
            </CardDescription>
          </CardHeader>
        </Card>
      )}
    </div>
  );
}
