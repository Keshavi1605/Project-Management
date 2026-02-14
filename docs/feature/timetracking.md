# Feature: Time Tracking

## User stories

- As an expert, I can log time against assigned modules.
- As a manager, I can review/approve logs.
- As a customer, I can view allowed summaries.

## Routes

- `/projects/[projectId]/timelogs`

## Firestore docs + indexes

- `timeLogs/{id}`: `projectId`, `moduleId`, `expertId`, `minutes`, `createdAt`.
- Index: `projectId ASC, expertId ASC, createdAt DESC`.

## Security rules impact

- Expert create/update own logs only.
- Manager/admin can review and approve.
- Customer read only approved/customer-visible aggregates.

## Implementation checklist

- [x] Time log schema
- [x] Route scaffold
- [ ] Approval states + missing-log alerts
