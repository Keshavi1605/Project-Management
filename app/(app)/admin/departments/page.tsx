/**
 * File: app/(app)/admin/departments/page.tsx
 * Purpose: Admin departments route.
 * Security: Must be restricted to admin/manager in both UI and rules-backed APIs.
 */

export default function AdminDepartmentsPage() {
  return (
    <main>
      <h1 className="text-3xl font-semibold">Admin: departments</h1>
      <p className="mt-2 text-sm opacity-80">Implement department CRUD and manager mappings.</p>
    </main>
  );
}
