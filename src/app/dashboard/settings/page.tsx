import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { Settings, User, Shield, Bell } from "lucide-react";

export default async function SettingsPage() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const clerkUser = await currentUser();
  let role = "STUDENT";
  try {
    const dbUser = await db.user.findUnique({ where: { clerkId: userId } });
    role = dbUser?.role || "STUDENT";
  } catch (error) {
    console.error("[SETTINGS_DB_ERROR]", error);
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your account preferences.</p>
      </div>

      <div className="border rounded-xl overflow-hidden bg-white dark:bg-zinc-900">
        <div className="p-6 border-b">
          <div className="flex items-center gap-3">
            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
              {clerkUser?.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={clerkUser.imageUrl} alt="Avatar" className="h-full w-full object-cover" />
              ) : (
                <User className="h-8 w-8 text-primary" />
              )}
            </div>
            <div>
              <p className="font-semibold text-lg">{clerkUser?.firstName} {clerkUser?.lastName}</p>
              <p className="text-sm text-muted-foreground">{clerkUser?.emailAddresses[0]?.emailAddress}</p>
              <span className="inline-block mt-1 text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
                {role}
              </span>
            </div>
          </div>
        </div>

        <div className="divide-y">
          <div className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="font-medium text-sm">Account Security</p>
                <p className="text-xs text-muted-foreground">Manage via Clerk dashboard</p>
              </div>
            </div>
          </div>
          <div className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bell className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="font-medium text-sm">Notifications</p>
                <p className="text-xs text-muted-foreground">Email notifications enabled</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
