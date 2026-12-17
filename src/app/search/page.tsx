import { db } from "@/lib/db";
import { CourseCard } from "@/components/course-card";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export default async function SearchPage({
  searchParams
}: {
  searchParams: Promise<{
    title?: string;
    categoryId?: string;
  }>
}) {
  const { title } = await searchParams;
  let dbUnavailable = false;
  let courses: Awaited<ReturnType<typeof findPublishedCourses>> = [];

  async function findPublishedCourses() {
    return db.course.findMany({
      where: {
        isPublished: true,
        ...(title
          ? {
              title: {
                contains: title,
                mode: "insensitive",
              },
            }
          : {}),
      },
      include: {
        modules: {
          include: {
            lessons: {
              where: {
                isPublished: true,
              }
            }
          }
        }
      },
      orderBy: {
        createdAt: "desc",
      }
    });
  }

  try {
    courses = await findPublishedCourses();
  } catch (error) {
    console.error("[SEARCH_PAGE_DB_ERROR]", error);
    dbUnavailable = true;
  }

  return (
    <>
      <div className="px-6 pt-6 md:hidden md:mb-0 block">
        <div className="relative w-full">
          <Search className="h-4 w-4 absolute top-3 left-3 text-slate-600" />
          <Input
            className="w-full md:w-[300px] pl-9 rounded-full bg-slate-100 focus-visible:ring-slate-200"
            placeholder="Search for a course"
          />
        </div>
      </div>
      <div className="p-6 space-y-4">
        <div className="grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4 gap-4">
          {courses.map((course) => {
            const lessonsCount = course.modules.reduce(
              (acc, module) => acc + module.lessons.length,
              0
            );

            return (
              <CourseCard
                key={course.id}
                id={course.id}
                title={course.title}
                imageUrl={course.thumbnail!}
                chaptersLength={lessonsCount}
                price={course.price!}
                category={course.category || "Uncategorized"}
              />
            )
          })}
        </div>
        {dbUnavailable ? (
          <div className="text-center text-sm text-muted-foreground mt-10">
            Course catalog temporarily unavailable — could not connect to MongoDB. Update DATABASE_URL in .env to load courses.
          </div>
        ) : courses.length === 0 && (
          <div className="text-center text-sm text-muted-foreground mt-10">
            No courses found
          </div>
        )}
      </div>
    </>
  );
}
