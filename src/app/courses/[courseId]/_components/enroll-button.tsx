"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

export const EnrollButton = ({ courseId, price }: { courseId: string, price: number }) => {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const onClick = async () => {
    try {
      setIsLoading(true);
      const response = await axios.post(`/api/courses/${courseId}/enroll`);
      
      if (response.data.url) {
        window.location.assign(response.data.url);
      } else {
        toast.success("Successfully enrolled!");
        router.refresh();
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Button 
      onClick={onClick} 
      disabled={isLoading}
      size="lg" 
      className="w-full md:w-auto"
    >
      {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {price === 0 ? "Enroll for Free" : `Buy for $${price}`}
    </Button>
  )
}
