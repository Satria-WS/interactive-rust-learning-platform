# Copilot instructions

## Build and validation

- Install dependencies: `npm install` (the postinstall script runs `prisma generate`).
- Start local development: `npm run dev`, then open `http://localhost:3000`.
- Build the production bundle: `npm run build`.
- Start the built app: `npm start`.
- Lint the whole project: `npm run lint`.
- Lint one file or directory: `npm run lint -- src/features/auth/actions/login.ts`
- Type-check without emitting: `npx tsc --noEmit`.
- Required environment variables are documented in `.env.example`: `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, and `RUST_RUNNER_URL`.

Prisma and the local SQLite database:

- Sync the schema to SQLite: `npx prisma db push`.
- Seed the initial curriculum: `npx tsx prisma/seed.ts`.
- Re-run both after changing `prisma/schema.prisma` or when resetting local seed data.
- `prisma/dev.db` is local data and must remain ignored.

There is currently no test runner, test script, or test configuration in `package.json`. Do not invent a test command; use the targeted ESLint command, `npx tsc --noEmit`, and `npm run build` for verification until a test framework is added.

## Architecture

KaratRust is a Next.js 16 App Router monolith using TypeScript, React 19, Tailwind CSS 4, Prisma, SQLite, Better Auth, and Zod. Route logic is thin; domain behavior belongs under `src/features/`.

- `src/app/` contains route groups, layouts, and API handlers only.
  - `(public)/` contains landing and syllabus routes.
  - `(auth)/` contains login and registration routes.
  - `(dashboard)/` contains authenticated learning and admin routes.
- `src/features/auth/` owns login, registration, logout, their Zod schemas, and form components.
- `src/features/curriculum/`, `workspace/`, `progress/`, and `admin-studio/` are the planned feature boundaries for curriculum reads, code execution/submissions, learner progress, and admin CMS work.
- `src/lib/db.ts` exports the shared, development-safe Prisma singleton.
- `src/lib/auth.ts` configures Better Auth with the Prisma SQLite adapter and server-side additional user fields.
- `src/app/api/auth/[...all]/route.ts` delegates all auth HTTP methods to Better Auth.
- `src/proxy.ts` protects `/learn`, `/workspace`, and `/admin` routes and enforces the `ADMIN` role for `/admin/*`.
- `prisma/schema.prisma` contains users, Better Auth session/account records, courses, modules, lessons, progress, and submission logs.

The `src/features/workspace/` flow is server-authoritative: validate code and session state, call the Rust Playground HTTP runner, and persist submissions/progress. Student queries must not return `solutionCode` or `testHarnessCode`.

## Repository conventions

- Use kebab-case for files and directories, `PascalCase` for React components and TypeScript types, and camelCase for functions and variables.
- Keep `src/app/**/page.tsx` free of direct database queries. Add `features/<feature>/queries/` modules for reads and `features/<feature>/actions/` modules for writes.
- Server Actions must use the `"use server"` directive and return `ActionResponse<T>` from `src/types/action-response.ts`.
- Validate Server Action input server-side with Zod.
- Verify authentication and authorization inside protected queries and actions; scope user data to `session.user.id` and admin operations to `role === "ADMIN"`.
- Import flow: `src/app/` may import features, shared components, infrastructure, and global types. Features may import shared components, infrastructure, and global types, but never route modules or sibling features.
- Use the `@/*` alias from `tsconfig.json` for imports under `src/` rather than relative cross-directory paths.
- Keep the Prisma schema portable: currently use SQLite, avoid SQLite/PostgreSQL-specific column annotations, and preserve enum/model relationships.
- Never execute `rustc`, `cargo`, or `child_process` on the Next.js host. Future workspace execution belongs in `src/lib/rust-runner.ts`, posting to `RUST_RUNNER_URL` with a 12-second `AbortController` timeout.
- In submission actions, concatenate user code and `testHarnessCode` only on the server; never serialize hidden tests or solutions to client components.
- Route session reads in server layouts/pages through Better Auth (`auth.api.getSession({ headers: await headers() })`). The dashboard and admin pages currently opt out of instant navigation with `export const instant = false`.
- This project enables `cacheComponents: true` and `partialPrefetching: true`. Use Next 16 Cache Components patterns and its checked-in `node_modules/next/dist/docs/` documentation when changing caching or navigation behavior.
- The implementation plan in `project_implementation_plan_karatrust.md` is an execution blueprint. The Track A checkboxes distinguish completed work from planned work, and the plan explicitly requires updating a checkbox after completing and verifying that step.
