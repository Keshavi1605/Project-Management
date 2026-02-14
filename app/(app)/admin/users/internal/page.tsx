/**
 * File: app/(app)/admin/users/internal/page.tsx
 * Purpose: Internal user administration for Admin, Project Manager, and Consultant accounts.
 */

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeaderCell, TableRow } from "@/components/ui/table";
import { internalUserAccounts } from "@/lib/mock-data";

export default function InternalUsersPage() {
  const pendingCount = internalUserAccounts.filter((user) => user.onboardingStatus !== "Completed").length;
  const departmentCount = new Set(internalUserAccounts.map((user) => user.department)).size;

  return (
    <section className="space-y-4">
      <div className="grid gap-3 md:grid-cols-3">
        <Card>
          <p className="text-xs uppercase tracking-wide opacity-70">Internal users</p>
          <p className="mt-2 text-2xl font-semibold">{internalUserAccounts.length}</p>
        </Card>
        <Card>
          <p className="text-xs uppercase tracking-wide opacity-70">Onboarding pending</p>
          <p className="mt-2 text-2xl font-semibold">{pendingCount}</p>
        </Card>
        <Card>
          <p className="text-xs uppercase tracking-wide opacity-70">Departments mapped</p>
          <p className="mt-2 text-2xl font-semibold">{departmentCount}</p>
        </Card>
      </div>

      <Card>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-semibold">Internal users</h2>
          <Button>Add internal user</Button>
        </div>

        <Table>
          <TableHead>
            <TableRow>
              <TableHeaderCell>ID</TableHeaderCell>
              <TableHeaderCell>Name</TableHeaderCell>
              <TableHeaderCell>Role</TableHeaderCell>
              <TableHeaderCell>Department</TableHeaderCell>
              <TableHeaderCell>Onboarding</TableHeaderCell>
              <TableHeaderCell>Visibility scope</TableHeaderCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {internalUserAccounts.map((user) => (
              <TableRow key={user.id}>
                <TableCell>{user.id}</TableCell>
                <TableCell>
                  <p className="font-medium">{user.name}</p>
                  <p className="text-xs opacity-65">{user.email}</p>
                </TableCell>
                <TableCell>{user.role}</TableCell>
                <TableCell>{user.department}</TableCell>
                <TableCell>{user.onboardingStatus}</TableCell>
                <TableCell>{user.visibilityScope}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </section>
  );
}
