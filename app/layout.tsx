/**
 * File: app/layout.tsx
 * Purpose: Root layout wrapper.
 * Security: No direct auth decisions; auth gating happens in app/(app)/layout.tsx.
 */

import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Project Management",
  description: "Single-app project loop with Firebase RBAC"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
