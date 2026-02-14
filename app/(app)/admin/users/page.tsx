/**
 * File: app/(app)/admin/users/page.tsx
 * Purpose: Redirects user-management root to internal users subsection.
 */

import { redirect } from "next/navigation";

export default function AdminUsersPage() {
  redirect("/admin/users/internal");
}
