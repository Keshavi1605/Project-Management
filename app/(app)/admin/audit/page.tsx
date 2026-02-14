/**
 * File: app/(app)/admin/audit/page.tsx
 * Purpose: Admin audit route.
 * Security: Must be restricted to admin/manager in both UI and rules-backed APIs.
 */

export default function AdminAuditPage() {
  return (
    <main>
      <h1 className="text-3xl font-semibold">Admin: audit</h1>
      <p className="mt-2 text-sm opacity-80">Display immutable activity logs for privileged actions.</p>
    </main>
  );
}
