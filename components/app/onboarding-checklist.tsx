/**
 * File: components/app/onboarding-checklist.tsx
 * Purpose: Interactive onboarding flow checklist for new workspace setup.
 */

"use client";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface OnboardingStep {
  id: string;
  title: string;
  detail: string;
}

const steps: OnboardingStep[] = [
  {
    id: "team",
    title: "Create team roles",
    detail: "Add admin, manager, expert, and customer users with claim-based roles."
  },
  {
    id: "project",
    title: "Create your first project",
    detail: "Start one active project and assign customer + manager ownership."
  },
  {
    id: "workflow",
    title: "Configure task workflow",
    detail: "Define task/module statuses and assign expert owners."
  },
  {
    id: "files",
    title: "Set file visibility",
    detail: "Mark internal vs customer-visible documents for governance."
  },
  {
    id: "billing",
    title: "Enable billing automation",
    detail: "Configure invoice generation and payment reminder schedule."
  }
];

export function OnboardingChecklist() {
  const [done, setDone] = useState<Record<string, boolean>>({});

  const completed = useMemo(() => steps.filter((step) => done[step.id]).length, [done]);
  const progress = Math.round((completed / steps.length) * 100);

  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Workspace onboarding</h2>
          <p className="text-sm opacity-75">Complete these steps to launch your SaaS workspace safely.</p>
        </div>
        <div className="rounded-full bg-[var(--muted)] px-3 py-2 text-sm font-medium">{progress}%</div>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-[var(--muted)]">
        <div className="h-full bg-[var(--accent)] transition-all" style={{ width: `${progress}%` }} />
      </div>

      <div className="space-y-2">
        {steps.map((step) => (
          <label className="flex items-start gap-3 rounded-md border border-[var(--border)] p-3" key={step.id}>
            <input
              checked={Boolean(done[step.id])}
              className="mt-1"
              onChange={(event) => {
                setDone((current) => ({
                  ...current,
                  [step.id]: event.target.checked
                }));
              }}
              type="checkbox"
            />
            <span>
              <p className="font-medium">{step.title}</p>
              <p className="text-sm opacity-75">{step.detail}</p>
            </span>
          </label>
        ))}
      </div>

      <div className="flex justify-end">
        <Button disabled={progress !== 100}>Finish onboarding</Button>
      </div>
    </Card>
  );
}
