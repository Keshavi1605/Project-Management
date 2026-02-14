/**
 * File: app/api/auth/logout/route.ts
 * Purpose: Clears cookie-backed demo session.
 */

import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST() {
  const store = await cookies();
  store.delete("pm_uid");
  store.delete("pm_role");
  store.delete("pm_department");

  return NextResponse.json({ ok: true });
}
