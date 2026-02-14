# Feature: Auth + RBAC

## User stories

- As an admin, I can assign user role/department claims.
- As any user, I can sign in with email/password.
- As the system, I block access when claims are missing or invalid.

## Routes

- `/login`
- `/reset-password`
- `/api/admin/users/[uid]/role`

## Firestore docs + indexes

- `users/{uid}` stores role and department metadata.
- Index: `departmentId ASC, role ASC`.

## Security rules impact

- Self-read on user doc.
- Admin write on user doc.
- Claims (`request.auth.token.role`) required for privileged operations.

## Implementation checklist

- [x] RBAC helpers in `lib/auth/rbac.ts`
- [x] Session extractor in `lib/auth/session.ts`
- [x] Admin claims endpoint in `app/api/admin/users/[uid]/role/route.ts`
- [ ] Firebase ID token verification in server handlers
