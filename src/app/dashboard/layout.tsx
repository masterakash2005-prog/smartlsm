import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { DashboardHeader } from "@/components/dashboard/header";
import { db } from "@/lib/db";
import { AlertTriangle } from "lucide-react";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  let role = "STUDENT";
  let points = 0;
  let dbUnavailable = false;

  try {
    // Sync user to database on first visit
    let dbUser = await db.user.findUnique({
      where: { clerkId: userId! },
      select: { role: true, points: true }
    });

    if (!dbUser) {
      // Create user in DB from Clerk data
      const clerkUser = await currentUser();
      if (clerkUser) {
        dbUser = await db.user.create({
          data: {
            clerkId: clerkUser.id,
            email: clerkUser.emailAddresses[0]?.emailAddress || "",
            firstName: clerkUser.firstName || "",
            lastName: clerkUser.lastName || "",
            imageUrl: clerkUser.imageUrl || "",
            role: "STUDENT",
          },
          select: { role: true, points: true }
        });
      }
    }

    role = dbUser?.role || "STUDENT";
    points = dbUser?.points || 0;
  } catch (error) {
    console.error("[DASHBOARD_LAYOUT_DB_ERROR]", error);
    dbUnavailable = true;
  }

  return (
    <div className="flex min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <div className="hidden md:block w-64 border-r bg-background">
        <DashboardSidebar role={role} points={points} />
      </div>

      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader role={role} points={points} />
        <main className="flex-1 p-6 overflow-auto">
          {dbUnavailable && (
            <div
              role="alert"
              className="mb-6 flex items-start gap-3 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100"
            >
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              <p>
                Database connection unavailable. Could not reach MongoDB using <code className="font-mono text-xs">DATABASE_URL</code> in <code className="font-mono text-xs">.env</code> — account sync and saved course data are temporarily unavailable until it is updated.
              </p>
            </div>
          )}
          {children}
        </main>
      </div>
    </div>
  );
}
