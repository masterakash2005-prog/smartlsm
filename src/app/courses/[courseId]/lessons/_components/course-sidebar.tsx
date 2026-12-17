import { CourseSidebarItem } from "./course-sidebar-item";

interface CourseSidebarProps {
  course: any;
  progressCount: number;
}

export const CourseSidebar = ({
  course,
  progressCount,
}: CourseSidebarProps) => {
  return (
    <div className="h-full border-r flex flex-col overflow-y-auto shadow-sm bg-white dark:bg-zinc-950">
      <div className="p-8 flex flex-col border-b">
        <h1 className="font-semibold">
          {course.title}
        </h1>
        {/* Progress bar can be added here later */}
      </div>
      <div className="flex flex-col w-full">
        {course.modules.map((module: any) => (
          <div key={module.id} className="w-full">
            <div className="p-4 bg-zinc-50 dark:bg-zinc-900 border-b text-sm font-medium text-zinc-600 dark:text-zinc-400">
              {module.title}
            </div>
            <div className="flex flex-col w-full">
              {module.lessons.map((lesson: any) => (
                <CourseSidebarItem
                  key={lesson.id}
                  id={lesson.id}
                  label={lesson.title}
                  courseId={course.id}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
