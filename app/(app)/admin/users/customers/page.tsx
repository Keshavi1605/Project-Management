/**
 * File: app/(app)/admin/users/customers/page.tsx
 * Purpose: Customer profile, onboarding, and visibility-rule management.
 */

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeaderCell, TableRow } from "@/components/ui/table";
import { customerAccounts } from "@/lib/mock-data";

export default function CustomerManagementPage() {
  const onboardingCount = customerAccounts.filter((customer) => customer.onboardingStatus !== "Completed").length;
  const highPriorityCount = customerAccounts.filter((customer) => customer.priority === "High").length;

  return (
    <section className="space-y-4">
      <div className="grid gap-3 md:grid-cols-3">
        <Card>
          <p className="text-xs uppercase tracking-wide opacity-70">Customers</p>
          <p className="mt-2 text-2xl font-semibold">{customerAccounts.length}</p>
        </Card>
        <Card>
          <p className="text-xs uppercase tracking-wide opacity-70">Onboarding in progress</p>
          <p className="mt-2 text-2xl font-semibold">{onboardingCount}</p>
        </Card>
        <Card>
          <p className="text-xs uppercase tracking-wide opacity-70">High-priority clients</p>
          <p className="mt-2 text-2xl font-semibold">{highPriorityCount}</p>
        </Card>
      </div>

      <Card>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-semibold">Customer management</h2>
          <Button>Add customer</Button>
        </div>

        <Table>
          <TableHead>
            <TableRow>
              <TableHeaderCell>ID</TableHeaderCell>
              <TableHeaderCell>Customer</TableHeaderCell>
              <TableHeaderCell>Active projects</TableHeaderCell>
              <TableHeaderCell>Visibility rules</TableHeaderCell>
              <TableHeaderCell>Onboarding</TableHeaderCell>
              <TableHeaderCell>Priority</TableHeaderCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {customerAccounts.map((customer) => (
              <TableRow key={customer.id}>
                <TableCell>{customer.id}</TableCell>
                <TableCell>
                  <p className="font-medium">{customer.company}</p>
                  <p className="text-xs opacity-65">
                    {customer.contact} · {customer.email}
                  </p>
                </TableCell>
                <TableCell>{customer.activeProjects}</TableCell>
                <TableCell>{customer.visibilityRules}</TableCell>
                <TableCell>{customer.onboardingStatus}</TableCell>
                <TableCell>{customer.priority}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </section>
  );
}
