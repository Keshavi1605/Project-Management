# Feature: Onboarding + Settings

## User stories

- As an admin/manager, I can onboard a new tenant with a checklist.
- As an admin/manager, I can configure workspace profile, alerts, and security defaults.

## Routes

- `/onboarding`
- `/settings`

## Firestore docs + indexes

- Proposed collections:
  - `tenantSettings/{tenantId}`
  - `onboardingState/{tenantId}`
- Proposed index:
  - `onboardingState(completed,updatedAt)`

## Security rules impact

- Read/write restricted to `admin` and `manager`.
- Customer and expert roles are read-blocked from tenant-level settings.

## Implementation checklist

- [x] Onboarding checklist UI scaffold
- [x] Settings UI scaffold
- [ ] Persist settings and checklist state to Firestore
- [ ] Add emulator security rule tests for settings writes
