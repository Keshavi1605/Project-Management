/**
 * File: app/(app)/delivery/page.tsx
 * Purpose: Unified delivery workspace for tasks, modules, logs, billing, SLA, and AMC tracking.
 */

import { KanbanBoard } from "@/components/app/kanban-board";
import { MetricTile } from "@/components/app/metric-tile";
import { TopBar } from "@/components/app/top-bar";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeaderCell, TableRow } from "@/components/ui/table";
import { calculateKanbanCompletion, groupTasksByStatus } from "@/lib/features/workspace";
import {
  amcTickets,
  deliveryModules,
  invoiceRecords,
  slaAlerts,
  timeLogEntries,
  workspaceTasks
} from "@/lib/mock-data";

export default function DeliveryPage() {
  const columns = groupTasksByStatus(workspaceTasks);
  const completion = calculateKanbanCompletion(workspaceTasks);
  const missingLogs = timeLogEntries.filter((entry) => entry.state === "missing").length;
  const openInvoices = invoiceRecords.filter((invoice) => invoice.status !== "paid").length;
  const openSla = slaAlerts.filter((alert) => alert.status === "open").length;

  return (
    <main className="space-y-5 pb-8">
      <TopBar
        title="Delivery"
        subtitle="Last-mile execution view for task flow, module progress, time logs, billing, notifications, and AMC."
      />

      <section className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <MetricTile detail="across all projects" label="Task completion" value={`${completion}%`} />
        <MetricTile detail="module-level ownership" label="Modules" value={deliveryModules.length} />
        <MetricTile detail="expert daily/weekly logs" label="Missing logs" value={missingLogs} />
        <MetricTile detail="billing + SLA + AMC" label="Open actions" value={openInvoices + openSla + amcTickets.length} />
      </section>

      <Card className="space-y-4">
        <h2 className="text-xl font-semibold">Task workflow</h2>
        <KanbanBoard columns={columns} />
      </Card>

      <section className="grid gap-4 xl:grid-cols-2">
        <Card>
          <h2 className="mb-3 text-xl font-semibold">Module progress</h2>
          <Table>
            <TableHead>
              <TableRow>
                <TableHeaderCell>Module</TableHeaderCell>
                <TableHeaderCell>Owner</TableHeaderCell>
                <TableHeaderCell>Deadline</TableHeaderCell>
                <TableHeaderCell>Progress</TableHeaderCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {deliveryModules.map((module) => (
                <TableRow key={module.id}>
                  <TableCell>{module.name}</TableCell>
                  <TableCell>{module.owner}</TableCell>
                  <TableCell>{module.deadline}</TableCell>
                  <TableCell>{module.progress}%</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>

        <Card>
          <h2 className="mb-3 text-xl font-semibold">Time tracking</h2>
          <Table>
            <TableHead>
              <TableRow>
                <TableHeaderCell>Log ID</TableHeaderCell>
                <TableHeaderCell>Expert</TableHeaderCell>
                <TableHeaderCell>Module</TableHeaderCell>
                <TableHeaderCell>Hours</TableHeaderCell>
                <TableHeaderCell>Status</TableHeaderCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {timeLogEntries.map((entry) => (
                <TableRow key={entry.id}>
                  <TableCell>{entry.id}</TableCell>
                  <TableCell>{entry.expert}</TableCell>
                  <TableCell>{entry.module}</TableCell>
                  <TableCell>{entry.hours}</TableCell>
                  <TableCell>{entry.state}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </section>

      <section className="grid gap-4 xl:grid-cols-3">
        <Card>
          <h2 className="mb-3 text-xl font-semibold">Invoice & billing</h2>
          <Table>
            <TableHead>
              <TableRow>
                <TableHeaderCell>Invoice</TableHeaderCell>
                <TableHeaderCell>Model</TableHeaderCell>
                <TableHeaderCell>Status</TableHeaderCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {invoiceRecords.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell>{invoice.id}</TableCell>
                  <TableCell>{invoice.billingModel}</TableCell>
                  <TableCell>{invoice.status}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>

        <Card>
          <h2 className="mb-3 text-xl font-semibold">Notifications & SLA</h2>
          <div className="space-y-2">
            {slaAlerts.map((alert) => (
              <article className="rounded-md border border-[var(--border)] p-3 text-sm" key={alert.id}>
                <p className="font-medium">{alert.event}</p>
                <p className="mt-1 opacity-75">{alert.projectId} · {alert.status}</p>
              </article>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="mb-3 text-xl font-semibold">AMC maintenance</h2>
          <div className="space-y-2">
            {amcTickets.map((ticket) => (
              <article className="rounded-md border border-[var(--border)] p-3 text-sm" key={ticket.id}>
                <p className="font-medium">{ticket.issue}</p>
                <p className="mt-1 opacity-75">{ticket.id} · {ticket.priority} · {ticket.status}</p>
              </article>
            ))}
          </div>
        </Card>
      </section>
    </main>
  );
}
