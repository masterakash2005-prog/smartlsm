import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

import { db } from "@/lib/db";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ courseId: string; moduleId: string; lessonId: string }> }
) {
  try {
    const { courseId, lessonId } = await params;
    const { userId } = await auth();
    const { text, options, correctOption } = await req.json();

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

    const quiz = await db.quiz.findUnique({
      where: { lessonId: lessonId }
    });

    if (!quiz) {
      return new NextResponse("Quiz not found", { status: 404 });
    }

    const lastQuestion = await db.question.findFirst({
      where: { quizId: quiz.id },
      orderBy: { order: "desc" }
    });

    const newOrder = lastQuestion ? lastQuestion.order + 1 : 1;

    const question = await db.question.create({
      data: {
        text,
        options: JSON.stringify(options),
        correctOption,
        order: newOrder,
        quizId: quiz.id,
      }
    });

    return NextResponse.json(question);
  } catch (error) {
    console.log("[QUESTION_POST]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
