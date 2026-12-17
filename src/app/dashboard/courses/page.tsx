import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import Link from "next/link";
import { BookOpen, PlayCircle, Clock } from "lucide-react";

export default async function StudentCoursesPage() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  let dbUnavailable = false;
  let enrollments: Awaited<ReturnType<typeof getEnrollments>> = [];

  async function getEnrollments(studentId: string) {
    return db.enrollment.findMany({
      where: { studentId },
      include: {
        course: {
          include: {
            modules: {
              include: { lessons: { orderBy: { order: "asc" } } },
              orderBy: { order: "asc" }
            }
          }
        }
      },
      orderBy: { createdAt: "desc" }
    });
  }

  try {
    const dbUser = await db.user.findUnique({ where: { clerkId: userId } });
    if (dbUser) {
      enrollments = await getEnrollments(dbUser.id);
    }
  } catch (error) {
    console.error("[STUDENT_COURSES_DB_ERROR]", error);
    dbUnavailable = true;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">My Courses</h1>
        <p className="text-muted-foreground mt-1">Continue learning where you left off.</p>
      </div>

      {dbUnavailable ? (
        <div className="flex flex-col items-center justify-center min-h-[400px] text-center space-y-4 border rounded-xl bg-white dark:bg-zinc-900 p-12">
          <BookOpen className="h-16 w-16 text-primary/30" />
          <div>
            <h2 className="text-xl font-semibold">Courses temporarily unavailable</h2>
            <p className="text-muted-foreground mt-2">Could not connect to MongoDB. Update DATABASE_URL in .env to load your enrollments.</p>
          </div>
        </div>
      ) : enrollments.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[400px] text-center space-y-4 border rounded-xl bg-white dark:bg-zinc-900 p-12">
          <BookOpen className="h-16 w-16 text-primary/30" />
          <div>
            <h2 className="text-xl font-semibold">No courses yet</h2>
            <p className="text-muted-foreground mt-2">Browse the catalog and enroll in a course to get started.</p>
          </div>
          <Link href="/search" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-full text-sm font-medium hover:opacity-90 transition">
            Browse Courses
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {enrollments.map(({ course, progress }) => {
            const firstLesson = course.modules[0]?.lessons[0];
            return (
              <div key={course.id} className="border rounded-xl overflow-hidden bg-white dark:bg-zinc-900 shadow-sm hover:shadow-md transition group">
                <div className="h-40 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                  <BookOpen className="h-12 w-12 text-primary/40" />
                </div>
                <div className="p-5 space-y-3">
                  <h3 className="font-semibold text-lg leading-tight">{course.title}</h3>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Progress</span>
                      <span>{Math.round(progress)}%</span>
                    </div>
                    <div className="h-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${progress}%` }} />
                    </div>
                  </div>
                  {firstLesson && (
                    <Link href={`/courses/${course.id}/lessons/${firstLesson.id}`} className="flex items-center gap-2 text-sm font-medium text-primary hover:underline">
                      <PlayCircle className="h-4 w-4" />
                      Continue Learning
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
