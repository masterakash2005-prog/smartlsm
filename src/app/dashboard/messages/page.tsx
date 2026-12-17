import { MessageSquare } from "lucide-react";

export default function MessagesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Messages</h1>
        <p className="text-muted-foreground mt-1">Communicate with your teachers and peers.</p>
      </div>
      <div className="flex flex-col items-center justify-center min-h-[400px] border rounded-xl bg-white dark:bg-zinc-900 p-12 text-center space-y-4">
        <MessageSquare className="h-16 w-16 text-primary/30" />
        <div>
          <h2 className="text-xl font-semibold">No messages yet</h2>
          <p className="text-muted-foreground mt-2">Messages from teachers and peers will appear here.</p>
        </div>
      </div>
    </div>
  );
}
