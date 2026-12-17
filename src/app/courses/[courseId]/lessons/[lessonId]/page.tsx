import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { VideoPlayer } from "./_components/video-player";
import { QuizPlayer } from "./_components/quiz-player";
import { AssignmentSubmit } from "./_components/assignment-submit";
import { MarkdownMessage } from "@/components/markdown-message";

export default async function LessonIdPage({
  params
}: {
  params: Promise<{ courseId: string; lessonId: string }>
}) {
  const { courseId, lessonId } = await params;
  const { userId } = await auth();

  if (!userId) {
    return redirect("/sign-in");
  }

  const dbUser = await db.user.findUnique({ where: { clerkId: userId } });

  if (!dbUser) {
    return redirect("/sign-in");
  }

  const lesson = await db.lesson.findUnique({
    where: {
      id: lessonId,
      isPublished: true,
    },
    include: {
      quiz: {
        include: { questions: true }
      },
      assignment: {
        include: {
          submissions: {
            where: {
              studentId: dbUser.id
            }
          }
        }
      }
    }
  });

  if (!lesson) {
    return redirect(`/courses/${courseId}`);
  }

  // TODO: Check if user is enrolled

  return (
    <div>
      <div className="flex flex-col max-w-4xl mx-auto pb-20">
        <div className="p-4 flex flex-col md:flex-row items-center justify-between">
          <h2 className="text-2xl font-semibold mb-2">
            {lesson.title}
          </h2>
        </div>
        
        {lesson.type === "VIDEO" && lesson.content && (
          <div className="p-4">
            <VideoPlayer
              lessonId={lessonId}
              courseId={courseId}
              videoUrl={lesson.content}
            />
          </div>
        )}

        {lesson.type === "QUIZ" && lesson.quiz && (
          <div className="p-4">
            <QuizPlayer
              quizId={lesson.quiz.id}
              questions={lesson.quiz.questions}
              lessonId={lessonId}
              courseId={courseId}
            />
          </div>
        )}

        {lesson.type === "ASSIGNMENT" && lesson.assignment && (
          <div className="p-4">
            <AssignmentSubmit
              assignmentId={lesson.assignment.id}
              description={lesson.assignment.description || ""}
              courseId={courseId}
              lessonId={lessonId}
              submission={lesson.assignment.submissions[0] || null}
            />
          </div>
        )}

        {lesson.type === "TEXT" && lesson.content && (
          <div className="p-4">
            <div className="rounded-xl border bg-white dark:bg-zinc-900 p-6 md:p-8 shadow-sm">
              <MarkdownMessage content={lesson.content} />
            </div>
          </div>
        )}

        <div className="px-4 mt-8">
          {/* Render any additional notes or resources here later */}
        </div>
      </div>
    </div>
  );
}
