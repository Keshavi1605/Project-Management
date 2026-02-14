# Feature Loop Workflow

Apply this loop for every feature module:

1. Update/create `docs/feature/<feature>.md`
2. List route impact and data model changes
3. Define Firestore index and security rule changes
4. Implement schema validation (Zod)
5. Implement server action/API handler
6. Implement UI routes/components
7. Add unit/integration tests
8. Validate with emulator + happy-path checklist
