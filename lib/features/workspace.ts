/**
 * File: lib/features/workspace.ts
 * Purpose: Core dashboard and kanban business helpers.
 * Security: These helpers provide display logic only.
 */

import type { KanbanStatus, WorkspaceProject, WorkspaceTask } from "@/lib/mock-data";

export interface WorkspaceSummary {
  activeProjects: number;
  completedProjects: number;
  amcProjects: number;
  openTasks: number;
  inReviewTasks: number;
  totalEstimatedHours: number;
}

export interface KanbanColumn {
  status: KanbanStatus;
  label: string;
  tasks: WorkspaceTask[];
}

const statusLabels: Record<KanbanStatus, string> = {
  backlog: "Backlog",
  in_progress: "In Progress",
  review: "Review",
  done: "Done"
};

/**
 * Calculates top-level dashboard metrics.
 * @param projects Workspace projects.
 * @param tasks Workspace tasks.
 */
export function buildWorkspaceSummary(projects: WorkspaceProject[], tasks: WorkspaceTask[]): WorkspaceSummary {
  return {
    activeProjects: projects.filter((project) => project.status === "active").length,
    completedProjects: projects.filter((project) => project.status === "completed").length,
    amcProjects: projects.filter((project) => project.status === "amc").length,
    openTasks: tasks.filter((task) => task.status !== "done").length,
    inReviewTasks: tasks.filter((task) => task.status === "review").length,
    totalEstimatedHours: tasks.reduce((sum, task) => sum + task.estimateHours, 0)
  };
}

/**
 * Groups project tasks into kanban columns.
 * @param tasks Task records belonging to a project.
 */
export function groupTasksByStatus(tasks: WorkspaceTask[]): KanbanColumn[] {
  const order: KanbanStatus[] = ["backlog", "in_progress", "review", "done"];

  return order.map((status) => {
    return {
      status,
      label: statusLabels[status],
      tasks: tasks.filter((task) => task.status === status)
    };
  });
}

/**
 * Computes completion percentage for a task list.
 * @param tasks Task records.
 */
export function calculateKanbanCompletion(tasks: WorkspaceTask[]): number {
  if (tasks.length === 0) {
    return 0;
  }

  const doneCount = tasks.filter((task) => task.status === "done").length;
  return Math.round((doneCount / tasks.length) * 100);
}
