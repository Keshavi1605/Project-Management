/**
 * File: tests/workspace.test.ts
 * Purpose: Unit tests for workspace dashboard and kanban helper logic.
 */

import { describe, expect, it } from "vitest";

import { buildWorkspaceSummary, calculateKanbanCompletion, groupTasksByStatus } from "@/lib/features/workspace";
import { workspaceProjects, workspaceTasks } from "@/lib/mock-data";

describe("buildWorkspaceSummary", () => {
  it("computes aggregate metrics", () => {
    const summary = buildWorkspaceSummary(workspaceProjects, workspaceTasks);

    expect(summary.activeProjects).toBeGreaterThan(0);
    expect(summary.openTasks).toBeGreaterThan(0);
    expect(summary.totalEstimatedHours).toBeGreaterThan(0);
  });
});

describe("groupTasksByStatus", () => {
  it("returns all kanban columns in fixed order", () => {
    const columns = groupTasksByStatus(workspaceTasks);

    expect(columns.map((column) => column.status)).toEqual(["backlog", "in_progress", "review", "done"]);
  });
});

describe("calculateKanbanCompletion", () => {
  it("returns 0 for empty task arrays", () => {
    expect(calculateKanbanCompletion([])).toBe(0);
  });

  it("returns a rounded completion percentage", () => {
    const subset = workspaceTasks.slice(0, 4);
    expect(calculateKanbanCompletion(subset)).toBe(25);
  });
});
