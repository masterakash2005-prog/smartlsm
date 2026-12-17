"use client";

import * as z from "zod";
import axios from "axios";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useFieldArray } from "react-hook-form";
import { Loader2, PlusCircle, Trash2 } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
  FormLabel,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

interface QuizFormProps {
  courseId: string;
  moduleId: string;
  lessonId: string;
};

const formSchema = z.object({
  text: z.string().min(1, "Question text is required"),
  options: z.array(z.string().min(1, "Option cannot be empty")).length(4),
  correctOption: z.string().refine((val) => !isNaN(parseInt(val)), {
    message: "You must select a correct option",
  }),
});

export const QuizForm = ({
  courseId,
  moduleId,
  lessonId
}: QuizFormProps) => {
  const [isCreating, setIsCreating] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [questions, setQuestions] = useState<any[]>([]);

  const toggleCreating = () => setIsCreating((current) => !current);

  const router = useRouter();

  // Fetch existing questions
  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const response = await axios.get(`/api/courses/${courseId}/modules/${moduleId}/lessons/${lessonId}/quiz`);
        if (response.data?.questions) {
          setQuestions(response.data.questions);
        }
      } catch (error) {
        console.log("No existing quiz found or error fetching");
      }
    };
    fetchQuiz();
  }, [courseId, moduleId, lessonId]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      text: "",
      options: ["", "", "", ""],
      correctOption: "0",
    },
  });

  const { isSubmitting, isValid } = form.formState;

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      await axios.post(`/api/courses/${courseId}/modules/${moduleId}/lessons/${lessonId}/quiz/questions`, {
        ...values,
        correctOption: parseInt(values.correctOption)
      });
      toast.success("Question added");
      toggleCreating();
      form.reset();
      router.refresh();
      // Refetch
      const response = await axios.get(`/api/courses/${courseId}/modules/${moduleId}/lessons/${lessonId}/quiz`);
      if (response.data?.questions) {
        setQuestions(response.data.questions);
      }
    } catch {
      toast.error("Something went wrong");
    }
  }

  const onDelete = async (questionId: string) => {
    try {
      setIsUpdating(true);
      await axios.delete(`/api/courses/${courseId}/modules/${moduleId}/lessons/${lessonId}/quiz/questions/${questionId}`);
      toast.success("Question deleted");
      setQuestions(questions.filter(q => q.id !== questionId));
      router.refresh();
    } catch {
      toast.error("Something went wrong");
    } finally {
      setIsUpdating(false);
    }
  }

  return (
    <div className="relative mt-6 border bg-zinc-50 dark:bg-zinc-900 rounded-md p-4">
      {isUpdating && (
        <div className="absolute h-full w-full bg-zinc-500/20 top-0 right-0 rounded-md flex items-center justify-center z-10">
          <Loader2 className="animate-spin h-6 w-6 text-primary" />
        </div>
      )}
      <div className="font-medium flex items-center justify-between">
        Quiz Questions
        <Button onClick={toggleCreating} variant="ghost">
          {isCreating ? (
            <>Cancel</>
          ) : (
            <>
              <PlusCircle className="h-4 w-4 mr-2" />
              Add a question
            </>
          )}
        </Button>
      </div>

      {!isCreating && (
        <div className="mt-4 space-y-4">
          {questions.length === 0 ? (
            <p className="text-sm text-slate-500 italic">No questions added yet</p>
          ) : (
            questions.map((q, index) => (
              <div key={q.id} className="p-4 bg-white dark:bg-zinc-800 border rounded-md relative group">
                <p className="font-semibold text-sm mb-2">Q{index + 1}: {q.text}</p>
                <ul className="space-y-1 pl-4 list-disc text-sm text-muted-foreground">
                  {JSON.parse(q.options).map((opt: string, i: number) => (
                    <li key={i} className={i === q.correctOption ? "text-emerald-500 font-semibold" : ""}>
                      {opt} {i === q.correctOption && "(Correct)"}
                    </li>
                  ))}
                </ul>
                <Button
                  onClick={() => onDelete(q.id)}
                  variant="destructive"
                  size="icon"
                  className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))
          )}
        </div>
      )}

      {isCreating && (
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-6 mt-4 p-4 border rounded-md bg-white dark:bg-zinc-800"
          >
            <FormField
              control={form.control}
              name="text"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Question Text</FormLabel>
                  <FormControl>
                    <Input disabled={isSubmitting} placeholder="e.g. What is 2 + 2?" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="space-y-4">
              <FormLabel>Options (select the correct one)</FormLabel>
              <FormField
                control={form.control}
                name="correctOption"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-2"
                      >
                        {[0, 1, 2, 3].map((index) => (
                          <div key={index} className="flex items-center space-x-3">
                            <FormItem className="flex items-center space-x-3 space-y-0">
                              <FormControl>
                                <RadioGroupItem value={index.toString()} />
                              </FormControl>
                            </FormItem>
                            <FormField
                              control={form.control}
                              name={`options.${index}`}
                              render={({ field: inputField }) => (
                                <FormItem className="flex-1">
                                  <FormControl>
                                    <Input disabled={isSubmitting} placeholder={`Option ${index + 1}`} {...inputField} />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </div>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <Button disabled={!isValid || isSubmitting} type="submit">
              Save Question
            </Button>
          </form>
        </Form>
      )}
    </div>
  )
}
