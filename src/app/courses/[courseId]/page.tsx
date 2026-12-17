import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Image from "next/image";
import { CheckCircle, PlayCircle, Lock } from "lucide-react";

import { db } from "@/lib/db";
import { Button } from "@/components/ui/button";
import { EnrollButton } from "./_components/enroll-button";

interface CoursePageProps {
  params: Promise<{ courseId: string }>;
}

export default async function CoursePage({
  params
}: CoursePageProps) {
  const { courseId } = await params;
  const { userId } = await auth();

  const course = await db.course.findUnique({
    where: {
      id: courseId,
      isPublished: true,
    },
    include: {
      modules: {
        where: { isPublished: true },
        include: {
          lessons: {
            where: { isPublished: true },
            orderBy: { order: "asc" }
          }
        },
        orderBy: { order: "asc" }
      }
    }
  });

  if (!course) {
    return redirect("/");
  }

  let dbUser = null;
  if (userId) {
    dbUser = await db.user.findUnique({ where: { clerkId: userId } });
  }

  const enrollment = dbUser ? await db.enrollment.findUnique({
    where: {
      studentId_courseId: {
        studentId: dbUser.id,
        courseId: courseId
      }
    }
  }) : null;

  if (enrollment) {
    const firstModule = course.modules[0];
    const firstLesson = firstModule?.lessons[0];
    if (firstLesson) {
      return redirect(`/courses/${courseId}/lessons/${firstLesson.id}`);
    }
  }

  return (
    <div className="bg-zinc-50 dark:bg-zinc-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
                {course.title}
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl">
                {course.description}
              </p>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Course Content</h2>
              <div className="space-y-4">
                {course.modules.map((module: any) => (
                  <div key={module.id} className="border rounded-lg overflow-hidden bg-white dark:bg-zinc-900 shadow-sm">
                    <div className="bg-zinc-50 dark:bg-zinc-800/50 px-6 py-4 border-b">
                      <h3 className="font-semibold text-lg">{module.title}</h3>
                    </div>
                    <div className="divide-y">
                      {module.lessons.map((lesson: any) => (
                        <div key={lesson.id} className="px-6 py-4 flex items-center gap-3">
                          <PlayCircle className="h-5 w-5 text-zinc-400 shrink-0" />
                          <span className="text-sm font-medium">{lesson.title}</span>
                          {course.price > 0 && (
                            <Lock className="h-4 w-4 text-zinc-400 ml-auto" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 border rounded-2xl overflow-hidden bg-white dark:bg-zinc-900 shadow-xl">
              <div className="relative aspect-video">
                <Image
                  src={course.thumbnail || "/placeholder-course.jpg"}
                  alt={course.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-8 space-y-6">
                <div className="space-y-2">
                  <div className="text-3xl font-bold">
                    {course.price === 0 ? "Free" : `$${course.price.toFixed(2)}`}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Lifetime access • 24/7 Support
                  </div>
                </div>

                <EnrollButton 
                  courseId={courseId}
                  price={course.price}
                />

                <div className="space-y-4 pt-4 border-t">
                  <div className="flex items-center gap-3 text-sm font-medium">
                    <CheckCircle className="h-5 w-5 text-emerald-500" />
                    <span>Access on mobile and TV</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm font-medium">
                    <CheckCircle className="h-5 w-5 text-emerald-500" />
                    <span>Certificate of completion</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
