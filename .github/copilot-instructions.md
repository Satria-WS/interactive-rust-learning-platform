# Copilot instructions

## Build and validation

- This is a Next.js 16 App Router application (Next `16.5.1`, React `19.3.1`, Tailwind CSS `4`, TypeScript strict mode).
- Install dependencies with `npm install`; the `postinstall` script runs `prisma generate`.
- Copy `.env.example` to `.env` and set `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, and `RUST_RUNNER_URL`.
- Initialize local data with `npx prisma db push`, then `npx tsx prisma/seed.ts`. The SQLite database is `prisma/dev.db` and must stay ignored.
- Run locally with `npm run dev` at `http://localhost:3000`.
- Build and serve production locally with `npm run build`, then `npm run start`.
- Type-check with `npx tsc --noEmit`.
- Run the full lint suite with `npm run lint`.
- Target a file or directory with `npm run lint -- src/features/workspace/actions/ src/features/workspace/components/rust-monaco-editor.tsx`.
- There is no test runner, test script, or test configuration in `package.json`. Do not add or invoke `npm test`; use targeted lint and `npx tsc --noEmit` as the available automated checks.
- After Prisma schema or generated-client changes, run `npx prisma generate`. On Windows, an `EPERM` while renaming the generated engine can require stopping Node/dev processes before regenerating.

## Architecture

KaratRust is a full-stack Next.js monolith with Better Auth, Prisma/SQLite, Zod, Monaco, Radix UI primitives, and the Rust Playground API.

- `src/app/` contains thin route-group layouts and pages plus API handlers. `(public)` serves public pages, `(auth)` owns sign-in/register routes, and `(dashboard)` owns learning, workspace, and admin routes.
- `src/features/` owns domain behavior:
  - `auth`: authentication forms, Zod schemas, and login/register/logout actions.
  - `curriculum` and `progress`: feature reads and learner-facing progress calculations.
  - `workspace`: lesson execution UI, Monaco editor, terminal, drafts, submissions, XP, and progress.
  - `admin-studio`: course/module/lesson administration.
- Route pages should call feature query modules; they should not query Prisma directly.
- `src/lib/db.ts` exports one development-safe Prisma singleton. `prisma/schema.prisma` contains Better Auth tables, curriculum models, learner progress, and submission logs.
- `src/lib/auth.ts` configures Better Auth with the SQLite Prisma adapter and exposes `auth`; `src/app/api/auth/[...all]/route.ts` delegates HTTP authentication handling to it.
- `src/proxy.ts` protects `/learn`, `/workspace`, and `/admin`; it redirects anonymous users to `/login` and non-admin users from admin routes to `/learn`.
- `src/lib/rust-runner.ts` is the only supported boundary for Rust execution. It sends code to `RUST_RUNNER_URL`, uses a 12-second abort timeout, and normalizes `stdout`/`stderr`.
- Keep Rust execution server-authoritative. Do not run `rustc`, `cargo`, or `child_process` on the Next.js host.
- Student query selections must omit `solutionCode` and `testHarnessCode`. A submission action is allowed to fetch the harness server-side and combine it with submitted code immediately before Playground execution.
- The workspace has two execution paths: `runRustCode` executes submitted code without tests, while `submitLessonSolution` appends the hidden harness and executes with tests enabled. Submissions then write `SubmissionLog`, upsert `UserLessonProgress`, and conditionally award XP/streak updates.
- Curriculum hierarchy is `Course -> Module -> Lesson`; learner state is separated into `UserLessonProgress` and `SubmissionLog`, both scoped to a user and lesson.
- `project_implementation_plan_karatrust.md` is the implementation roadmap. When completing and verifying a Track A checkbox, update it immediately in that file.

## Repository conventions

- Place database reads under `src/features/<feature>/queries/` and mutations under `src/features/<feature>/actions/`.
- Server Actions start with `"use server"`, validate `FormData` through a Zod schema in `features/<feature>/schemas/`, obtain the Better Auth session, and enforce authorization before database or external-service work.
- Server Action form handlers return `Promise<ActionResponse<T>>` using `src/types/action-response.ts`. Return field errors from `parsed.error.flatten().fieldErrors` for validation failures.
- Scope curriculum progress and submission queries by `session.user.id`. Use `userId_lessonId` for progress upserts against `UserLessonProgress`; it is a Prisma compound unique key.
- Every mutation that changes content shown elsewhere should call `revalidatePath()` where appropriate (for example, admin curriculum writes revalidate `/learn`).
- Dashboard routes that depend on the authenticated session use `headers()` and `auth.api.getSession()`; pages use `notFound()` or redirects consistently for missing access.
- Admin actions and workspace mutations must verify `session.user.role === "ADMIN"` or the lesson/user ownership rules explicitly. Do not rely only on proxy route protection.
- Use `db.$transaction()` when a submission must update progress, submission logs, XP, and streak together; preserve the `{ userId, lessonId }` compound key shape in Prisma upserts and lookups.
- Time-sensitive and externally executed work should not be rendered as client-owned logic: runner calls stay in `src/lib/rust-runner.ts`, and streak calculations stay in `src/lib/streak.ts`.
- Import boundaries: `src/app/` may import features, components, `lib`, and types; features may import shared components, `lib`, and types, but not route modules or sibling features.
- Use `@/*` imports for `src/` modules.
- Use kebab-case file and directory names, PascalCase components/types, and camelCase functions/variables.
- Reuse `src/components/ui/` and `src/components/shared/` primitives before creating route-specific controls.
- Use Tailwind/theme classes and the CSS variables in `src/app/globals.css`. Do not introduce ad hoc feature-component hex colors.
- Geist Sans is the text font and Geist Mono is the code font. Keep support copy low-emphasis and use status text/icons rather than color alone.
- `next.config.ts` enables `cacheComponents`, `partialPrefetching`, and experimental agent feedback.
- Before changing Next.js caching, proxy behavior, route params, layouts, or Server Action conventions, consult the installed guides under `node_modules/next/dist/docs/` and follow the installed Next `16.5.1` API rather than older examples.
- Do not add a `src/middleware.ts`; this project uses `src/proxy.ts`, and Next 16 rejects the conflicting pair.
