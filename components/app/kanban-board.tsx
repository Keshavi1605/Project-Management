/**
 * File: components/app/kanban-board.tsx
 * Purpose: Present task data in kanban column layout.
 */

import { Card } from "@/components/ui/card";
import type { KanbanColumn } from "@/lib/features/workspace";

interface KanbanBoardProps {
  columns: KanbanColumn[];
}

function priorityColor(priority: string): string {
  if (priority === "high") return "bg-red-100 text-red-700";
  if (priority === "medium") return "bg-amber-100 text-amber-700";
  return "bg-slate-100 text-slate-700";
}

export function KanbanBoard({ columns }: KanbanBoardProps) {
  return (
    <div className="grid gap-3 lg:grid-cols-4">
      {columns.map((column) => (
        <Card className="p-3" key={column.status}>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wide">{column.label}</h2>
            <span className="rounded-full bg-[var(--muted)] px-2 py-1 text-xs">{column.tasks.length}</span>
          </div>

          <div className="space-y-2">
            {column.tasks.length === 0 ? (
              <div className="rounded-md border border-dashed border-[var(--border)] p-3 text-xs opacity-70">No tasks in this lane.</div>
            ) : null}

            {column.tasks.map((task) => (
              <article className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-3" key={task.id}>
                <p className="text-sm font-medium">{task.title}</p>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                  <span className={`rounded-full px-2 py-1 ${priorityColor(task.priority)}`}>{task.priority}</span>
                  <span className="rounded-full bg-[var(--muted)] px-2 py-1">{task.assignee}</span>
                  <span className="rounded-full bg-[var(--muted)] px-2 py-1">{task.estimateHours}h</span>
                </div>
              </article>
            ))}
          </div>
        </Card>
      ))}
    </div>
  );
}
