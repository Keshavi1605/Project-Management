# Route Map

Single app loop: one Next.js App Router project where UI + server handlers live together, and background jobs can run through Firebase Functions.

## App routes

```text
app/
  (auth)/
    login/
    reset-password/
  (app)/
    layout.tsx
    dashboard/
    delivery/
    projects/
      [projectId]/
        overview/
        tasks/
        modules/
        timelogs/
        chat/
        files/
        billing/
        amc/
    admin/
      users/
        internal/
        customers/
      departments/
      roles/
      sla-rules/
      audit/
  api/
    admin/
      users/
        [uid]/
          role/
```

## Access model summary

- `(auth)` routes: anonymous users.
- `(app)` routes: authenticated users.
- Primary navigation order:
  - `dashboard`
  - `admin/users/*` (user management)
  - `projects`
  - `delivery`
- `admin/*`: `admin` and `manager` only.
- Project subtree: scoped by project relation (`manager`, assigned `expert`, bound `customer`, `admin`).
