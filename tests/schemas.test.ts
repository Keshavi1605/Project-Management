/**
 * File: tests/schemas.test.ts
 * Purpose: Unit tests for Firestore payload validation.
 */

import { describe, expect, it } from "vitest";

import { timeLogSchema } from "@/lib/schemas/entities";

describe("timeLogSchema", () => {
  it("accepts valid payload", () => {
    const result = timeLogSchema.safeParse({
      id: "log-1",
      projectId: "proj-1",
      moduleId: "mod-1",
      expertId: "exp-1",
      minutes: 30,
      createdAt: "2026-02-10T00:00:00.000Z"
    });

    expect(result.success).toBe(true);
  });

  it("rejects invalid minutes", () => {
    const result = timeLogSchema.safeParse({
      id: "log-2",
      projectId: "proj-1",
      moduleId: "mod-1",
      expertId: "exp-1",
      minutes: -5,
      createdAt: "2026-02-10T00:00:00.000Z"
    });

    expect(result.success).toBe(false);
  });
});
