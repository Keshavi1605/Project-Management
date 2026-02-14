/**
 * File: app/(app)/admin/users/layout.tsx
 * Purpose: User management section shell with internal/customer subsection navigation.
 * Security: This route must remain restricted to admin and manager roles.
 */

import Link from "next/link";
import { type Route } from "next";

import { TopBar } from "@/components/app/top-bar";
import { Card } from "@/components/ui/card";

const sections = [
  { href: "/admin/users/internal" as Route, label: "Internal Users" },
  { href: "/admin/users/customers" as Route, label: "Customer Management" }
];

export default function AdminUsersLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="space-y-5 pb-8">
      <TopBar
        title="User Management"
        subtitle="Manage internal team accounts and customer access based on module requirements."
      />

      <Card className="flex flex-wrap gap-2">
        {sections.map((section) => (
          <Link
            className="rounded-md border border-[var(--border)] px-3 py-2 text-sm font-medium hover:bg-[var(--muted)]"
            href={section.href}
            key={section.href}
          >
            {section.label}
          </Link>
        ))}
      </Card>

      {children}
    </main>
  );
}
