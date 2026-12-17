import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

import { db } from "@/lib/db";
import { stripe } from "@/lib/stripe";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ courseId: string }> }
) {
  try {
    const { courseId } = await params;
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

    const course = await db.course.findUnique({
      where: {
        id: courseId,
        isPublished: true,
      }
    });

    if (!course) {
      return new NextResponse("Not found", { status: 404 });
    }

    const enrollment = await db.enrollment.findUnique({
      where: {
        studentId_courseId: {
          studentId: dbUser.id,
          courseId: courseId,
        }
      }
    });

    if (enrollment) {
      return new NextResponse("Already enrolled", { status: 400 });
    }

    if (course.price === 0) {
      const newEnrollment = await db.enrollment.create({
        data: {
          studentId: dbUser.id,
          courseId: courseId,
        }
      });

      return NextResponse.json(newEnrollment);
    }

    const session = await stripe.checkout.sessions.create({
      customer_email: dbUser.email,
      line_items: [
        {
          price_data: {
            currency: "USD",
            product_data: {
              name: course.title,
              description: course.description!,
            },
            unit_amount: Math.round(course.price * 100),
          },
          quantity: 1,
        }
      ],
      mode: "payment",
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/courses/${course.id}?success=1`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/courses/${course.id}?canceled=1`,
      metadata: {
        courseId: course.id,
        studentId: dbUser.id,
      }
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.log("[COURSE_ENROLL]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
