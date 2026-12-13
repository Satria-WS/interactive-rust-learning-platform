# Copilot instructions

## Project and commands

- Next.js `16.5.1` App Router, React `19.3.1`, Tailwind CSS `4`, strict TypeScript, Prisma `6`/SQLite, Better Auth, Zod, Monaco, and Radix UI.
- Install: `npm install` (the postinstall runs `npx prisma generate`).
- Setup: copy `.env.example` to `.env`, set at least `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, and `RUST_RUNNER_URL`, then run `npx prisma db push` and `npx tsx prisma/seed.ts`.
- Optional seed: `npx tsx prisma/seed-badges.ts`.
- Development: `npm run dev` at `http://localhost:3000`.
- Production: `npm run build`, then `npm run start`.
- Typecheck: `npx tsc --noEmit`.
- Lint all: `npm run lint`.
- Targeted lint: `npm run lint -- src/features/workspace src/lib/rust-runner.ts`.
- Tests: `npm run test:run` for Vitest one-off mode; `npm test` starts watch mode.
- Run one test file: `npx vitest run src/lib/streak.test.ts`.
- Run one test by name: `npx vitest run -t "increments when the last activity was yesterday"`.
- Vitest 3 is intentionally pinned; do not upgrade it to 5 without updating the Node types.
- After Prisma schema changes, run `npx prisma generate`. On Windows, stop Node/dev processes if an engine rename gets `EPERM`.

## Architecture

- `src/app/` is thin App Router routing. Public, auth, dashboard, and workspace layouts/pages live in route groups and API routes under `src/app/api/`.
- Feature code belongs in `src/features/<feature>/`:
  - `curriculum`: published course/module/lesson reads, lesson navigation, catalog, quiz-by-slug, and learning-path queries.
  - `workspace`: code execution, submissions, drafts, hints, article completion, quiz attempts, runner options.
  - `progress`: learner XP, streak, level, badges, and submission history.
  - `gamification`: achievement/level display components.
  - `admin-studio`: curriculum, quiz, and learning-path authoring actions.
  - `profile` and `auth`: account/auth flows.
- `src/lib/db.ts` owns the development-safe Prisma singleton. `prisma/schema.prisma` is the source of truth for Better Auth, curriculum, lesson progress, submissions, quizzes, achievements, and learning paths.
- Curriculum is `Course -> Module -> Lesson`. Lesson types are `CODING`, `ARTICLE`, and `QUIZ`; workspace rendering branches by `lessonType`.
- Learner state is keyed with the `{ userId, lessonId }` compound key on `UserLessonProgress`. Completion, submissions, XP, streak, and daily activity updates are transactional in submission actions.
- Gamification helpers live in `src/lib/gamification.ts` and `src/lib/streak.ts`. `User.totalXp` is authoritative; levels are derived rather than stored. Badge awards must remain idempotent.
- Better Auth is configured in `src/lib/auth.ts`; HTTP auth is delegated from `src/app/api/auth/[...all]/route.ts`. `src/proxy.ts` protects learners (`/learn`, `/courses`, `/paths`, `/profile`, `/settings`) and `/workspace` plus `/admin`, and redirects non-admin users away from admin routes.
- `src/lib/rust-runner.ts` is the only Rust execution boundary. It uses `RUST_RUNNER_URL`/`RUST_RUNNER_WS_URL` and a 12-second timeout. Never run `rustc`, `cargo`, or `child_process` on the Next.js host.
- `runRustCode` executes code without tests. `submitLessonSolution` appends the server-side hidden `testHarnessCode` and executes with tests enabled. Article and quiz completion use separate completion actions.
- Student-facing lesson queries must not select `solutionCode`, `testHarnessCode`, or quiz `correctJson`. Correct quiz answers stay server-side and are scored in `submitQuizAttempt`.
- `project_implementation_plan_karatrust.md` is the implementation roadmap. Update relevant Track A checkboxes after completing and verifying the work.

## Repository conventions

- Database reads go in `src/features/<feature>/queries/`; mutations go in `src/features/<feature>/actions/`. Route pages should call feature queries, not Prisma directly.
- Server Actions start with `"use server"`, validate `FormData` with Zod schemas in `src/features/<feature>/schemas/`, and obtain the session with `auth.api.getSession({ headers: await headers() })`.
- Server Action form handlers return `Promise<ActionResponse<T>>` from `src/types/action-response.ts`. Validation failures use `parsed.error.flatten().fieldErrors`.
- Re-check authorization inside actions and mutations. Proxy protection is not sufficient: admin actions require `session.user.role === "ADMIN"` and learner mutations require ownership/user scoping.
- Scope all curriculum progress and submission reads/writes by `session.user.id`. Preserve the Prisma `userId_lessonId` compound key for upserts.
- Use `db.$transaction()` for submissions and completions that change progress, submission logs, XP, streak, daily activity, or achievement state.
- Use `revalidatePath()` and `revalidateLearnerSurfaces()` when mutations affect learner surfaces or lesson/workspace views.
- Session-dependent routes follow the existing Cache Components pattern; consult the installed Next `16.5.1` docs under `node_modules/next/dist/docs/` before changing caching, proxy behavior, route params, layouts, or Server Action conventions.
- Never add `src/middleware.ts`; this project uses `src/proxy.ts`, and Next 16 rejects a middleware/proxy pair.
- Use `@/*` for `src/` imports. Keep feature code behind feature boundaries rather than importing sibling features or route modules.
- Use kebab-case files/directories, PascalCase components/types, and camelCase functions/variables.
- Reuse `src/components/ui/`; lesson content and article/quiz content use `src/components/markdown-content.tsx` instead of raw markdown rendering.
- Use semantic Tailwind theme classes and CSS variables from `src/app/globals.css`. Do not introduce ad hoc feature hex colors.
- Keep externally executed work and streak calculations server-side in `src/lib/rust-runner.ts` and `src/lib/streak.ts`.
- `prisma/dev.db`, `.env*` except `.env.example`, migrations, build output, and TypeScript build metadata are ignored or generated; do not hand-edit or commit them.
