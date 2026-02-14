/**
 * File: components/ui/toast.tsx
 * Purpose: Simple toast placeholder component.
 * Security: UI-only; never expose sensitive server details in messages.
 */

import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export function Toast({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "fixed bottom-4 right-4 rounded-md border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm shadow",
        className
      )}
      {...props}
    />
  );
}
