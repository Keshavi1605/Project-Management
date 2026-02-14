# Security Model

This document tracks hard and soft enforcement boundaries.

## Hard enforcement

- Firestore Security Rules (`firestore.rules`)
- Firebase Auth + Custom Claims
- Server-only Admin SDK operations (`lib/firebase/admin.ts`)

## Soft enforcement

- UI route/button gating in `app/(app)/layout.tsx`
- Role predicates in `lib/auth/rbac.ts`

## Key guarantees

- No client-side access to service account credentials.
- Privileged writes (custom claims, invoice generation, escalations) must run server-side.
- Every feature update must include rules + tests + doc updates.
