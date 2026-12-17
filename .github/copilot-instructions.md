# Copilot instructions

## Project and commands

- KaratRust: Next.js `16.5.1` App Router, React `19.3`, strict TypeScript, MUI v9 + Emotion, Prisma `6`/SQLite (PostgreSQL in production), Better Auth, Zod v4, Monaco, Vitest 3, Playwright.
- Install: `npm install` (Node.js 20+; `postinstall` runs `prisma generate`).
- Setup: copy `.env.example` to `.env` (set `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `RUST_RUNNER_URL`, `RUST_RUNNER_WS_URL`), then `npm run db:deploy`, `npm run db:seed`, `npm run db:seed:badges`, then `npm run dev`.
- Schema changes: `npm run db:migrate` creates a migration; `npm run db:deploy` applies. Migrations are the source of truth — do not use `prisma db push`. After schema changes run `npx prisma generate`; on Windows, if the engine rename gets EPERM, stop Node/dev processes and retry.
- Development: `npm run dev` at `http://localhost:3000`. Production: `npm run build`, then `npm run start`.
- Quality: `npm run check` (typecheck → lint → unit tests, in that order). Individually: `npm run typecheck`, `npm run lint`, `npm run test:run` (`npm test` for watch).
- Run one test file: `npx vitest run src/lib/streak.test.ts`; one test by name: `npx vitest run -t "<name>"`. E2E: `npm run test:e2e` (Playwright chromium only; auto-starts or reuses the dev server).
- Vitest 3 is intentionally pinned; do not upgrade to 5 without updating `@types/node` (currently ^20; Vitest 5 requires ≥ 22).

## Architecture

- `src/app/` is thin App Router routing in route groups: `(site)/(dashboard)` (learner + admin), `(site)/(public)` (landing, cheatsheet, syllabus, glossary), `(auth)`, `(workspace)`. API routes live under `src/app/api/`. `src/app/` never imports Prisma or `@/lib/db` — pages call feature queries.
- Feature code belongs in `src/features/<feature>/` (`auth`, `curriculum`, `workspace`, `progress`, `learning-path`, `profile`, `admin-studio`): reads in `queries/`, writes in `actions/` (`"use server"`), plus `components/`, `schemas/`, `types/` as needed. Features never import `src/app/` or sibling features; shared components in `src/components/` never import feature or route code. These boundaries are enforced by `src/lib/architecture.test.ts`.
- `src/lib/db.ts` owns the Prisma singleton; `prisma/schema.prisma` is the source of truth for Better Auth, curriculum, progress, submissions, quizzes, achievements, and learning paths.
- Curriculum is `Course -> Module -> Lesson`; learning paths are `LearningPath -> PathCourse -> Course`. Lesson types are `CODING`, `ARTICLE`, `QUIZ`; the `workspace/[lessonSlug]` page branches on `lessonType`.
- Learner state is keyed with the `{ userId, lessonId }` compound unique key on `UserLessonProgress`. The three completion actions (`submit-lesson-solution`, `complete-article-lesson`, `submit-quiz-attempt`) run in `db.$transaction()` and route side effects through `recordLessonCompletion()` / `recordLessonAttempt()` in `src/lib/lesson-completion.ts` (never call `awardAchievements` directly from an action).
- Gamification helpers live in `src/lib/gamification.ts` and `src/lib/streak.ts`. `User.totalXp` is authoritative; levels are derived rather than stored. Badge awards must remain idempotent; a new badge needs a slug in `prisma/seed-badges.ts` and a rule in `awardAchievements`.
- Better Auth is configured in `src/lib/auth.ts`; HTTP auth is delegated from `src/app/api/auth/[...all]/route.ts`. `src/proxy.ts` protects `/learn`, `/courses`, `/paths`, `/profile`, `/settings`, `/workspace`, and `/admin`, and redirects non-admins away from admin routes. Never add `src/middleware.ts` — Next 16 rejects the pair. Session-dependent routes/layouts declare `export const instant = false;` (Cache Components).
- `src/lib/rust-runner.ts` is the only Rust execution boundary: Playground HTTP (12s timeout), or the Playground WebSocket API when stdin is set. Never run `rustc`, `cargo`, or `child_process` on the host. `submitLessonSolution` appends the hidden `testHarnessCode` and reports `didAllTestsPass`.
- Student-facing lesson queries must not select `solutionCode`, `testHarnessCode`, or quiz `correctJson`; correct answers stay server-side and are scored in `submitQuizAttempt`.
- `project_implementation_plan_karatrust.md` and `add_feature.md` are the roadmap docs; update their checkboxes after completing and verifying work.

## Repository conventions

- Server Actions start with `"use server"`, validate raw `FormData` with a Zod v4 schema in `src/features/<feature>/schemas/`, obtain the session with `requireCurrentSession()` from `src/lib/get-current-session.ts`, then enforce authorization before DB/external work. Never call `auth.api.getSession` outside `src/lib/get-current-session.ts` and `src/proxy.ts` — enforced by `architecture.test.ts`.
- Server Action form handlers return `Promise<ActionResponse<T>>` from `src/types/action-response.ts`; validation failures use `parsed.error.flatten().fieldErrors`.
- Re-check authorization inside actions: admin mutations require `session.user.role === "ADMIN"`; learner mutations are scoped to `session.user.id`. Proxy protection is not an authorization boundary.
- Use `revalidateLearnerSurfaces()` / `revalidateAdminSurfaces()` from `src/lib/revalidate.ts` when mutations affect other views; cache invalidation uses `updateTag` and must stay inside Server Actions.
- Never cache `getLessonBySlug` (it carries autosaved drafts), admin reads, or quiz reads with `includeUnpublished`. Cached reads use `use cache` with explicit `cacheLife` + `cacheTag`s from `src/lib/cache-tags.ts`.
- Use `@/*` for `src/` imports. MUI via subpath imports (`@mui/material/Button`); style with MUI `sx` and the semantic tokens in `src/lib/mui-theme.ts` / `src/app/globals.css`. Tailwind, Radix, Sonner, CVA, and clsx are removed — do not reintroduce them.
- Use kebab-case files/directories, PascalCase components/types, and camelCase functions. Reuse `src/components/ui/` primitives; render markdown lesson content with `src/components/markdown-content.tsx`, never raw text.
- Unit tests have no DOM environment: render client components with `renderToStaticMarkup` and stub `next/navigation` hooks via `vi.mock`; verify interactive behavior in the browser/E2E.
- `prisma/dev.db`, `.env*` except `.env.example`, `.next/`, and `tsconfig.tsbuildinfo` are generated — do not commit or hand-edit them. `prisma/migrations/` IS committed.