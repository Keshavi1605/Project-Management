# Feature: Tasks + Modules/Subtasks

## User stories

- As a manager, I can create/approve tasks and modules.
- As an expert, I can update progress on assigned modules.
- As a customer, I can create task requests where enabled.

## Routes

- `/projects/[projectId]/tasks`
- `/projects/[projectId]/modules`

## Firestore docs + indexes

- `tasks/{taskId}` linked to `projectId`.
- `modules/{moduleId}` linked to `taskId` and assignee.
- Index: `tasks(projectId,status,createdAt)` and `modules(projectId,assignedExpertId,status)`.

## Security rules impact

- Manager/admin write.
- Expert writes limited to assigned module status/progress.
- Customer create limited by project configuration.

## Implementation checklist

- [x] Task/module schemas
- [x] Route scaffolds
- [ ] Approval workflow handlers
- [ ] Customer task-request policy flags
