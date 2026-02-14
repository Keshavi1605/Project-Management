/**
 * File: app/(app)/admin/roles/page.tsx
 * Purpose: Admin roles route.
 * Security: Must be restricted to admin/manager in both UI and rules-backed APIs.
 */

export default function AdminRolesPage() {
  return (
    <main>
      <h1 className="text-3xl font-semibold">Admin: roles</h1>
      <p className="mt-2 text-sm opacity-80">Review and manage role/claim assignments.</p>
    </main>
  );
}
