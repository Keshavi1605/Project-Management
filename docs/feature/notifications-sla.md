# Feature: Notifications + SLA

## User stories

- As a manager/admin, I can define SLA rules.
- As the system, I send reminders/escalations for SLA breaches.

## Routes

- `/admin/sla-rules`

## Firestore docs + indexes

- `slaRules/{id}` configuration.
- `notifications/{id}` stateful delivery records.
- Index: `notifications(status,scheduledAt)`.

## Security rules impact

- SLA rule writes restricted to manager/admin.
- Notification dispatch should run server-side only.

## Implementation checklist

- [x] Admin route scaffold
- [ ] SLA schema and evaluator job
- [ ] Reminder dispatcher (Functions/cron)
