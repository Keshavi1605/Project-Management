/**
 * File: app/api/auth/login/route.ts
 * Purpose: Development login endpoint that sets cookie-backed session values.
 * Security: Temporary for local testing; replace with Firebase ID token verification.
 */

import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { z } from "zod";

import { validateDemoCredentials } from "@/lib/auth/demo-auth";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});

export async function POST(request: Request) {
  const parsed = loginSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const match = validateDemoCredentials(parsed.data.email, parsed.data.password);
  if (!match) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const store = await cookies();
  store.set("pm_uid", match.uid, {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    path: "/"
  });
  store.set("pm_role", match.role, {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    path: "/"
  });

  if (match.departmentId) {
    store.set("pm_department", match.departmentId, {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
      path: "/"
    });
  }

  return NextResponse.json({ ok: true, role: match.role });
}
