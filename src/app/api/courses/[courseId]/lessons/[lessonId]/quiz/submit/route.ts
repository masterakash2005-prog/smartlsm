import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

import { db } from "@/lib/db";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ courseId: string; lessonId: string }> }
) {
  try {
    const { lessonId } = await params;
    const { userId } = await auth();
    const { quizId, answers } = await req.json(); // answers is an object: { questionId: optionIndex }

    if (!userId) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const dbUser = await db.user.findUnique({ where: { clerkId: userId } });
    if (!dbUser) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const quiz = await db.quiz.findUnique({
      where: { id: quizId },
      include: { questions: true }
    });

    if (!quiz) {
      return new NextResponse("Quiz not found", { status: 404 });
    }

    let correctCount = 0;
    for (const question of quiz.questions) {
      if (answers[question.id] === question.correctOption) {
        correctCount++;
      }
    }

    const score = Math.round((correctCount / quiz.questions.length) * 100);

    const result = await db.quizResult.create({
      data: {
        score,
        quizId: quiz.id,
        studentId: dbUser.id,
      }
    });

    // Award XP points (e.g., 10 XP for every 100%)
    const pointsToAward = Math.round(score / 10);
    if (pointsToAward > 0) {
      await db.user.update({
        where: { id: dbUser.id },
        data: {
          points: {
            increment: pointsToAward
          }
        }
      });
    }

    return NextResponse.json(result);
  } catch (error) {
    console.log("[QUIZ_SUBMIT]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
