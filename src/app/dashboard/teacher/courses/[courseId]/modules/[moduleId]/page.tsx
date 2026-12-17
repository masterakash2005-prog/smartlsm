import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, LayoutDashboard, ListChecks } from "lucide-react";

import { db } from "@/lib/db";
import { ModuleTitleForm } from "./_components/module-title-form";
import { LessonsForm } from "./_components/lessons-form";
import { Banner } from "@/components/banner";
import { ModuleActions } from "./_components/module-actions";

interface ModuleIdPageProps {
  params: Promise<{ courseId: string; moduleId: string }>;
}

export default async function ModuleIdPage({
  params
}: ModuleIdPageProps) {
  const { courseId, moduleId } = await params;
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

  const module = await db.module.findUnique({
    where: {
      id: moduleId,
      courseId: courseId,
    },
    include: {
      lessons: {
        orderBy: {
          order: "asc",
        },
      },
    },
  });

  if (!module) {
    return redirect("/");
  }

  const requiredFields = [
    module.title,
    module.lessons.some(lesson => lesson.isPublished),
  ];

  const totalFields = requiredFields.length;
  const completedFields = requiredFields.filter(Boolean).length;

  const completionText = `(${completedFields}/${totalFields})`;

  const isComplete = requiredFields.every(Boolean);

  return (
    <>
      {!module.isPublished && (
        <Banner
          variant="warning"
          label="This module is unpublished. It will not be visible in the course."
        />
      )}
      <div className="p-6">
        <div className="flex items-center justify-between">
          <div className="w-full">
            <Link
              href={`/dashboard/teacher/courses/${courseId}`}
              className="flex items-center text-sm hover:opacity-75 transition mb-6"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to course setup
            </Link>
            <div className="flex items-center justify-between w-full">
              <div className="flex flex-col gap-y-2">
                <h1 className="text-2xl font-medium">
                  Module setup
                </h1>
                <span className="text-sm text-slate-700 dark:text-slate-400">
                  Complete all fields {completionText}
                </span>
              </div>
            </div>
          </div>
          <ModuleActions
            disabled={!isComplete}
            courseId={courseId}
            moduleId={moduleId}
            isPublished={module.isPublished}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16">
          <div className="space-y-4">
            <div>
              <div className="flex items-center gap-x-2">
                <div className="bg-primary/10 p-2 rounded-full">
                  <LayoutDashboard className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-xl font-medium">
                  Customize your module
                </h2>
              </div>
              <ModuleTitleForm
                initialData={module}
                courseId={courseId}
                moduleId={moduleId}
              />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-x-2">
              <div className="bg-primary/10 p-2 rounded-full">
                <ListChecks className="h-6 w-6 text-primary" />
              </div>
              <h2 className="text-xl font-medium">
                Module lessons
              </h2>
            </div>
            <LessonsForm
              initialData={module}
              courseId={courseId}
              moduleId={moduleId}
            />
          </div>
        </div>
      </div>
    </>
  );
}
