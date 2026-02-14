/**
 * File: app/(app)/projects/[projectId]/timelogs/page.tsx
 * Purpose: Time log approvals and audit view.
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

export default async function ProjectTimeLogsPage({ params }: PageProps) {
  const { projectId } = await params;
  const project = workspaceProjects.find((item) => item.id === projectId);

  if (!project) {
    notFound();
  }

  const logs = workspaceTasks
    .filter((task) => task.projectId === projectId)
    .map((task, index) => ({
      id: `TL-${3000 + index}`,
      expert: task.assignee,
      module: task.title,
      minutes: task.estimateHours * 50,
      state: task.status === "done" ? "approved" : "pending"
    }));

  return (
    <main className="space-y-5 pb-8">
      <TopBar title={`${project.name} Time Logs`} subtitle="Approve effort entries and monitor missing log risks." />

      <Card>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Latest logs</h2>
          <Button variant="outline">Run missing-log check</Button>
        </div>

        <Table>
          <TableHead>
            <TableRow>
              <TableHeaderCell>Log ID</TableHeaderCell>
              <TableHeaderCell>Expert</TableHeaderCell>
              <TableHeaderCell>Module</TableHeaderCell>
              <TableHeaderCell>Minutes</TableHeaderCell>
              <TableHeaderCell>Status</TableHeaderCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {logs.map((log) => (
              <TableRow key={log.id}>
                <TableCell>{log.id}</TableCell>
                <TableCell>{log.expert}</TableCell>
                <TableCell>{log.module}</TableCell>
                <TableCell>{log.minutes}</TableCell>
                <TableCell>{log.state}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </main>
  );
}
