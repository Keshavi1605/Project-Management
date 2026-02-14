/**
 * File: components/app/top-bar.tsx
 * Purpose: Shared lightweight page header for core application sections.
 */

import type { ReactNode } from "react";

interface TopBarProps {
  title: string;
  subtitle: string;
  actions?: ReactNode;
}

export function TopBar({ title, subtitle, actions }: TopBarProps) {
  return (
    <header className="mb-5 flex flex-col gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 md:flex-row md:items-center md:justify-between">
      <div>
        <h1 className="text-2xl font-semibold md:text-3xl">{title}</h1>
        <p className="mt-1 text-sm opacity-80">{subtitle}</p>
      </div>
      {actions ? <div className="flex gap-2">{actions}</div> : null}
    </header>
  );
}
