import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

import { db } from "@/lib/db";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ courseId: string }> }
) {
  try {
    const { courseId } = await params;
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

    const lastModule = await db.module.findFirst({
      where: {
        courseId: courseId,
      },
      orderBy: {
        order: "desc",
      },
    });

    const newOrder = lastModule ? lastModule.order + 1 : 1;

    const module = await db.module.create({
      data: {
        title,
        courseId: courseId,
        order: newOrder,
      }
    });

    return NextResponse.json(module);
  } catch (error) {
    console.log("[MODULES_POST]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
