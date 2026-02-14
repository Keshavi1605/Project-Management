/**
 * File: tests/demo-auth.test.ts
 * Purpose: Unit tests for development credential checks.
 */

import { describe, expect, it } from "vitest";

import { validateDemoCredentials } from "@/lib/auth/demo-auth";

describe("validateDemoCredentials", () => {
  it("accepts known admin demo credentials", () => {
    const account = validateDemoCredentials("admin@projman.local", "Admin123!");
    expect(account?.role).toBe("admin");
  });

  it("rejects invalid password", () => {
    const account = validateDemoCredentials("admin@projman.local", "wrong");
    expect(account).toBeNull();
  });
});
