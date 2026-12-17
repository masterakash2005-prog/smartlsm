import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

import { db } from "@/lib/db";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ courseId: string; moduleId: string }> }
) {
  try {
    const { courseId, moduleId } = await params;
    const { userId } = await auth();
    const { title } = await req.json();

    if (!userId) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const dbUser = await db.user.findUnique({
      where: { clerkId: userId }
    });

    if (!dbUser) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const courseOwner = await db.course.findUnique({
      where: {
        id: courseId,
        teacherId: dbUser.id
      }
    });

    if (!courseOwner) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const lastLesson = await db.lesson.findFirst({
      where: {
        moduleId: moduleId,
      },
      orderBy: {
        order: "desc",
      },
    });

    const newOrder = lastLesson ? lastLesson.order + 1 : 1;

    const lesson = await db.lesson.create({
      data: {
        title,
        moduleId: moduleId,
        order: newOrder,
        type: "VIDEO",
      }
    });

    return NextResponse.json(lesson);
  } catch (error) {
    console.log("[LESSONS_POST]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
