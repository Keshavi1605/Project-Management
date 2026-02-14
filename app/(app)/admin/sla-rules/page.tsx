/**
 * File: app/(app)/admin/sla-rules/page.tsx
 * Purpose: Admin SLA rules route.
 * Security: Must be restricted to admin/manager in both UI and rules-backed APIs.
 */

export default function AdminSlaRulesPage() {
  return (
    <main>
      <h1 className="text-3xl font-semibold">Admin: SLA rules</h1>
      <p className="mt-2 text-sm opacity-80">Configure SLA windows and reminder policy hooks.</p>
    </main>
  );
}
