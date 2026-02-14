/**
 * File: lib/auth/rbac.ts
 * Purpose: Shared RBAC types and helper predicates for UI and server checks.
 * Security: This is defense-in-depth only; hard enforcement must also exist in Firestore Rules.
 */

/**
 * Supported application roles from PRD/SRS.
 */
export const ROLES = ["admin", "manager", "expert", "customer"] as const;

/**
 * Role union type.
 */
export type Role = (typeof ROLES)[number];

const ROLE_WEIGHT: Record<Role, number> = {
  admin: 4,
  manager: 3,
  expert: 2,
  customer: 1
};

/**
 * Checks whether a role satisfies a minimum role requirement.
 * @param current Current user role.
 * @param minimum Minimum required role.
 */
export function hasMinimumRole(current: Role, minimum: Role): boolean {
  return ROLE_WEIGHT[current] >= ROLE_WEIGHT[minimum];
}

/**
 * Project membership details used for per-project read/write decisions.
 */
export interface ProjectScope {
  isProjectManager: boolean;
  isAssignedExpert: boolean;
  isBoundCustomer: boolean;
}

/**
 * Determines if a role can access project workspace data.
 * @param role User role.
 * @param scope Project relationship flags.
 */
export function canAccessProject(role: Role, scope: ProjectScope): boolean {
  if (role === "admin") return true;
  if (role === "manager") return scope.isProjectManager;
  if (role === "expert") return scope.isAssignedExpert;
  return scope.isBoundCustomer;
}

/**
 * Client/server route gating helper.
 * @param role Current role.
 * @param allowed Allowed role list.
 */
export function isRoleAllowed(role: Role, allowed: Role[]): boolean {
  return allowed.includes(role);
}
