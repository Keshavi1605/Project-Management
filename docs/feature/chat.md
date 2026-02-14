# Feature: Chat + Activity Logs

## User stories

- As a project participant, I can send and read messages in project conversations.
- As the system, I capture auditable activity events.

## Routes

- `/projects/[projectId]/chat`

## Firestore docs + indexes

- `conversations/{id}` + `messages/{id}` with participant IDs.
- `activityLogs/{id}` with actor/action/resource metadata.
- Index: `messages(conversationId,createdAt)` and `activityLogs(projectId,createdAt)`.

## Security rules impact

- Message read/write only for conversation participants.
- Activity logs append-only from trusted server paths.

## Implementation checklist

- [x] Route scaffold
- [ ] Conversation/message schema and handlers
- [ ] Activity log writer utilities
