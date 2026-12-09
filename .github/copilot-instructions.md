# Copilot instructions

## Build and validation

- Install dependencies: `npm install` (`postinstall` runs `prisma generate`).
- Run locally: `npm run dev` (http://localhost:3000); production build and serve: `npm run build`, then `npm start`.
- Lint: `npm run lint`; target one file or directory with `npm run lint -- src/features/auth/actions/login.ts`.
- Type-check: `npx tsc --noEmit`.
- There is no test runner, test script, or test configuration in `package.json`, so there is no single-test command. Do not invent `npm test`.
- Copy required local environment settings from `.env.example`: `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, and `RUST_RUNNER_URL`.
- Local SQLite setup: `npx prisma db push`, then `npx tsx prisma/seed.ts` to load curriculum data. `prisma/dev.db` is local data and must remain ignored.

## Architecture

KaratRust is a Next.js 16 App Router monolith (React 19, TypeScript, Tailwind CSS 4) with Better Auth, Prisma/SQLite, and Zod. Routes are intentionally thin; feature behavior belongs under `src/features/`.

- `src/app/` contains route groups, layouts, and API handlers: `(public)` for public pages, `(auth)` for sign-in/up, and `(dashboard)` for learning, workspace, and admin pages.
- Features own their domain concerns: `auth` handles authentication forms/actions; `curriculum` and `progress` provide reads; `workspace` handles the coding workflow; `admin-studio` handles curriculum administration.
- Server pages obtain sessions through Better Auth. `src/proxy.ts` gates `/learn`, `/workspace`, and `/admin`, including the `ADMIN` role check; the auth catch-all route delegates HTTP handling to Better Auth.
- `src/lib/db.ts` exports the shared Prisma client. `prisma/schema.prisma` connects users and Better Auth records to courses, modules, lessons, learner progress, and submission logs.
- Workspace execution is server-authoritative: a workspace action validates input and session, calls `src/lib/rust-runner.ts` (the Rust Playground HTTP client), then persists submission/progress results as appropriate. Never execute Rust locally on the Next.js host.
- Student-facing lesson reads must omit `solutionCode` and `testHarnessCode`. Submission actions may fetch hidden harness code and combine it with submitted code only on the server.

## Repository conventions

- Keep database reads in `features/<feature>/queries/` and writes in `features/<feature>/actions/`; pages should call feature modules, not query Prisma directly.
- Server Actions use `"use server"`, validate input with Zod, check authentication/authorization, scope learner data to the session user, and return `ActionResponse<T>` from `src/types/action-response.ts`.
- Import boundaries: `src/app/` can import features and shared infrastructure; features can import shared components, `lib/`, and global types, but not route modules or sibling features. Use the `@/*` alias for imports under `src/`.
- Use kebab-case files/directories, PascalCase React components and types, and camelCase functions/variables. Reuse `src/components/ui/` rather than creating duplicate primitives.
- Keep Prisma schema database-portable: SQLite is the local provider; avoid provider-specific column annotations.
- Keep Rust execution in `src/lib/rust-runner.ts`: POST to `RUST_RUNNER_URL` with the existing 12-second abort timeout. Do not invoke `rustc`, `cargo`, or `child_process` on the host.
- Follow the existing theme tokens and typography in `src/app/globals.css`; avoid hard-coded colors in feature components.
- Next is configured with `cacheComponents` and `partialPrefetching`. For caching or navigation changes, consult the installed Next.js guides under `node_modules/next/dist/docs/` before coding.
- Treat `project_implementation_plan_karatrust.md` as the implementation blueprint. When completing and verifying one of its Track A steps, update that step's checkbox.
