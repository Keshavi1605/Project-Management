/**
 * File: app/(app)/projects/[projectId]/amc/page.tsx
 * Purpose: AMC contract and ticket operations board.
 */

import { notFound } from "next/navigation";

import { TopBar } from "@/components/app/top-bar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeaderCell, TableRow } from "@/components/ui/table";
import { workspaceProjects } from "@/lib/mock-data";

interface PageProps {
  params: Promise<{ projectId: string }>;
}

const tickets = [
  { id: "AMC-1001", issue: "Night backup latency", priority: "high", status: "in_progress" },
  { id: "AMC-1002", issue: "Monthly patch deployment", priority: "medium", status: "open" },
  { id: "AMC-1003", issue: "SSL cert renewal", priority: "low", status: "done" }
];

export default async function ProjectAmcPage({ params }: PageProps) {
  const { projectId } = await params;
  const project = workspaceProjects.find((item) => item.id === projectId);

  if (!project) {
    notFound();
  }

  return (
    <main className="space-y-5 pb-8">
      <TopBar title={`${project.name} AMC`} subtitle="Track AMC contract health and support tickets." />

      <Card>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">AMC tickets</h2>
          <Button>Create ticket</Button>
        </div>

        <Table>
          <TableHead>
            <TableRow>
              <TableHeaderCell>ID</TableHeaderCell>
              <TableHeaderCell>Issue</TableHeaderCell>
              <TableHeaderCell>Priority</TableHeaderCell>
              <TableHeaderCell>Status</TableHeaderCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {tickets.map((ticket) => (
              <TableRow key={ticket.id}>
                <TableCell>{ticket.id}</TableCell>
                <TableCell>{ticket.issue}</TableCell>
                <TableCell>{ticket.priority}</TableCell>
                <TableCell>{ticket.status}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </main>
  );
}
