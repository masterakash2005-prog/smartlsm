import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { revalidatePath } from "next/cache";

export default async function CreateCoursePage() {
  const { userId } = await auth();

  if (!userId) {
    return redirect("/sign-in");
  }

  // Create course action
  async function onSubmit(formData: FormData) {
    "use server";
    
    const { userId } = await auth();
    if (!userId) throw new Error("Unauthorized");
    
    const dbUser = await db.user.findUnique({
      where: { clerkId: userId }
    });
    
    if (!dbUser || (dbUser.role !== "TEACHER" && dbUser.role !== "ADMIN")) {
      throw new Error("Unauthorized: Only teachers can create courses");
    }

    const title = formData.get("title") as string;
    
    if (!title || title.trim().length === 0) {
      throw new Error("Title is required");
    }

    const course = await db.course.create({
      data: {
        title,
        teacherId: dbUser.id,
      }
    });

    revalidatePath("/dashboard/teacher/courses");
    redirect(`/dashboard/teacher/courses/${course.id}`);
  }

  return (
    <div className="max-w-5xl mx-auto flex md:items-center md:justify-center h-full p-6">
      <div className="max-w-xl w-full">
        <h1 className="text-2xl font-bold mb-2">Name your course</h1>
        <p className="text-sm text-muted-foreground mb-8">
          What would you like to name your course? Don't worry, you can change this later.
        </p>

        <form action={onSubmit} className="space-y-8">
          <div className="space-y-2">
            <Label htmlFor="title">Course Title</Label>
            <Input
              id="title"
              name="title"
              placeholder="e.g. 'Advanced Web Development'"
              required
            />
            <p className="text-sm text-muted-foreground">
              What will you teach in this course?
            </p>
          </div>
          
          <div className="flex items-center gap-x-2">
            <Link href="/dashboard/teacher/courses">
              <Button type="button" variant="ghost">Cancel</Button>
            </Link>
            <Button type="submit">Continue</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
