/**
 * File: app/page.tsx
 * Purpose: Root entrypoint redirect to dashboard.
 */

import { redirect } from "next/navigation";

export default function HomePage() {
  redirect("/dashboard");
}
