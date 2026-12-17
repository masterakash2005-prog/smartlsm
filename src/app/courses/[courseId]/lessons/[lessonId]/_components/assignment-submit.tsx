"use client";

import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Loader2, FileText, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FileUpload } from "@/components/file-upload";

interface AssignmentSubmitProps {
  assignmentId: string;
  description: string;
  courseId: string;
  lessonId: string;
  submission: any;
}

export const AssignmentSubmit = ({
  assignmentId,
  description,
  courseId,
  lessonId,
  submission
}: AssignmentSubmitProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const onSubmit = async (url: string) => {
    try {
      setIsSubmitting(true);
      await axios.post(`/api/courses/${courseId}/lessons/${lessonId}/assignment/submit`, {
        assignmentId,
        fileUrl: url,
      });
      toast.success("Assignment submitted successfully!");
      router.refresh();
    } catch {
      toast.error("Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submission) {
    return (
      <div className="flex flex-col items-center justify-center p-12 bg-emerald-50 dark:bg-emerald-900/20 rounded-md border border-emerald-200 text-center">
        <CheckCircle className="h-16 w-16 text-emerald-500 mb-4" />
        <h2 className="text-2xl font-bold text-emerald-700 dark:text-emerald-400 mb-2">Assignment Submitted</h2>
        <p className="text-emerald-600 dark:text-emerald-500 mb-6">
          Your work has been submitted for grading.
        </p>
        {submission.grade !== null && (
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg border w-full max-w-md shadow-sm">
            <h3 className="font-semibold text-lg mb-2">Feedback & Grade</h3>
            <div className="flex items-center justify-between mb-4">
              <span className="text-slate-500">Grade:</span>
              <span className="font-bold text-lg">{submission.grade}/100</span>
            </div>
            <div className="text-left">
              <span className="text-slate-500 text-sm">Feedback:</span>
              <p className="mt-1">{submission.feedback || "No feedback provided."}</p>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6 bg-white dark:bg-zinc-900 p-8 rounded-md border shadow-sm">
      <div>
        <h3 className="font-semibold text-xl mb-4 flex items-center gap-2">
          <FileText className="h-6 w-6 text-primary" />
          Assignment Instructions
        </h3>
        <p className="text-muted-foreground whitespace-pre-wrap">
          {description}
        </p>
      </div>

      <div className="mt-8 pt-8 border-t">
        <h4 className="font-semibold mb-4">Submit your work</h4>
        {isSubmitting ? (
          <div className="flex flex-col items-center justify-center h-48 bg-zinc-50 dark:bg-zinc-800 rounded-md">
            <Loader2 className="h-8 w-8 animate-spin text-primary mb-2" />
            <p className="text-sm text-muted-foreground">Submitting...</p>
          </div>
        ) : (
          <FileUpload
            endpoint="courseAttachment"
            onChange={(url) => {
              if (url) {
                onSubmit(url);
              }
            }}
          />
        )}
      </div>
    </div>
  );
}
