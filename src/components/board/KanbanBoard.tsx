import { useMemo, useState } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { KanbanColumn } from "./KanbanColumn";
import { TaskCard } from "./TaskCard";
import type { Task, TaskColumn } from "@/types";

const columns: TaskColumn[] = ["todo", "in_progress", "done"];

interface KanbanBoardProps {
  tasks: Task[];
  onMoveTask: (taskId: string, column: TaskColumn) => void;
}

export function KanbanBoard({ tasks, onMoveTask }: KanbanBoardProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
  );

  const tasksByColumn = useMemo(() => {
    const grouped: Record<TaskColumn, Task[]> = {
      todo: [],
      in_progress: [],
      done: [],
    };
    for (const task of tasks) {
      grouped[task.column].push(task);
    }
    return grouped;
  }, [tasks]);

  const activeTask = activeId
    ? tasks.find((t) => t.id === activeId)
    : undefined;

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(String(event.active.id));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveId(null);
    const { active, over } = event;
    if (!over) return;

    const taskId = String(active.id);
    const overId = String(over.id);

    if (columns.includes(overId as TaskColumn)) {
      onMoveTask(taskId, overId as TaskColumn);
      return;
    }

    const overTask = tasks.find((t) => t.id === overId);
    if (overTask) {
      onMoveTask(taskId, overTask.column);
    }
  };

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {columns.map((column) => (
          <KanbanColumn
            key={column}
            column={column}
            tasks={tasksByColumn[column]}
          />
        ))}
      </div>
      <DragOverlay>
        {activeTask ? <TaskCard task={activeTask} /> : null}
      </DragOverlay>
    </DndContext>
  );
}
