# Firestore Data Map

Top-level collections recommended for the PRD/SRS entities:

- `users` (profile + role + departmentId)
- `customers`
- `departments`
- `projects`
- `tasks`
- `modules`
- `timeLogs`
- `conversations`
- `messages`
- `activityLogs`
- `fileDocuments`
- `fileVersions`
- `invoices`
- `paymentRecords`
- `notifications`
- `slaRules`
- `amcContracts`
- `amcTickets`
- `tenantSettings` (workspace-wide configuration)
- `onboardingState` (tenant setup checklist state)

## Denormalization strategy

Use reference IDs for joins and duplicate a few display fields for fast dashboards:

- `project.customerName`, `project.managerName`
- `task.projectTitle`
- `module.taskTitle`
- `timeLog.projectTitle`

This keeps list views and filters fast without expensive fan-out reads.

## Indexing guidelines

Create composite indexes as features are implemented:

- `projects`: `status ASC`, `managerId ASC`, `createdAt DESC`
- `tasks`: `projectId ASC`, `status ASC`, `createdAt DESC`
- `modules`: `projectId ASC`, `assignedExpertId ASC`, `status ASC`
- `timeLogs`: `projectId ASC`, `expertId ASC`, `createdAt DESC`
- `messages`: `conversationId ASC`, `createdAt ASC`
- `activityLogs`: `projectId ASC`, `createdAt DESC`
