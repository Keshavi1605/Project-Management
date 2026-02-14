/**
 * File: app/(app)/projects/[projectId]/billing/page.tsx
 * Purpose: Billing status and invoice operations panel.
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

const invoices = [
  { id: "INV-402", amount: "$14,000", status: "pending", dueDate: "2026-02-20" },
  { id: "INV-391", amount: "$8,500", status: "paid", dueDate: "2026-01-20" }
];

export default async function ProjectBillingPage({ params }: PageProps) {
  const { projectId } = await params;
  const project = workspaceProjects.find((item) => item.id === projectId);

  if (!project) {
    notFound();
  }

  return (
    <main className="space-y-5 pb-8">
      <TopBar title={`${project.name} Billing`} subtitle="Invoice generation, reminders, and payment tracking." />

      <Card>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Invoices</h2>
          <Button>Create invoice</Button>
        </div>

        <Table>
          <TableHead>
            <TableRow>
              <TableHeaderCell>Invoice</TableHeaderCell>
              <TableHeaderCell>Amount</TableHeaderCell>
              <TableHeaderCell>Status</TableHeaderCell>
              <TableHeaderCell>Due date</TableHeaderCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {invoices.map((invoice) => (
              <TableRow key={invoice.id}>
                <TableCell>{invoice.id}</TableCell>
                <TableCell>{invoice.amount}</TableCell>
                <TableCell>{invoice.status}</TableCell>
                <TableCell>{invoice.dueDate}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </main>
  );
}
