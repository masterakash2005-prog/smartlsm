import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

import { db } from "@/lib/db";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ courseId: string; moduleId: string; lessonId: string }> }
) {
  try {
    const { lessonId } = await params;
    const { userId } = await auth();

    if (!userId) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const quiz = await db.quiz.findUnique({
      where: {
        lessonId: lessonId,
      },
      include: {
        questions: true,
      }
    });

    return NextResponse.json(quiz || null);
  } catch (error) {
    console.log("[QUIZ_GET]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}

export async function POST(
  req: Request,
  { params }: { params: Promise<{ courseId: string; moduleId: string; lessonId: string }> }
) {
  try {
    const { courseId, lessonId } = await params;
    const { userId } = await auth();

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

    let quiz = await db.quiz.findUnique({
      where: { lessonId: lessonId }
    });

    if (!quiz) {
      const lesson = await db.lesson.findUnique({ where: { id: lessonId } });
      if (!lesson) return new NextResponse("Lesson not found", { status: 404 });
      
      quiz = await db.quiz.create({
        data: {
          title: "Quiz: " + lesson.title,
          lessonId: lessonId,
        }
      });
    }

    return NextResponse.json(quiz);
  } catch (error) {
    console.log("[QUIZ_POST]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
