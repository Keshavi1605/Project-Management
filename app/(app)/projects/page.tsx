/**
 * File: app/(app)/projects/page.tsx
 * Purpose: Project management list focused on lifecycle, ownership, and delivery state.
 */

import Link from "next/link";

import { TopBar } from "@/components/app/top-bar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeaderCell, TableRow } from "@/components/ui/table";
import { workspaceProjects } from "@/lib/mock-data";

function statusClass(status: string): string {
  if (status === "active") return "bg-emerald-100 text-emerald-700";
  if (status === "completed") return "bg-blue-100 text-blue-700";
  return "bg-violet-100 text-violet-700";
}

export default function ProjectsPage() {
  return (
    <main className="space-y-5 pb-8">
      <TopBar
        title="Projects"
        subtitle="Manage project lifecycle (Active, Completed, AMC), ownership, and customer binding."
        actions={<Button>Create project</Button>}
      />

      <Card>
        <Table>
          <TableHead>
            <TableRow>
              <TableHeaderCell>Project</TableHeaderCell>
              <TableHeaderCell>Customer</TableHeaderCell>
              <TableHeaderCell>Manager</TableHeaderCell>
              <TableHeaderCell>Status</TableHeaderCell>
              <TableHeaderCell>Progress</TableHeaderCell>
              <TableHeaderCell>Due date</TableHeaderCell>
              <TableHeaderCell>Delivery</TableHeaderCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {workspaceProjects.map((project) => (
              <TableRow key={project.id}>
                <TableCell>
                  <p className="font-medium">{project.name}</p>
                  <p className="text-xs opacity-65">{project.id}</p>
                </TableCell>
                <TableCell>{project.customerName}</TableCell>
                <TableCell>{project.managerName}</TableCell>
                <TableCell>
                  <span className={`rounded-full px-2 py-1 text-xs ${statusClass(project.status)}`}>{project.status}</span>
                </TableCell>
                <TableCell>{project.progress}%</TableCell>
                <TableCell>{project.dueDate}</TableCell>
                <TableCell>
                  <Link href="/delivery">
                    <Button variant="ghost">Open delivery</Button>
                  </Link>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </main>
  );
}
