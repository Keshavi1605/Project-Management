# Setup Steps

1. Install Node.js 20+.
2. Install dependencies: `npm install`.
3. Start app: `npm run dev`.
4. Demo sign-in credentials:
   - `admin@projman.local` / `Admin123!`
   - `manager@projman.local` / `Manager123!`
   - `expert@projman.local` / `Expert123!`
   - `customer@projman.local` / `Customer123!`
   - Override via `DEMO_AUTH_USERS_JSON` in `.env.local` if needed.
5. Initialize shadcn components when online:
   - `npx shadcn@latest init`
   - `npx shadcn@latest add button card dialog table form toast`
6. Configure Firebase project:
   - Enable Auth (Email/Password)
   - Enable Firestore
   - Enable Storage
   - Optional: Functions for invoices/reminders
7. Start Firebase emulators (after adding `firebase-tools`):
   - `firebase emulators:start`
8. Seed Auth emulator users + claims:
   - `FIREBASE_AUTH_EMULATOR_HOST=127.0.0.1:9099 npm run seed:auth:emulator`
9. Run tests: `npm run test`.
10. Generate docs: `npm run docs:typedoc`.
