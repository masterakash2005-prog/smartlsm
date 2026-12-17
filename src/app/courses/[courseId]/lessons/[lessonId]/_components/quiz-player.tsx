"use client";

import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

interface QuizPlayerProps {
  quizId: string;
  questions: any[];
  courseId: string;
  lessonId: string;
}

export const QuizPlayer = ({
  quizId,
  questions,
  courseId,
  lessonId
}: QuizPlayerProps) => {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [score, setScore] = useState<number | null>(null);
  
  const router = useRouter();

  if (!questions || questions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 bg-slate-100 dark:bg-zinc-900 rounded-md">
        <p className="text-slate-500">This quiz has no questions yet.</p>
      </div>
    );
  }

  const handleSelect = (questionId: string, optionIndex: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
  };

  const onSubmit = async () => {
    if (Object.keys(answers).length < questions.length) {
      toast.error("Please answer all questions before submitting.");
      return;
    }

    try {
      setIsSubmitting(true);
      const res = await axios.post(`/api/courses/${courseId}/lessons/${lessonId}/quiz/submit`, {
        quizId,
        answers,
      });
      setScore(res.data.score);
      toast.success(`Quiz completed! Score: ${res.data.score}%`);
      router.refresh();
    } catch {
      toast.error("Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (score !== null) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-emerald-50 dark:bg-emerald-900/20 rounded-md border border-emerald-200">
        <h2 className="text-3xl font-bold text-emerald-600 mb-4">Quiz Completed!</h2>
        <p className="text-xl">Your score: {score}%</p>
        <Button onClick={() => setScore(null)} variant="outline" className="mt-6">
          Retake Quiz
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8 bg-white dark:bg-zinc-900 p-6 rounded-md border shadow-sm">
      {questions.map((q, i) => (
        <div key={q.id} className="space-y-4">
          <h3 className="font-semibold text-lg">
            {i + 1}. {q.text}
          </h3>
          <RadioGroup
            onValueChange={(val) => handleSelect(q.id, parseInt(val))}
            className="space-y-3"
          >
            {JSON.parse(q.options).map((opt: string, index: number) => (
              <div key={index} className="flex items-center space-x-3 p-3 border rounded-md hover:bg-slate-50 dark:hover:bg-zinc-800 transition">
                <RadioGroupItem value={index.toString()} id={`${q.id}-${index}`} />
                <Label htmlFor={`${q.id}-${index}`} className="flex-1 cursor-pointer">{opt}</Label>
              </div>
            ))}
          </RadioGroup>
        </div>
      ))}
      <Button 
        onClick={onSubmit} 
        disabled={isSubmitting}
        className="w-full mt-6"
        size="lg"
      >
        {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
        Submit Quiz
      </Button>
    </div>
  );
}
