import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { DashboardHeader } from "@/components/dashboard/header";
import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";

export default async function SearchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { userId } = await auth();

  let role = "STUDENT";
  if (userId) {
    try {
      const dbUser = await db.user.findUnique({
        where: { clerkId: userId },
        select: { role: true }
      });
      role = dbUser?.role || "STUDENT";
    } catch (error) {
      console.error("[SEARCH_LAYOUT_DB_ERROR]", error);
    }
  }

  return (
    <div className="flex min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <div className="hidden md:block w-64 border-r bg-background">
        <DashboardSidebar role={role} />
      </div>

      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader />
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
