/**
 * File: lib/schemas/entities.ts
 * Purpose: Zod entity schemas shared across handlers, actions, and tests.
 * Security: Validate all incoming payloads before Firestore writes.
 */

import { z } from "zod";

/**
 * Shared status values for projects.
 */
export const projectStatusSchema = z.enum(["active", "completed", "amc"]);

/**
 * User profile and role metadata.
 */
export const userSchema = z.object({
  uid: z.string().min(1),
  name: z.string().min(1),
  email: z.string().email(),
  role: z.enum(["admin", "manager", "expert", "customer"]),
  departmentId: z.string().optional()
});

/**
 * Project entity with denormalized display fields for dashboard speed.
 */
export const projectSchema = z.object({
  id: z.string().min(1),
  customerId: z.string().min(1),
  customerName: z.string().min(1),
  managerId: z.string().min(1),
  managerName: z.string().min(1),
  status: projectStatusSchema,
  title: z.string().min(1),
  visibility: z.enum(["internal", "customer"]),
  createdAt: z.string().datetime()
});

/**
 * Task model stored under top-level tasks collection.
 */
export const taskSchema = z.object({
  id: z.string().min(1),
  projectId: z.string().min(1),
  title: z.string().min(1),
  status: z.enum(["open", "in_progress", "done", "blocked"]),
  createdBy: z.string().min(1)
});

/**
 * Module/Subtask model linked to parent task.
 */
export const moduleSchema = z.object({
  id: z.string().min(1),
  taskId: z.string().min(1),
  projectId: z.string().min(1),
  title: z.string().min(1),
  assignedExpertId: z.string().min(1).optional(),
  status: z.enum(["todo", "doing", "done"])
});

/**
 * Expert time log record.
 */
export const timeLogSchema = z.object({
  id: z.string().min(1),
  projectId: z.string().min(1),
  moduleId: z.string().min(1),
  expertId: z.string().min(1),
  minutes: z.number().int().positive(),
  note: z.string().max(2000).optional(),
  createdAt: z.string().datetime()
});

export type User = z.infer<typeof userSchema>;
export type Project = z.infer<typeof projectSchema>;
export type Task = z.infer<typeof taskSchema>;
export type Module = z.infer<typeof moduleSchema>;
export type TimeLog = z.infer<typeof timeLogSchema>;
