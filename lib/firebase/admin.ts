/**
 * File: lib/firebase/admin.ts
 * Purpose: Server-only Firebase Admin initialization for claims and privileged operations.
 * Security: This module must never be imported by client components.
 */

import "server-only";

import { cert, getApps, initializeApp, type App, type ServiceAccount } from "firebase-admin/app";
import { getAuth, type Auth } from "firebase-admin/auth";
import { getFirestore, type Firestore } from "firebase-admin/firestore";

let cachedApp: App | null = null;

function loadServiceAccount(): ServiceAccount {
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!raw) {
    throw new Error("Missing FIREBASE_SERVICE_ACCOUNT_JSON env var.");
  }

  return JSON.parse(raw) as ServiceAccount;
}

/**
 * Returns the singleton Firebase Admin app.
 * Initialization is lazy so builds do not fail when env vars are absent.
 */
export function getAdminApp(): App {
  if (cachedApp) {
    return cachedApp;
  }

  const existing = getApps()[0];
  if (existing) {
    cachedApp = existing;
    return existing;
  }

  cachedApp = initializeApp({
    credential: cert(loadServiceAccount())
  });

  return cachedApp;
}

/**
 * Returns Firebase Admin Auth client.
 */
export function getAdminAuth(): Auth {
  return getAuth(getAdminApp());
}

/**
 * Returns Firebase Admin Firestore client.
 */
export function getAdminDb(): Firestore {
  return getFirestore(getAdminApp());
}
