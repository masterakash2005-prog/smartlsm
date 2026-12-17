"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

interface VideoPlayerProps {
  videoUrl: string;
  courseId: string;
  lessonId: string;
};

export const VideoPlayer = ({
  videoUrl,
  courseId,
  lessonId,
}: VideoPlayerProps) => {
  const [isReady, setIsReady] = useState(false);
  const router = useRouter();

  return (
    <div className="relative aspect-video">
      {!isReady && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-800">
          <Loader2 className="h-8 w-8 animate-spin text-secondary" />
        </div>
      )}
      <video
        src={videoUrl}
        controls
        className="w-full h-full rounded-md object-cover"
        onCanPlay={() => setIsReady(true)}
        onEnded={() => {
          // Future: Call API to mark as complete
        }}
      />
    </div>
  )
}
