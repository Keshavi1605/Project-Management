/**
 * Purpose: Seed Firebase Auth emulator with baseline accounts and custom claims.
 * Usage: FIREBASE_AUTH_EMULATOR_HOST=127.0.0.1:9099 npm run seed:auth:emulator
 */

import { initializeApp, getApps } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

const projectId = process.env.FIREBASE_PROJECT_ID || process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "demo-projman";
const emulatorHost = process.env.FIREBASE_AUTH_EMULATOR_HOST;

if (!emulatorHost) {
  console.error("Missing FIREBASE_AUTH_EMULATOR_HOST (example: 127.0.0.1:9099)");
  process.exit(1);
}

const app = getApps().length ? getApps()[0] : initializeApp({ projectId });
const auth = getAuth(app);

const accounts = [
  { email: "admin@projman.local", password: "Admin123!", uid: "demo-admin", role: "admin" },
  {
    email: "manager@projman.local",
    password: "Manager123!",
    uid: "demo-manager",
    role: "manager",
    departmentId: "dep-eng"
  },
  {
    email: "expert@projman.local",
    password: "Expert123!",
    uid: "demo-expert",
    role: "expert",
    departmentId: "dep-eng"
  },
  { email: "customer@projman.local", password: "Customer123!", uid: "demo-customer", role: "customer" }
];

for (const account of accounts) {
  let userRecord;
  try {
    userRecord = await auth.getUserByEmail(account.email);
  } catch {
    userRecord = await auth.createUser({
      uid: account.uid,
      email: account.email,
      password: account.password,
      emailVerified: true
    });
  }

  await auth.setCustomUserClaims(userRecord.uid, {
    role: account.role,
    departmentId: account.departmentId ?? null
  });

  console.log(`Seeded ${account.email} (${account.role})`);
}
