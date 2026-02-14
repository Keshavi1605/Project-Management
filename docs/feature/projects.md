# Feature: Projects

## User stories

- As a manager, I can create and manage projects with customer binding.
- As an expert/customer, I can view only permitted projects.

## Routes

- `/projects`
- `/projects/[projectId]/overview`

## Firestore docs + indexes

- `projects/{projectId}` with `status`, `managerId`, `customerId`.
- Index: `status ASC, managerId ASC, createdAt DESC`.

## Security rules impact

- Read/write allowed to admin.
- Manager limited to owned projects.
- Expert/customer limited to assignment/binding scope.

## Implementation checklist

- [x] Project route scaffold
- [x] Zod project schema
- [ ] Project CRUD handlers/server actions
- [ ] Project-scoped membership docs
