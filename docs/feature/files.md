# Feature: Files + Versioning

## User stories

- As a manager/expert, I can upload and version internal/customer files.
- As a customer, I can view only customer-visible files.

## Routes

- `/projects/[projectId]/files`

## Firestore docs + indexes

- `fileDocuments/{id}` metadata.
- `fileVersions/{id}` immutable versions linked to document ID.
- Storage path convention: `projects/{projectId}/documents/{docId}/v{n}`.

## Security rules impact

- Enforce visibility (`internal` vs `customer`) and project scope.
- Restrict uploads/updates by role and project assignment.

## Implementation checklist

- [x] Route scaffold
- [ ] File metadata schemas
- [ ] Storage + Firestore transaction flow
