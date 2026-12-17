import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, LayoutDashboard, Video, Settings2 } from "lucide-react";

import { db } from "@/lib/db";
import { LessonTitleForm } from "./_components/lesson-title-form";
import { VideoForm } from "./_components/video-form";
import { TypeForm } from "./_components/type-form";
import { QuizForm } from "./_components/quiz-form";
import { AssignmentForm } from "./_components/assignment-form";

export default async function LessonIdPage({
  params
}: {
  params: Promise<{ courseId: string; lessonId: string }>
}) {
  const { courseId, lessonId } = await params;
  const { userId } = await auth();

  if (!userId) {
    return redirect("/");
  }

  const dbUser = await db.user.findUnique({
    where: { clerkId: userId }
  });

  if (!dbUser || (dbUser.role !== "TEACHER" && dbUser.role !== "ADMIN")) {
    return redirect("/");
  }

  const lesson = await db.lesson.findUnique({
    where: {
      id: lessonId,
    },
  });

  if (!lesson) {
    return redirect(`/dashboard/teacher/courses/${courseId}`);
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between">
        <div className="w-full">
          <Link
            href={`/dashboard/teacher/courses/${courseId}/modules/${lesson.moduleId}`}
            className="flex items-center text-sm hover:opacity-75 transition mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to module setup
          </Link>
          <div className="flex items-center justify-between w-full">
            <div className="flex flex-col gap-y-2">
              <h1 className="text-2xl font-medium">
                Lesson Creation
              </h1>
              <span className="text-sm text-slate-700 dark:text-slate-400">
                Complete all sections
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16">
        <div className="space-y-4">
          <div>
            <div className="flex items-center gap-x-2">
              <div className="bg-primary/10 p-2 rounded-full">
                <LayoutDashboard className="h-6 w-6 text-primary" />
              </div>
              <h2 className="text-xl font-medium">
                Customize your lesson
              </h2>
            </div>
            <LessonTitleForm
              initialData={lesson}
              courseId={courseId}
              moduleId={lesson.moduleId}
              lessonId={lesson.id}
            />
          </div>
          <div>
            <div className="flex items-center gap-x-2">
              <div className="bg-primary/10 p-2 rounded-full">
                <Settings2 className="h-6 w-6 text-primary" />
              </div>
              <h2 className="text-xl font-medium">
                Lesson Type
              </h2>
            </div>
            <TypeForm
              initialData={lesson}
              courseId={courseId}
              moduleId={lesson.moduleId}
              lessonId={lesson.id}
            />
          </div>
        </div>
        <div>
          {lesson.type === "VIDEO" && (
            <div>
              <div className="flex items-center gap-x-2">
                <div className="bg-primary/10 p-2 rounded-full">
                  <Video className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-xl font-medium">
                  Add a video
                </h2>
              </div>
              <VideoForm
                initialData={lesson}
                courseId={courseId}
                moduleId={lesson.moduleId}
                lessonId={lesson.id}
              />
            </div>
          )}

          {lesson.type === "QUIZ" && (
            <QuizForm
              courseId={courseId}
              moduleId={lesson.moduleId}
              lessonId={lesson.id}
            />
          )}

          {lesson.type === "ASSIGNMENT" && (
            <AssignmentForm
              courseId={courseId}
              moduleId={lesson.moduleId}
              lessonId={lesson.id}
            />
          )}

          {lesson.type === "TEXT" && (
            <div className="mt-6 border bg-zinc-50 dark:bg-zinc-900 rounded-md p-4">
              Rich Text Editor coming soon...
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
