/**
 * File: app/(app)/projects/[projectId]/overview/page.tsx
 * Purpose: Project control overview with delivery, billing, and customer context.
 */

import Link from "next/link";
import { notFound } from "next/navigation";

import { MetricTile } from "@/components/app/metric-tile";
import { TopBar } from "@/components/app/top-bar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { workspaceProjects, workspaceTasks } from "@/lib/mock-data";

interface PageProps {
  params: Promise<{ projectId: string }>;
}

export default async function ProjectOverviewPage({ params }: PageProps) {
  const { projectId } = await params;
  const project = workspaceProjects.find((item) => item.id === projectId);

  if (!project) {
    notFound();
  }

  const taskCount = workspaceTasks.filter((task) => task.projectId === projectId).length;
  const dueSoon = project.status === "active" ? "Due this quarter" : "Delivery complete";

  return (
    <main className="space-y-5 pb-8">
      <TopBar title={project.name} subtitle={`Customer: ${project.customerName} | Status: ${project.status}`} />

      <section className="grid gap-3 md:grid-cols-3">
        <MetricTile detail="delivery completion" label="Progress" value={`${project.progress}%`} />
        <MetricTile detail="task cards total" label="Task volume" value={taskCount} />
        <MetricTile detail={dueSoon} label="Target date" value={project.dueDate} />
      </section>

      <section className="grid gap-4 xl:grid-cols-2">
        <Card className="space-y-3">
          <h2 className="text-xl font-semibold">Delivery controls</h2>
          <p className="text-sm opacity-75">Run day-to-day delivery from kanban, module ownership, and timelog approvals.</p>
          <div className="flex flex-wrap gap-2">
            <Link href={`/projects/${project.id}/tasks`}>
              <Button>Open kanban</Button>
            </Link>
            <Link href={`/projects/${project.id}/modules`}>
              <Button variant="outline">Manage modules</Button>
            </Link>
            <Link href={`/projects/${project.id}/timelogs`}>
              <Button variant="outline">Review time logs</Button>
            </Link>
          </div>
        </Card>

        <Card className="space-y-3">
          <h2 className="text-xl font-semibold">Client operations</h2>
          <p className="text-sm opacity-75">Coordinate customer visibility, files, invoice cycle, and AMC follow-up from one panel.</p>
          <div className="flex flex-wrap gap-2">
            <Link href={`/projects/${project.id}/chat`}>
              <Button variant="outline">Open chat</Button>
            </Link>
            <Link href={`/projects/${project.id}/files`}>
              <Button variant="outline">Manage files</Button>
            </Link>
            <Link href={`/projects/${project.id}/billing`}>
              <Button variant="outline">Billing</Button>
            </Link>
            <Link href={`/projects/${project.id}/amc`}>
              <Button variant="outline">AMC tickets</Button>
            </Link>
          </div>
        </Card>
      </section>
    </main>
  );
}
