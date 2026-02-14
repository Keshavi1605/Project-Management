/**
 * File: app/(app)/projects/[projectId]/tasks/page.tsx
 * Purpose: Project-level kanban board for task operations.
 */

import { notFound } from "next/navigation";

import { KanbanBoard } from "@/components/app/kanban-board";
import { MetricTile } from "@/components/app/metric-tile";
import { TopBar } from "@/components/app/top-bar";
import { Card } from "@/components/ui/card";
import { buildWorkspaceSummary, calculateKanbanCompletion, groupTasksByStatus } from "@/lib/features/workspace";
import { workspaceProjects, workspaceTasks } from "@/lib/mock-data";

interface PageProps {
  params: Promise<{ projectId: string }>;
}

export default async function ProjectTasksPage({ params }: PageProps) {
  const { projectId } = await params;
  const project = workspaceProjects.find((item) => item.id === projectId);

  if (!project) {
    notFound();
  }

  const tasks = workspaceTasks.filter((task) => task.projectId === projectId);
  const columns = groupTasksByStatus(tasks);
  const completion = calculateKanbanCompletion(tasks);
  const summary = buildWorkspaceSummary([project], tasks);

  return (
    <main className="space-y-5 pb-8">
      <TopBar title={`${project.name} Kanban`} subtitle={`Customer: ${project.customerName} | Manager: ${project.managerName}`} />

      <section className="grid gap-3 md:grid-cols-3">
        <MetricTile detail="excluding done lane" label="Open tasks" value={summary.openTasks} />
        <MetricTile detail="pending manager approval" label="In review" value={summary.inReviewTasks} />
        <MetricTile detail="done lane progress" label="Completion" value={`${completion}%`} />
      </section>

      <Card className="space-y-4">
        <h2 className="text-xl font-semibold">Task board</h2>
        <KanbanBoard columns={columns} />
      </Card>
    </main>
  );
}
