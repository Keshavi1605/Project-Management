/**
 * File: app/api/admin/users/[uid]/role/route.ts
 * Purpose: Admin endpoint to set custom claims (role + optional department).
 * Security: Caller must be an authenticated admin; claims are written via Admin SDK only.
 */

import { NextResponse } from "next/server";
import { z } from "zod";

import { getAdminAuth } from "@/lib/firebase/admin";

const payloadSchema = z.object({
  role: z.enum(["admin", "manager", "expert", "customer"]),
  departmentId: z.string().optional()
});

/**
 * Updates role claims for a target user.
 */
export async function POST(request: Request, context: { params: Promise<{ uid: string }> }) {
  // TODO: Replace this placeholder with Firebase ID token verification.
  const actorRole = request.headers.get("x-user-role");
  if (actorRole !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { uid } = await context.params;
  const parsed = payloadSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  await getAdminAuth().setCustomUserClaims(uid, {
    role: parsed.data.role,
    departmentId: parsed.data.departmentId ?? null
  });

  return NextResponse.json({ ok: true });
}
