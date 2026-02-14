/**
 * File: tests/rbac.test.ts
 * Purpose: Unit tests for RBAC helper predicates.
 */

import { describe, expect, it } from "vitest";

import { canAccessProject, hasMinimumRole } from "@/lib/auth/rbac";

describe("hasMinimumRole", () => {
  it("grants admin over manager", () => {
    expect(hasMinimumRole("admin", "manager")).toBe(true);
  });

  it("denies customer for expert requirement", () => {
    expect(hasMinimumRole("customer", "expert")).toBe(false);
  });
});

describe("canAccessProject", () => {
  it("allows assigned expert", () => {
    expect(
      canAccessProject("expert", {
        isProjectManager: false,
        isAssignedExpert: true,
        isBoundCustomer: false
      })
    ).toBe(true);
  });

  it("blocks unrelated customer", () => {
    expect(
      canAccessProject("customer", {
        isProjectManager: false,
        isAssignedExpert: false,
        isBoundCustomer: false
      })
    ).toBe(false);
  });
});
