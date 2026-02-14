/**
 * File: app/(app)/dashboard/page.tsx
 * Purpose: Main dashboard showing only core modules required by the project documentation.
 */

import { MetricTile } from "@/components/app/metric-tile";
import { TopBar } from "@/components/app/top-bar";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeaderCell, TableRow } from "@/components/ui/table";
import { buildWorkspaceSummary } from "@/lib/features/workspace";
import {
  customerAccounts,
  internalUserAccounts,
  invoiceRecords,
  slaAlerts,
  timeLogEntries,
  workspaceProjects,
  workspaceTasks
} from "@/lib/mock-data";

export default function DashboardPage() {
  const summary = buildWorkspaceSummary(workspaceProjects, workspaceTasks);
  const pendingInvoices = invoiceRecords.filter((invoice) => invoice.status !== "paid").length;
  const openSla = slaAlerts.filter((alert) => alert.status === "open").length;
  const missingLogs = timeLogEntries.filter((entry) => entry.state === "missing").length;

  return (
    <main className="space-y-5 pb-8">
      <TopBar
        title="Main Dashboard"
        subtitle="Essential overview for user management, projects, delivery, billing, and SLA control."
      />

      <section className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <MetricTile detail="admin, project manager, consultant" label="Internal users" value={internalUserAccounts.length} />
        <MetricTile detail="active client accounts" label="Customers" value={customerAccounts.length} />
        <MetricTile detail={`${summary.completedProjects} completed`} label="Projects" value={summary.activeProjects} />
        <MetricTile detail={`${openSla} SLA alerts, ${missingLogs} missing logs`} label="Delivery blockers" value={openSla + missingLogs} />
      </section>

      <section className="grid gap-4 xl:grid-cols-2">
        <Card>
          <h2 className="mb-3 text-xl font-semibold">Project status</h2>
          <Table>
            <TableHead>
              <TableRow>
                <TableHeaderCell>Project</TableHeaderCell>
                <TableHeaderCell>Manager</TableHeaderCell>
                <TableHeaderCell>Status</TableHeaderCell>
                <TableHeaderCell>Progress</TableHeaderCell>
                <TableHeaderCell>Due</TableHeaderCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {workspaceProjects.map((project) => (
                <TableRow key={project.id}>
                  <TableCell>{project.name}</TableCell>
                  <TableCell>{project.managerName}</TableCell>
                  <TableCell>{project.status}</TableCell>
                  <TableCell>{project.progress}%</TableCell>
                  <TableCell>{project.dueDate}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>

        <Card className="space-y-3">
          <h2 className="text-xl font-semibold">Operational checks</h2>
          <div className="grid gap-2">
            <div className="rounded-md border border-[var(--border)] p-3 text-sm">
              <p className="font-medium">Task and module workflow</p>
              <p className="mt-1 opacity-75">{summary.openTasks} open tasks, {summary.inReviewTasks} in manager review.</p>
            </div>
            <div className="rounded-md border border-[var(--border)] p-3 text-sm">
              <p className="font-medium">Time tracking and SLA</p>
              <p className="mt-1 opacity-75">{missingLogs} missing logs, {openSla} active SLA events.</p>
            </div>
            <div className="rounded-md border border-[var(--border)] p-3 text-sm">
              <p className="font-medium">Invoice and billing health</p>
              <p className="mt-1 opacity-75">{pendingInvoices} invoices require action (draft or pending).</p>
            </div>
          </div>
        </Card>
      </section>
    </main>
  );
}
