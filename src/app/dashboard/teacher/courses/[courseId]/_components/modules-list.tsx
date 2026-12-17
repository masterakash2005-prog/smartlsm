"use client";

import { Module } from "@prisma/client";
import { useEffect, useState } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Grip, Pencil } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface ModulesListProps {
  items: Module[];
  onReorder: (updateData: { id: string; position: number }[]) => void;
  onEdit: (id: string) => void;
}

const SortableItem = ({ item, onEdit }: { item: Module; onEdit: (id: string) => void }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "flex items-center gap-x-2 bg-zinc-100 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 border text-zinc-700 dark:text-zinc-300 rounded-md mb-4 text-sm",
        item.isPublished && "bg-emerald-100 dark:bg-emerald-900 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400",
        isDragging && "opacity-50"
      )}
    >
      <div
        className={cn(
          "px-2 py-3 border-r border-zinc-200 dark:border-zinc-700 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-l-md transition cursor-grab active:cursor-grabbing",
          item.isPublished && "border-emerald-200 dark:border-emerald-800 hover:bg-emerald-200 dark:hover:bg-emerald-800"
        )}
        {...attributes}
        {...listeners}
      >
        <Grip className="h-5 w-5" />
      </div>
      {item.title}
      <div className="ml-auto pr-2 flex items-center gap-x-2">
        {item.isPublished ? (
          <Badge className="bg-emerald-500 hover:bg-emerald-500 text-white">Published</Badge>
        ) : (
          <Badge className="bg-zinc-500 hover:bg-zinc-500 text-white">Draft</Badge>
        )}
        <Pencil
          onClick={() => onEdit(item.id)}
          className="w-4 h-4 cursor-pointer hover:opacity-75 transition"
        />
      </div>
    </div>
  );
};

export const ModulesList = ({
  items,
  onReorder,
  onEdit,
}: ModulesListProps) => {
  const [isMounted, setIsMounted] = useState(false);
  const [modules, setModules] = useState(items);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    setModules(items);
  }, [items]);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setModules((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);

        const newItems = arrayMove(items, oldIndex, newIndex);

        const bulkUpdateData = newItems.map((module, index) => ({
          id: module.id,
          position: index,
        }));

        onReorder(bulkUpdateData);

        return newItems;
      });
    }
  };

  if (!isMounted) {
    return null;
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={modules.map((m) => m.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="mt-4">
          {modules.map((module) => (
            <SortableItem key={module.id} item={module} onEdit={onEdit} />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
};
