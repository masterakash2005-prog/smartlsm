import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { PlusCircle, MoreHorizontal, Pencil } from "lucide-react";
import { format } from "date-fns";

export default async function TeacherCoursesPage() {
  const { userId } = await auth();

  if (!userId) {
    return redirect("/sign-in");
  }

  const dbUser = await db.user.findUnique({
    where: { clerkId: userId }
  });

  if (!dbUser || (dbUser.role !== "TEACHER" && dbUser.role !== "ADMIN")) {
    return redirect("/dashboard");
  }

  const courses = await db.course.findMany({
    where: {
      teacherId: dbUser.id,
    },
    orderBy: {
      createdAt: "desc"
    }
  });

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">My Courses</h1>
          <p className="text-muted-foreground mt-1">
            Manage your courses and view their performance.
          </p>
        </div>
        <Link href="/dashboard/teacher/courses/create">
          <Button>
            <PlusCircle className="h-4 w-4 mr-2" />
            New Course
          </Button>
        </Link>
      </div>

      <div className="border rounded-md">
        <div className="grid grid-cols-12 gap-4 p-4 border-b font-medium text-sm text-muted-foreground bg-muted/50">
          <div className="col-span-5">Title</div>
          <div className="col-span-2">Price</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-2">Created</div>
          <div className="col-span-1 text-right">Actions</div>
        </div>
        
        {courses.length === 0 && (
          <div className="p-8 text-center text-muted-foreground">
            No courses found. Click "New Course" to create one.
          </div>
        )}

        <div className="divide-y">
          {courses.map((course) => (
            <div key={course.id} className="grid grid-cols-12 gap-4 p-4 items-center text-sm">
              <div className="col-span-5 font-medium truncate">{course.title}</div>
              <div className="col-span-2">
                {course.price > 0 ? `$${course.price.toFixed(2)}` : "Free"}
              </div>
              <div className="col-span-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  course.isPublished ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-400"
                }`}>
                  {course.isPublished ? "Published" : "Draft"}
                </span>
              </div>
              <div className="col-span-2 text-muted-foreground">
                {format(new Date(course.createdAt), "MMM d, yyyy")}
              </div>
              <div className="col-span-1 flex justify-end">
                <Link href={`/dashboard/teacher/courses/${course.id}`}>
                  <Button variant="ghost" size="icon">
                    <Pencil className="h-4 w-4" />
                    <span className="sr-only">Edit</span>
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
