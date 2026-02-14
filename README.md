# Project Management App Starter

This repository contains a docs-first, RBAC-aware Next.js starter for the PRD/SRS-defined project loop:

- Auth + role-based access control (`admin`, `manager`, `expert`, `customer`)
- Projects, tasks/modules/subtasks, and time logs
- Chat/activity, file versioning, billing, SLA notifications, and AMC placeholders
- Firestore rules-first data access patterns

## Quick start

1. Install Node.js 20+.
2. Install dependencies: `npm install`
3. Run dev server: `npm run dev`
4. Run tests: `npm run test`
5. Generate API docs: `npm run docs:typedoc`

## Demo login accounts (development only)

- `admin@projman.local` / `Admin123!`
- `manager@projman.local` / `Manager123!`
- `expert@projman.local` / `Expert123!`
- `customer@projman.local` / `Customer123!`

These are for local testing only and are handled by `app/api/auth/login/route.ts`.

## Source-of-truth docs

- `docs/versions.md`
- `docs/architecture/route-map.md`
- `docs/architecture/data-map.md`
- `docs/architecture/rbac.md`
- `docs/feature/*.md`

## Security notes

- Never expose service account credentials to the browser.
- Use Firebase Admin SDK from server-only code.
- Enforce RBAC in both UI and Firestore Security Rules.
