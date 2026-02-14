/**
 * File: lib/auth/session.ts
 * Purpose: Server-side session extraction for route gating.
 * Security: Treat header-based extraction as dev-only; production should verify Firebase ID token.
 */

import { headers } from "next/headers";
import { cookies } from "next/headers";

import { ROLES, type Role } from "@/lib/auth/rbac";

/**
 * Minimal session shape for RBAC checks.
 */
export interface ServerSession {
  uid: string;
  role: Role;
  departmentId?: string;
}

/**
 * Reads request-scoped identity context.
 * In production, replace with verified Firebase ID token parsing.
 */
export async function getServerSession(): Promise<ServerSession | null> {
  const cookieStore = await cookies();
  const cookieUid = cookieStore.get("pm_uid")?.value;
  const cookieRole = cookieStore.get("pm_role")?.value;

  if (cookieUid && cookieRole && ROLES.includes(cookieRole as Role)) {
    return {
      uid: cookieUid,
      role: cookieRole as Role,
      departmentId: cookieStore.get("pm_department")?.value
    };
  }

  const requestHeaders = await headers();
  const uid = requestHeaders.get("x-user-id");
  const role = requestHeaders.get("x-user-role");

  if (!uid || !role || !ROLES.includes(role as Role)) {
    return null;
  }

  return {
    uid,
    role: role as Role,
    departmentId: requestHeaders.get("x-department-id") ?? undefined
  };
}
