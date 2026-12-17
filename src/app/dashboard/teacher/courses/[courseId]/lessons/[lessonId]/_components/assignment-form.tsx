"use client";

import * as z from "zod";
import axios from "axios";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Pencil } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface AssignmentFormProps {
  courseId: string;
  moduleId: string;
  lessonId: string;
};

const formSchema = z.object({
  description: z.string().min(1, "Instructions are required"),
});

export const AssignmentForm = ({
  courseId,
  moduleId,
  lessonId
}: AssignmentFormProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [assignmentData, setAssignmentData] = useState<any>(null);
  
  const toggleEdit = () => setIsEditing((current) => !current);

  const router = useRouter();

  useEffect(() => {
    const fetchAssignment = async () => {
      try {
        const response = await axios.get(`/api/courses/${courseId}/modules/${moduleId}/lessons/${lessonId}/assignment`);
        if (response.data) {
          setAssignmentData(response.data);
          form.setValue("description", response.data.description || "");
        }
      } catch (error) {
        console.log("No existing assignment found");
      }
    };
    fetchAssignment();
  }, [courseId, moduleId, lessonId]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      description: "",
    },
  });

  const { isSubmitting, isValid } = form.formState;

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      await axios.post(`/api/courses/${courseId}/modules/${moduleId}/lessons/${lessonId}/assignment`, values);
      toast.success("Assignment updated");
      toggleEdit();
      router.refresh();
      const response = await axios.get(`/api/courses/${courseId}/modules/${moduleId}/lessons/${lessonId}/assignment`);
      if (response.data) {
        setAssignmentData(response.data);
      }
    } catch {
      toast.error("Something went wrong");
    }
  }

  return (
    <div className="mt-6 border bg-zinc-50 dark:bg-zinc-900 rounded-md p-4">
      <div className="font-medium flex items-center justify-between">
        Assignment Instructions
        <Button onClick={toggleEdit} variant="ghost">
          {isEditing ? (
            <>Cancel</>
          ) : (
            <>
              <Pencil className="h-4 w-4 mr-2" />
              Edit instructions
            </>
          )}
        </Button>
      </div>
      {!isEditing && (
        <p className={`text-sm mt-2 ${!assignmentData?.description && "text-slate-500 italic"}`}>
          {assignmentData?.description || "No instructions provided yet."}
        </p>
      )}
      {isEditing && (
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-4 mt-4"
          >
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Textarea
                      disabled={isSubmitting}
                      placeholder="e.g. Please upload a PDF containing your essay..."
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex items-center gap-x-2">
              <Button
                disabled={!isValid || isSubmitting}
                type="submit"
              >
                Save
              </Button>
            </div>
          </form>
        </Form>
      )}
    </div>
  )
}
