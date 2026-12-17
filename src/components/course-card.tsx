import Image from "next/image";
import Link from "next/link";
import { BookOpen } from "lucide-react";

interface CourseCardProps {
  id: string;
  title: string;
  imageUrl: string;
  chaptersLength: number;
  price: number;
  category: string;
};

export const CourseCard = ({
  id,
  title,
  imageUrl,
  chaptersLength,
  price,
  category
}: CourseCardProps) => {
  return (
    <Link href={`/courses/${id}`}>
      <div className="group hover:shadow-sm transition overflow-hidden border rounded-lg p-3 h-full">
        <div className="relative w-full aspect-video rounded-md overflow-hidden">
          <Image
            fill
            className="object-cover"
            alt={title}
            src={imageUrl}
          />
        </div>
        <div className="flex flex-col pt-2">
          <div className="text-lg md:text-base font-medium group-hover:text-primary transition line-clamp-2">
            {title}
          </div>
          <p className="text-xs text-muted-foreground">
            {category}
          </p>
          <div className="my-3 flex items-center gap-x-2 text-sm md:text-xs">
            <div className="flex items-center gap-x-1 text-slate-500">
              <div className="bg-primary/10 p-1 rounded-full">
                <BookOpen className="w-4 h-4 text-primary" />
              </div>
              <span>
                {chaptersLength} {chaptersLength === 1 ? "Lesson" : "Lessons"}
              </span>
            </div>
          </div>
          <p className="text-md md:text-sm font-medium text-slate-700 dark:text-slate-300">
            {price === 0 ? "Free" : `$${price.toFixed(2)}`}
          </p>
        </div>
      </div>
    </Link>
  )
}
