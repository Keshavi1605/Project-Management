/**
 * File: lib/auth/demo-auth.ts
 * Purpose: Development-only credential map for local testing before Firebase token verification is wired.
 * Security: Do not use this mechanism in production.
 */

import { ROLES, type Role } from "@/lib/auth/rbac";

/**
 * Demo account description used for local cookie-based auth.
 */
export interface DemoAccount {
  email: string;
  password: string;
  uid: string;
  role: Role;
  departmentId?: string;
}

const defaultAccounts: DemoAccount[] = [
  {
    email: "admin@projman.local",
    password: "Admin123!",
    uid: "demo-admin",
    role: "admin"
  },
  {
    email: "manager@projman.local",
    password: "Manager123!",
    uid: "demo-manager",
    role: "manager",
    departmentId: "dep-eng"
  },
  {
    email: "expert@projman.local",
    password: "Expert123!",
    uid: "demo-expert",
    role: "expert",
    departmentId: "dep-eng"
  },
  {
    email: "customer@projman.local",
    password: "Customer123!",
    uid: "demo-customer",
    role: "customer"
  }
];

/**
 * Returns demo accounts from env or default fallback values.
 */
export function getDemoAccounts(): DemoAccount[] {
  const envRaw = process.env.DEMO_AUTH_USERS_JSON;
  if (!envRaw) {
    return defaultAccounts;
  }

  try {
    const parsed = JSON.parse(envRaw) as DemoAccount[];
    const isValid =
      Array.isArray(parsed) &&
      parsed.every((account) => {
        return (
          typeof account.email === "string" &&
          typeof account.password === "string" &&
          typeof account.uid === "string" &&
          ROLES.includes(account.role)
        );
      });

    return isValid ? parsed : defaultAccounts;
  } catch {
    return defaultAccounts;
  }
}

/**
 * Validates an email/password pair against local demo accounts.
 */
export function validateDemoCredentials(email: string, password: string): DemoAccount | null {
  const account = getDemoAccounts().find((candidate) => candidate.email === email);
  if (!account) {
    return null;
  }

  return account.password === password ? account : null;
}
