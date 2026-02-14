/**
 * File: components/ui/card.tsx
 * Purpose: Lightweight card wrapper for dashboard and entity sections.
 * Security: UI-only.
 */

import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

/**
 * Standard card wrapper.
 */
export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5", className)} {...props} />;
}
