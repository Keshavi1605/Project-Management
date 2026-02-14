/**
 * File: lib/utils.ts
 * Purpose: Shared utility helpers for className composition.
 * Security: No direct security impact.
 */

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges conditional className values and resolves Tailwind conflicts.
 * @param inputs Class values from components.
 * @returns Final merged className string.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
