import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

import { db } from "@/lib/db";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ courseId: string; lessonId: string }> }
) {
  try {
    const { userId } = await auth();
    const { assignmentId, fileUrl } = await req.json();

    if (!userId) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const dbUser = await db.user.findUnique({ where: { clerkId: userId } });
    if (!dbUser) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const submission = await db.submission.create({
      data: {
        fileUrl,
        assignmentId,
        studentId: dbUser.id,
      }
    });

    return NextResponse.json(submission);
  } catch (error) {
    console.log("[ASSIGNMENT_SUBMIT]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
