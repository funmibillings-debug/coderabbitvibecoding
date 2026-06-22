import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Calendar, GripVertical } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useAppStore } from "@/context/AppStore";
import { AccountLink } from "@/components/shared/AccountLink";
import type { Task } from "@/types";
import { cn } from "@/lib/utils";

interface TaskCardProps {
  task: Task;
}

function isOverdue(deadline: string) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(deadline) < today;
}

function formatDeadline(deadline: string) {
  return new Date(deadline).toLocaleDateString([], {
    month: "short",
    day: "numeric",
  });
}

export function TaskCard({ task }: TaskCardProps) {
  const { getAccountName } = useAppStore();
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const overdue = isOverdue(task.deadline) && task.column !== "done";

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "rounded-md border bg-background p-3 shadow-sm",
        isDragging && "opacity-50 ring-2 ring-primary",
        overdue && "border-destructive/50",
      )}
    >
      <div className="flex items-start gap-2">
        <button
          type="button"
          className="mt-0.5 text-muted-foreground hover:text-foreground cursor-grab active:cursor-grabbing"
          {...attributes}
          {...listeners}
        >
          <GripVertical className="h-4 w-4" />
        </button>
        <div className="flex-1 min-w-0 space-y-2">
          <p className="text-sm font-medium leading-snug">{task.title}</p>
          <AccountLink
            accountId={task.accountId}
            name={getAccountName(task.accountId)}
          />
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="text-xs">
              {task.milestoneTag}
            </Badge>
            <span className="text-xs text-muted-foreground">
              {task.owner}
            </span>
          </div>
          <div
            className={cn(
              "flex items-center gap-1 text-xs",
              overdue ? "text-destructive font-medium" : "text-muted-foreground",
            )}
          >
            <Calendar className="h-3 w-3" />
            {formatDeadline(task.deadline)}
            {overdue && " (overdue)"}
          </div>
        </div>
      </div>
    </div>
  );
}
