/**
 * File: components/app/sidebar-nav.tsx
 * Purpose: Sidebar navigation with route highlighting and logout action.
 * Security: UI-level gating only; backend/rules still enforce access.
 */

"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import type { Route } from "next";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface SidebarNavSection {
  title: string;
  items: Array<{
    href: Route;
    label: string;
  }>;
}

interface SidebarNavProps {
  roleLabel: string;
  sections: SidebarNavSection[];
}

export function SidebarNav({ roleLabel, sections }: SidebarNavProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [submittingLogout, setSubmittingLogout] = useState(false);

  async function handleLogout() {
    setSubmittingLogout(true);
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <Card className="h-fit p-4">
      <div className="mb-5 rounded-md bg-[var(--muted)] px-3 py-2">
        <p className="text-xs uppercase tracking-wide opacity-70">Signed in as</p>
        <p className="text-sm font-semibold capitalize">{roleLabel}</p>
      </div>

      <div className="space-y-4">
        {sections.map((section) => (
          <section key={section.title}>
            <p className="mb-1 text-xs uppercase tracking-wide opacity-60">{section.title}</p>
            <nav className="flex flex-col gap-1">
              {section.items.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    className={cn(
                      "rounded-md px-2 py-2 text-sm transition",
                      isActive ? "bg-[var(--accent)] text-[var(--accent-contrast)]" : "hover:bg-[var(--muted)]"
                    )}
                    href={item.href}
                    key={item.href}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </section>
        ))}
      </div>

      <Button className="mt-6 w-full" onClick={handleLogout} variant="outline">
        {submittingLogout ? "Logging out..." : "Logout"}
      </Button>
    </Card>
  );
}
