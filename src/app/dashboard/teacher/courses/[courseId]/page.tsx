import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { 
  LayoutDashboard, 
  ListChecks, 
  CircleDollarSign, 
  ArrowLeft
} from "lucide-react";
import Link from "next/link";

import { db } from "@/lib/db";
import { TitleForm } from "./_components/title-form";
import { DescriptionForm } from "./_components/description-form";
import { ImageForm } from "./_components/image-form";
import { CategoryForm } from "./_components/category-form";
import { PriceForm } from "./_components/price-form";
import { ModulesForm } from "./_components/modules-form";
import { Banner } from "@/components/banner";
import { Actions } from "./_components/actions";

interface CourseIdPageProps {
  params: Promise<{ courseId: string }>;
}

export default async function CourseIdPage({
  params
}: CourseIdPageProps) {
  const { courseId } = await params;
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

  const course = await db.course.findUnique({
    where: {
      id: courseId,
      teacherId: dbUser.id
    },
    include: {
      modules: {
        orderBy: {
          order: "asc",
        },
      },
    },
  });

  if (!course) {
    return redirect("/");
  }

  const requiredFields = [
    course.title,
    course.description,
    course.thumbnail,
    course.price !== null,
    course.category,
    course.modules.some((module: any) => module.isPublished),
  ];

  const totalFields = requiredFields.length;
  const completedFields = requiredFields.filter(Boolean).length;

  const completionText = `(${completedFields}/${totalFields})`;

  const isComplete = requiredFields.every(Boolean);

  return (
    <>
      {!course.isPublished && (
        <Banner
          label="This course is unpublished. It will not be visible to the students."
        />
      )}
      <div className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-y-2">
            <Link
              href="/dashboard/teacher/courses"
              className="flex items-center text-sm hover:opacity-75 transition mb-6"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to courses
            </Link>
            <div className="flex items-center justify-between w-full">
              <div className="flex flex-col gap-y-2">
                <h1 className="text-2xl font-medium">
                  Course setup
                </h1>
                <span className="text-sm text-slate-700 dark:text-slate-400">
                  Complete all fields {completionText}
                </span>
              </div>
            </div>
          </div>
          <Actions
            disabled={!isComplete}
            courseId={courseId}
            isPublished={course.isPublished}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16">
          <div>
            <div className="flex items-center gap-x-2">
              <div className="bg-primary/10 p-2 rounded-full">
                <LayoutDashboard className="h-6 w-6 text-primary" />
              </div>
              <h2 className="text-xl font-medium">
                Customize your course
              </h2>
            </div>
            <TitleForm
              initialData={course}
              courseId={course.id}
            />
            <DescriptionForm
              initialData={course}
              courseId={course.id}
            />
            <ImageForm
              initialData={{ thumbnail: course.thumbnail }}
              courseId={course.id}
            />
            <CategoryForm
              initialData={{ category: course.category }}
              courseId={course.id}
            />
          </div>
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-x-2">
                <div className="bg-primary/10 p-2 rounded-full">
                  <ListChecks className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-xl font-medium">
                  Course modules
                </h2>
              </div>
              <ModulesForm
                initialData={course}
                courseId={course.id}
              />
            </div>
            <div>
              <div className="flex items-center gap-x-2">
                <div className="bg-primary/10 p-2 rounded-full">
                  <CircleDollarSign className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-xl font-medium">
                  Sell your course
                </h2>
              </div>
              <PriceForm
                initialData={course}
                courseId={course.id}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
