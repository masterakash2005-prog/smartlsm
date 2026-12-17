"use client";

import * as z from "zod";
import axios from "axios";
import { Pencil, PlusCircle, Video } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { FileUpload } from "@/components/file-upload";

interface VideoFormProps {
  initialData: {
    content: string | null;
  };
  courseId: string;
  moduleId: string;
  lessonId: string;
};

const formSchema = z.object({
  content: z.string().min(1, {
    message: "Video is required",
  }),
});

export const VideoForm = ({
  initialData,
  courseId,
  moduleId,
  lessonId
}: VideoFormProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const toggleEdit = () => setIsEditing((current) => !current);

  const router = useRouter();

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      await axios.patch(`/api/courses/${courseId}/modules/${moduleId}/lessons/${lessonId}`, values);
      toast.success("Lesson video updated");
      toggleEdit();
      router.refresh();
    } catch {
      toast.error("Something went wrong");
    }
  }

  return (
    <div className="mt-6 border bg-zinc-50 dark:bg-zinc-900 rounded-md p-4">
      <div className="font-medium flex items-center justify-between">
        Lesson video
        <Button onClick={toggleEdit} variant="ghost">
          {isEditing && (
            <>Cancel</>
          )}
          {!isEditing && !initialData.content && (
            <>
              <PlusCircle className="h-4 w-4 mr-2" />
              Add a video
            </>
          )}
          {!isEditing && initialData.content && (
            <>
              <Pencil className="h-4 w-4 mr-2" />
              Edit video
            </>
          )}
        </Button>
      </div>
      {!isEditing && (
        !initialData.content ? (
          <div className="flex items-center justify-center h-60 bg-zinc-200 dark:bg-zinc-800 rounded-md mt-2">
            <Video className="h-10 w-10 text-zinc-500" />
          </div>
        ) : (
          <div className="relative aspect-video mt-2">
            <video
              className="w-full h-full rounded-md"
              controls
              src={initialData.content}
            />
          </div>
        )
      )}
      {isEditing && (
        <div>
          <FileUpload
            endpoint="chapterVideo"
            onChange={(url) => {
              if (url) {
                onSubmit({ content: url });
              }
            }}
          />
          <div className="text-xs text-muted-foreground mt-4">
            Upload this lesson's video
          </div>
        </div>
      )}
    </div>
  )
}
