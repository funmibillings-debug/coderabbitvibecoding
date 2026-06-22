import { useMemo, useState } from "react";
import { Filter } from "lucide-react";
import { useAppStore } from "@/context/AppStore";
import { KanbanBoard } from "@/components/board/KanbanBoard";
import { AddTaskDialog } from "@/components/board/AddTaskDialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function ProjectBoard() {
  const { state, moveTask, taskPrefill, setTaskPrefill } = useAppStore();
  const [accountFilter, setAccountFilter] = useState<string>("all");
  const [milestoneFilter, setMilestoneFilter] = useState<string>("all");

  const milestoneTags = useMemo(() => {
    const tags = new Set(state.tasks.map((t) => t.milestoneTag));
    return Array.from(tags).sort();
  }, [state.tasks]);

  const filteredTasks = useMemo(() => {
    return state.tasks.filter((task) => {
      if (accountFilter !== "all" && task.accountId !== accountFilter)
        return false;
      if (milestoneFilter !== "all" && task.milestoneTag !== milestoneFilter)
        return false;
      return true;
    });
  }, [state.tasks, accountFilter, milestoneFilter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Project Board</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Account tasks across your book of business
          </p>
        </div>
        <AddTaskDialog
          prefill={taskPrefill}
          onPrefillConsumed={() => setTaskPrefill(null)}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Filter className="h-4 w-4 text-muted-foreground" />
        <Select value={accountFilter} onValueChange={setAccountFilter}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Filter by account" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All accounts</SelectItem>
            {state.accounts.map((a) => (
              <SelectItem key={a.id} value={a.id}>
                {a.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={milestoneFilter} onValueChange={setMilestoneFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by milestone" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All milestones</SelectItem>
            {milestoneTags.map((tag) => (
              <SelectItem key={tag} value={tag}>
                {tag}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {(accountFilter !== "all" || milestoneFilter !== "all") && (
          <button
            type="button"
            onClick={() => {
              setAccountFilter("all");
              setMilestoneFilter("all");
            }}
            className="text-xs text-primary hover:underline cursor-pointer"
          >
            Clear filters
          </button>
        )}
      </div>

      <KanbanBoard tasks={filteredTasks} onMoveTask={moveTask} />
    </div>
  );
}
