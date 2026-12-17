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

    const assignment = await db.assignment.findUnique({
      where: {
        lessonId: lessonId,
      }
    });

    return NextResponse.json(assignment || null);
  } catch (error) {
    console.log("[ASSIGNMENT_GET]", error);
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
    const { description } = await req.json();

    if (!userId) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const dbUser = await db.user.findUnique({ where: { clerkId: userId } });
    if (!dbUser) return new NextResponse("Unauthorized", { status: 401 });

    const courseOwner = await db.course.findUnique({
      where: {
        id: courseId,
        teacherId: dbUser.id
      }
    });

    if (!courseOwner) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    let assignment = await db.assignment.findUnique({
      where: { lessonId: lessonId }
    });

    if (assignment) {
      assignment = await db.assignment.update({
        where: { id: assignment.id },
        data: { description }
      });
    } else {
      const lesson = await db.lesson.findUnique({ where: { id: lessonId } });
      if (!lesson) return new NextResponse("Lesson not found", { status: 404 });
      
      assignment = await db.assignment.create({
        data: {
          title: "Assignment: " + lesson.title,
          description,
          lessonId: lessonId,
        }
      });
    }

    return NextResponse.json(assignment);
  } catch (error) {
    console.log("[ASSIGNMENT_POST]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
