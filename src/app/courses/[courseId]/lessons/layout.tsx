import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { CourseSidebar } from "./_components/course-sidebar";
import { AITutorWidget } from "@/components/ai-tutor-widget";

export default async function CourseLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ courseId: string }>
}) {
  const { courseId } = await params;
  const { userId } = await auth();

  if (!userId) {
    return redirect("/sign-in");
  }

  const dbUser = await db.user.findUnique({ where: { clerkId: userId } });

  if (!dbUser) {
    return redirect("/sign-in");
  }

  const course = await db.course.findUnique({
    where: {
      id: courseId,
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
    return redirect("/search");
  }

  const enrollment = await db.enrollment.findUnique({
    where: {
      studentId_courseId: {
        studentId: dbUser.id,
        courseId: courseId
      }
    }
  });

  if (!enrollment) {
    return redirect(`/courses/${courseId}`);
  }

  return (
    <div className="h-screen flex flex-col">
      <div className="flex-1 flex overflow-hidden">
        {/* Course Sidebar */}
        <div className="hidden md:flex h-full w-80 flex-col fixed inset-y-0 z-50">
          <CourseSidebar
            course={course}
            progressCount={enrollment.progress}
          />
        </div>
        <main className="md:pl-80 flex-1 h-full overflow-y-auto relative">
          {children}
          <AITutorWidget courseTitle={course.title} />
        </main>
      </div>
    </div>
  )
}
