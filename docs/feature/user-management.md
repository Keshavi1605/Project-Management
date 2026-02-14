# Feature: User Management + Customer Management

## Source requirements mapping

Derived from `Project_Modules_Documentation.pdf` sections:

- `1. USER MANAGEMENT MODULE`
- `2. CUSTOMER MANAGEMENT MODULE`

## User stories

- As an admin, I can manage internal users by role (`Admin`, `Project Manager`, `Consultant`) with department mapping.
- As an admin/manager, I can track internal onboarding status (welcome sent, password setup pending, completed).
- As an admin/manager, I can manage customer profiles, project access, and communication visibility.

## Routes

- `/admin/users/internal`
- `/admin/users/customers`

## Firestore docs + indexes

- `users/{uid}` for internal accounts and role metadata.
- `customers/{customerId}` for customer profile/contact data.
- Index suggestions:
  - `users(role, departmentId)`
  - `customers(priority, onboardingStatus)`

## Security rules impact

- Restrict reads/writes of user and customer management UIs to `admin` and `manager`.
- Keep customer visibility constraints tied to project/customer relationship in rules.

## Implementation checklist

- [x] User-management section layout with subsection navigation
- [x] Internal users table and onboarding controls layout
- [x] Customer management table and visibility controls layout
- [ ] Back these views with Firestore queries + mutations
- [ ] Add emulator tests for role-restricted management operations
