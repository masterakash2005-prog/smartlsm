import { Calendar, Clock } from "lucide-react";

export default function SchedulePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Schedule</h1>
        <p className="text-muted-foreground mt-1">Your upcoming lessons and deadlines.</p>
      </div>
      <div className="flex flex-col items-center justify-center min-h-[400px] border rounded-xl bg-white dark:bg-zinc-900 p-12 text-center space-y-4">
        <Calendar className="h-16 w-16 text-primary/30" />
        <div>
          <h2 className="text-xl font-semibold">No upcoming events</h2>
          <p className="text-muted-foreground mt-2">Enroll in courses to see your schedule here.</p>
        </div>
      </div>
    </div>
  );
}
