# Feature: AMC Maintenance

## User stories

- As a manager, I can create AMC contracts and tickets.
- As an expert, I can handle AMC tickets.
- As a customer, I can view AMC status for owned projects.

## Routes

- `/projects/[projectId]/amc`

## Firestore docs + indexes

- `amcContracts/{id}` + `amcTickets/{id}`.
- Index: `amcTickets(projectId,status,priority,updatedAt)`.

## Security rules impact

- Manager/admin create/update contracts.
- Expert updates only assigned tickets.
- Customer read scope restricted to owning account.

## Implementation checklist

- [x] Route scaffold
- [ ] AMC schemas and lifecycle handlers
- [ ] Escalation and SLA integration
