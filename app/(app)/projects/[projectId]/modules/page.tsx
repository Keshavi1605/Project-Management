/**
 * File: app/(app)/projects/[projectId]/modules/page.tsx
 * Purpose: Module ownership and execution tracker.
 */

import { notFound } from "next/navigation";

import { TopBar } from "@/components/app/top-bar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeaderCell, TableRow } from "@/components/ui/table";
import { workspaceProjects, workspaceTasks } from "@/lib/mock-data";

interface PageProps {
  params: Promise<{ projectId: string }>;
}

export default async function ProjectModulesPage({ params }: PageProps) {
  const { projectId } = await params;
  const project = workspaceProjects.find((item) => item.id === projectId);

  if (!project) {
    notFound();
  }

  const moduleRows = workspaceTasks
    .filter((task) => task.projectId === projectId)
    .map((task, index) => ({
      id: `MOD-${index + 1}`,
      name: task.title,
      owner: task.assignee,
      status: task.status,
      etaHours: task.estimateHours
    }));

  return (
    <main className="space-y-5 pb-8">
      <TopBar title={`${project.name} Modules`} subtitle="Manage module assignments, delivery status, and estimations." />

      <Card>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Module registry</h2>
          <Button>Add module</Button>
        </div>

        <Table>
          <TableHead>
            <TableRow>
              <TableHeaderCell>ID</TableHeaderCell>
              <TableHeaderCell>Module</TableHeaderCell>
              <TableHeaderCell>Owner</TableHeaderCell>
              <TableHeaderCell>Status</TableHeaderCell>
              <TableHeaderCell>ETA</TableHeaderCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {moduleRows.map((row) => (
              <TableRow key={row.id}>
                <TableCell>{row.id}</TableCell>
                <TableCell>{row.name}</TableCell>
                <TableCell>{row.owner}</TableCell>
                <TableCell>{row.status}</TableCell>
                <TableCell>{row.etaHours}h</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </main>
  );
}
