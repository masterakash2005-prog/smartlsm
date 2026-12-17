import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { Chart } from "./_components/chart";

export default async function AnalyticsPage() {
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
    include: {
      enrollments: true,
    }
  });

  const data = courses.map((course) => ({
    name: course.title,
    enrollments: course.enrollments.length,
    revenue: course.enrollments.length * course.price
  }));

  const totalEnrollments = data.reduce((acc, curr) => acc + curr.enrollments, 0);
  const totalRevenue = data.reduce((acc, curr) => acc + curr.revenue, 0);

  return (
    <div className="p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="border rounded-md p-6 bg-zinc-50 dark:bg-zinc-900 shadow-sm">
          <h3 className="font-semibold text-lg text-muted-foreground">Total Revenue</h3>
          <p className="text-3xl font-bold">${totalRevenue.toFixed(2)}</p>
        </div>
        <div className="border rounded-md p-6 bg-zinc-50 dark:bg-zinc-900 shadow-sm">
          <h3 className="font-semibold text-lg text-muted-foreground">Total Enrollments</h3>
          <p className="text-3xl font-bold">{totalEnrollments}</p>
        </div>
      </div>
      <Chart data={data} />
    </div>
  );
}
