/**
 * File: app/(app)/layout.tsx
 * Purpose: Focused in-house project management shell with four primary sections.
 * Security: UI-gating only; Firestore rules remain mandatory for enforcement.
 */

import type { Route } from "next";
import { redirect } from "next/navigation";

import { SidebarNav, type SidebarNavSection } from "@/components/app/sidebar-nav";
import { getServerSession } from "@/lib/auth/session";

const mainSection: SidebarNavSection = {
  title: "Main",
  items: [
    { href: "/dashboard" as Route, label: "Dashboard" },
    { href: "/admin/users/internal" as Route, label: "User Management" },
    { href: "/projects" as Route, label: "Projects" },
    { href: "/delivery" as Route, label: "Delivery" }
  ]
};

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession();

  if (!session) {
    redirect("/login");
  }

  const sections = session.role === "admin" || session.role === "manager" ? [mainSection] : [
    {
      title: "Main",
      items: [
        { href: "/dashboard" as Route, label: "Dashboard" },
        { href: "/projects" as Route, label: "Projects" },
        { href: "/delivery" as Route, label: "Delivery" }
      ]
    }
  ];

  return (
    <div className="mx-auto grid min-h-screen max-w-[1440px] grid-cols-1 gap-4 px-4 py-4 lg:grid-cols-[280px_1fr]">
      <aside>
        <SidebarNav roleLabel={session.role} sections={sections} />
      </aside>
      <section className="min-w-0">{children}</section>
    </div>
  );
}
