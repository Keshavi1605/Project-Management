/**
 * File: app/(app)/onboarding/page.tsx
 * Purpose: Guided onboarding route for initial tenant setup.
 */

import { OnboardingChecklist } from "@/components/app/onboarding-checklist";
import { TopBar } from "@/components/app/top-bar";
import { Card } from "@/components/ui/card";

const starterTracks = [
  {
    name: "Delivery baseline",
    detail: "Projects, tasks/modules, and time logs configured with RBAC visibility."
  },
  {
    name: "Client collaboration",
    detail: "Chat channels, customer-visible file lanes, and activity history enabled."
  },
  {
    name: "Revenue operations",
    detail: "Invoices, payment tracking, SLA reminders, and AMC maintenance prepared."
  }
];

export default function OnboardingPage() {
  return (
    <main className="space-y-5 pb-8">
      <TopBar title="Onboarding" subtitle="Launch your tenant with a repeatable setup flow for teams and projects." />

      <section className="grid gap-4 xl:grid-cols-[2fr_1fr]">
        <OnboardingChecklist />

        <Card className="space-y-3">
          <h2 className="text-xl font-semibold">Starter tracks</h2>
          <div className="space-y-2">
            {starterTracks.map((track) => (
              <article className="rounded-md border border-[var(--border)] p-3" key={track.name}>
                <p className="font-medium">{track.name}</p>
                <p className="mt-1 text-sm opacity-75">{track.detail}</p>
              </article>
            ))}
          </div>
        </Card>
      </section>
    </main>
  );
}
