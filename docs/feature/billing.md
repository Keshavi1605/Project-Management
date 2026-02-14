# Feature: Billing + Invoices

## User stories

- As a manager/admin, I can generate invoices.
- As a customer, I can view invoices and payment status.

## Routes

- `/projects/[projectId]/billing`

## Firestore docs + indexes

- `invoices/{id}` + `paymentRecords/{id}`.
- Index: `invoices(projectId,status,dueDate)`.

## Security rules impact

- Invoice creation/update server-only.
- Customer read limited to bound customer account.

## Implementation checklist

- [x] Route scaffold
- [ ] Invoice schema + generator function
- [ ] PDF generation via Functions
