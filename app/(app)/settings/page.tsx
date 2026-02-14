/**
 * File: app/(app)/settings/page.tsx
 * Purpose: Workspace, notification, and security settings for SaaS admins/managers.
 * Security: Persist settings through server handlers with RBAC checks before production use.
 */

import { TopBar } from "@/components/app/top-bar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FormField, FormInput, FormLabel, FormTextArea } from "@/components/ui/form";

export default function SettingsPage() {
  return (
    <main className="space-y-5 pb-8">
      <TopBar title="Settings" subtitle="Manage workspace identity, notifications, and security defaults." />

      <section className="grid gap-4 xl:grid-cols-2">
        <Card className="space-y-3">
          <h2 className="text-xl font-semibold">Workspace profile</h2>
          <FormField>
            <FormLabel htmlFor="workspace-name">Workspace name</FormLabel>
            <FormInput defaultValue="Projman SaaS" id="workspace-name" />
          </FormField>
          <FormField>
            <FormLabel htmlFor="workspace-domain">Custom domain</FormLabel>
            <FormInput defaultValue="app.projman.ai" id="workspace-domain" />
          </FormField>
          <FormField>
            <FormLabel htmlFor="workspace-description">Description</FormLabel>
            <FormTextArea defaultValue="SaaS delivery platform for project, billing, and AMC operations." id="workspace-description" rows={4} />
          </FormField>
          <Button>Save profile</Button>
        </Card>

        <Card className="space-y-3">
          <h2 className="text-xl font-semibold">Notifications & SLA</h2>
          <FormField>
            <FormLabel htmlFor="sla-window">SLA warning window (hours)</FormLabel>
            <FormInput defaultValue="8" id="sla-window" type="number" />
          </FormField>
          <FormField>
            <FormLabel htmlFor="billing-reminder">Billing reminder cadence (days)</FormLabel>
            <FormInput defaultValue="7" id="billing-reminder" type="number" />
          </FormField>
          <FormField>
            <FormLabel htmlFor="ops-email">Ops alert email</FormLabel>
            <FormInput defaultValue="ops@projman.local" id="ops-email" type="email" />
          </FormField>
          <Button>Save notification rules</Button>
        </Card>

        <Card className="space-y-3 xl:col-span-2">
          <h2 className="text-xl font-semibold">Security defaults</h2>
          <p className="text-sm opacity-75">Keep hard enforcement in Firestore rules; these options tune defaults used by UI and APIs.</p>
          <div className="grid gap-3 md:grid-cols-3">
            <label className="flex items-center gap-2 rounded-md border border-[var(--border)] p-3 text-sm">
              <input defaultChecked type="checkbox" />
              Require MFA for admin role
            </label>
            <label className="flex items-center gap-2 rounded-md border border-[var(--border)] p-3 text-sm">
              <input defaultChecked type="checkbox" />
              Restrict customer file visibility by default
            </label>
            <label className="flex items-center gap-2 rounded-md border border-[var(--border)] p-3 text-sm">
              <input defaultChecked type="checkbox" />
              Auto-log privileged actions
            </label>
          </div>
          <Button>Save security defaults</Button>
        </Card>
      </section>
    </main>
  );
}
