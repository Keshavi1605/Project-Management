# RBAC Model

Roles from PRD/SRS:

- `admin`
- `manager`
- `expert`
- `customer`

## Enforcement layers

1. UI gating (navigation/buttons/pages hidden where unauthorized).
2. Server checks (route handlers and server actions verify role and project scope).
3. Firestore Security Rules (hard enforcement; cannot be bypassed by client changes).

## Claims model

Use Firebase Custom Claims:

- `request.auth.token.role`
- `request.auth.token.departmentId`

Claims are written through Admin SDK only.

## Capability map

- `admin`: full access.
- `manager`: own department/project operations, approvals, reporting.
- `expert`: assigned modules/tasks and own time logs.
- `customer`: permitted project visibility, task requests, approved files/progress.

## Security rule checkpoints

- `users/{uid}`: self read, admin write, manager department read (if needed).
- `projects/{id}`: project-scope read/write by relation + role.
- `tasks/modules/timeLogs`: role + assignment constraints.
- `messages`: participants only.
- `fileDocuments/fileVersions`: visibility (`internal` vs `customer`) plus project binding.
