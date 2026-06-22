import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Badge } from "@/components/ui/badge";
import { TaskCard } from "./TaskCard";
import type { Task, TaskColumn } from "@/types";
import { cn } from "@/lib/utils";

const columnLabels: Record<TaskColumn, string> = {
  todo: "To Do",
  in_progress: "In Progress",
  done: "Done",
};

interface KanbanColumnProps {
  column: TaskColumn;
  tasks: Task[];
}

export function KanbanColumn({ column, tasks }: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id: column });

  return (
    <div
      ref={setNodeRef}
      className={cn(
        "flex flex-col rounded-lg border bg-card/50 min-h-[400px] transition-colors",
        isOver && "border-primary/50 bg-primary/5",
      )}
    >
      <div className="p-3 border-b flex items-center justify-between">
        <h3 className="font-semibold text-sm">{columnLabels[column]}</h3>
        <Badge variant="secondary">{tasks.length}</Badge>
      </div>
      <SortableContext
        items={tasks.map((t) => t.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="flex-1 p-2 space-y-2 overflow-y-auto">
          {tasks.length === 0 ? (
            <p className="text-xs text-muted-foreground text-center py-8">
              Drop tasks here
            </p>
          ) : (
            tasks.map((task) => <TaskCard key={task.id} task={task} />)
          )}
        </div>
      </SortableContext>
    </div>
  );
}
