# KaratRust — interactive Rust learning platform

Single-repo Next.js 16.5.1 (App Router) full-stack app: structured lessons, in-browser Monaco Rust editor, XP/streak/level/achievement gamification, learning paths, and an admin curriculum studio. Auth is Better Auth over Prisma (SQLite for automated tests/CI; Neon PostgreSQL for local app development and production). Student code runs remotely through the Rust Playground API — `src/lib/rust-runner.ts` is the only execution boundary.

## Commands

- `npm run check` — typecheck → lint → unit tests, in that order. Run before declaring work done.
- Single test file: `npx vitest run src/lib/streak.test.ts`; single test: `npx vitest run -t "<name>"`. Full unit suite: `npm run test:run` (watch: `npm test`).
- E2E: `npm run test:e2e` — Playwright, chromium only; auto-starts or reuses `npm run dev` at `http://127.0.0.1:3000`. If the browser is missing: `npx playwright install chromium`.
- Setup: `npm install` (Node.js 20+; CI pins 20), copy `.env.example` to `.env` and fill in `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `RUST_RUNNER_URL`, `RUST_RUNNER_WS_URL`, then `npm run db:deploy`, `npm run db:seed`, `npm run db:seed:badges`.
- Local app development on a Neon development branch: `npm run dev:neon` (regenerates the PostgreSQL client; run it again after `npm install`). Keep `BETTER_AUTH_URL` local in `.env.local`. Never point local development at the production branch. Use a dedicated dev branch.
- The Prisma client is provider-specific. `npm install`/`postinstall` regenerates SQLite; run `npm run check:sqlite` (stop the dev server first) to run typecheck/lint/unit tests against SQLite and restore the PostgreSQL client afterward. E2E remains SQLite-targeted.
- Schema changes: `npm run db:migrate` creates a migration; `npm run db:deploy` applies. Migrations are the source of truth — never `prisma db push`.
- Two schemas, two separate migration histories — never mix them: automated tests/CI use `prisma/schema.prisma` + `prisma/migrations/` (SQLite); local app development may use a Neon development branch and production uses `prisma/postgres/schema.prisma` + `prisma/postgres/migrations/` (Neon PostgreSQL). Production schema changes go through `npm run db:migrate:postgres` (create) / `db:deploy:postgres` (apply); local-schema changes go through `npm run db:migrate`. Never run SQLite `db:deploy`/`db:seed` against Neon.
- Seed verification (`npx tsx prisma/verify-rust-fundamentals.ts`, `verify-practice-exercises.ts`, `verify-practice-catalog-seed.ts`) runs every solution through the live Playground — takes several minutes; an occasional `This operation was aborted` is the 12s network timeout, not a failure — rerun to confirm.
- Existing databases created before the practice catalog was split into eight modules: run `npm run db:normalize:practice` once after `db:seed`. It moves only the 100 seed-owned practice lessons and updates the eight seed-owned module records; it is idempotent and preserves learner progress.
- CI (`.github/workflows/ci.yml`, Node 20, `file:./ci.db`): quality job (typecheck, lint, unit tests, migrate deploy, both seeds, production build) → e2e job → deploy-production job (pushes to `main` only). Jobs run on separate runners, so the e2e job must seed its own `ci.db` (migrate deploy + both seeds) before `npm run test:e2e` — workspace E2E tests need seeded lessons.
- Production deploy is CI-owned: the deploy job applies `prisma/postgres/schema.prisma` migrations against `PRODUCTION_DATABASE_URL`, runs the additive `db:seed:postgres`, then `vercel pull` + `vercel deploy --prod` (remote build so Secret env vars decrypt). Requires GitHub secrets `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`, `PRODUCTION_DATABASE_URL`. `vercel.json` sets the build command to `npm run build:vercel` and disables Vercel git auto-deploy on `main` to prevent duplicate deployments — keep it disabled.

## Version guardrails

- Zod v4 (`^4.6.7`) — v4 APIs only, no v3 deprecated methods.
- MUI v9 + Emotion via subpath imports (`@mui/material/Button`); root `@mui/material` imports are forbidden by `architecture.test.ts`. Theme/tokens: `src/lib/mui-theme.ts` + `src/app/globals.css`; Geist Sans/Mono; no arbitrary hex in feature components.
- Tailwind/Radix/Sonner/CVA/clsx are intentionally removed — reintroducing any of them fails `architecture.test.ts`. Style with MUI `sx`/theme tokens; animations transform/opacity-only.
- Vitest stays on 3.x — Vitest 5 requires `@types/node` ≥ 22 but this repo uses ^20 (npm peer conflict).

## Next.js 16.5 quirks

- Route protection lives in `src/proxy.ts`. Never add `src/middleware.ts` — Next 16 rejects the pair.
- Session-dependent routes/layouts/pages declare `export const instant = false;` (Cache Components). Follow this pattern when adding them.

## Architecture boundaries (enforced by `src/lib/architecture.test.ts`)

- Route groups: `(site)/(dashboard)` (learner + admin), `(site)/(public)` (landing, cheatsheet, syllabus, glossary), `(auth)`, `(workspace)`; API routes under `src/app/api/`.
- `src/app/` may import `features/`, `components/`, `lib/`, `types/` — never `@prisma/client` or `@/lib/db` (pages go through feature queries).
- Features (`src/features/<name>/` for `auth`, `curriculum`, `workspace`, `progress`, `learning-path`, `profile`, `admin-studio`) own their `queries/` (reads), `actions/` (writes, `"use server"`), `components/`, `schemas/`. Features never import `src/app/` or sibling features.
- Shared components (`src/components/`) never import `features/` or `app/`.
- `auth.api.getSession` appears only in `src/lib/get-current-session.ts` and `src/proxy.ts`. Everything else uses `getCurrentSession()` / `requireCurrentSession()` from `src/lib/get-current-session.ts`.
- The three completion actions (`submit-lesson-solution`, `complete-article-lesson`, `submit-quiz-attempt`) must wrap side effects in `db.$transaction()` and route through `recordLessonCompletion()` / `recordLessonAttempt()` in `src/lib/lesson-completion.ts` — never call `awardAchievements` directly from an action. Failed attempts use `recordLessonAttempt()` so a completed lesson is never downgraded.
- After cross-cutting changes, run `npx vitest run src/lib/architecture.test.ts`.

## Conventions

- Server actions: validate raw `FormData` with a Zod schema in `features/<name>/schemas/` → `requireCurrentSession()` → authorization check → DB work. Return `ActionResponse<T>` (`src/types/action-response.ts`); validation failures return `parsed.error.flatten().fieldErrors`.
- Admin actions/queries check `session.user.role === "ADMIN"` explicitly inside the action — `src/proxy.ts` is not an authorization boundary. Learner reads/writes are scoped to `session.user.id`.
- Curriculum is `Course -> Module -> Lesson`; learning paths are `LearningPath -> PathCourse -> Course`. Progress upserts use the `userId_lessonId` compound unique key.
- Writes affecting other views call `revalidateLearnerSurfaces()` / `revalidateAdminSurfaces()` (`src/lib/revalidate.ts`). Cache invalidation is `updateTag`-based (`invalidateCurriculumCaches()` / `invalidateUserCaches()`, tags in `src/lib/cache-tags.ts`) and Server Actions only.
- Cached reads use `use cache` with explicit `cacheLife` + `cacheTag`s. Never cache `getLessonBySlug` (carries autosaved drafts), admin reads, or quiz reads with `includeUnpublished`.
- `User.totalXp` is authoritative — levels are derived from XP, never stored. `User.longestStreak` is authoritative, maintained transactionally by `recordLessonCompletion`. Badge awards stay idempotent (unique `[userId, achievementId]`); a new badge needs both a slug in `prisma/seed-badges.ts` and a rule in `awardAchievements` (`src/lib/gamification.ts`).
- Rust execution is server-authoritative: HTTP POST to `RUST_RUNNER_URL` (12s `AbortController`), or the `RUST_RUNNER_WS_URL` WebSocket API when stdin is set (HTTP can't deliver stdin). Never run `rustc`, `cargo`, or `child_process` on the host. Runner options (edition, channel, mode, stdin, up to 10 crates) apply to both run and submit.
- `submitLessonSolution` appends `lesson.testHarnessCode` when present and reports `didAllTestsPass`; output-checked lessons compare stdout via `src/lib/program-output.ts`. Student-facing queries must omit `solutionCode`, `testHarnessCode`, quiz `correctJson`, and quiz `explanation` from the initial payload; quiz answers are scored server-side against `Lesson.quizPassingScore` and explanations are returned only in the submission result.
- Lesson content is markdown — render with `MarkdownContent` (`src/components/markdown-content.tsx`), never raw text. The `workspace/[lessonSlug]` page branches on `lessonType`: `CODING` → `WorkspaceShell`, `ARTICLE` → `ArticleLesson`, `QUIZ` → `QuizLesson`.
- Render isolation: the site header is a server shell — `usePathname()`/menu state live only in the client islands under `src/components/layout/`. Workspace mobile tab state stays local to `MobileWorkspaceTabs`; `RustMonacoEditor`/`TerminalOutputPane` stay behind `next/dynamic` in `mobile-workspace-tabs.tsx`.
- Use the `@/*` alias for `src/`. Naming: kebab-case files/directories, PascalCase components/types, camelCase functions. Reuse `src/components/ui/*` primitives instead of duplicating controls.
- Loading placeholders are MUI `Skeleton` with `animation="pulse"` only — no custom shimmer/spinner blocks for content loading. A generic fallback lives in `src/app/loading.tsx`; the existing route-level `loading.tsx` files (dashboard routes plus `(workspace)/workspace/[lessonSlug]`) reuse the pulse pattern — avoid adding new per-route `loading.tsx` files. Button/inline spinners (`SpinnerIcon`, admin `Loader2`, `ConfirmDialog` pending state) stay.
- Button-styled links use `ButtonLink` from `src/components/ui/button.tsx` (static `href`, renders an anchor via MUI Button with `component={MuiLink}`) — never `<Button asChild><Link>…`. `Button` has no `asChild` prop; the `asChild` on `DialogTrigger`/`DialogClose` (`src/components/ui/dialog.tsx`) is a separate mechanism and unrelated. `Button`/`ButtonLink` share `resolveMuiButtonProps` so variant/size styling cannot drift; `ButtonLink` is covered by `src/components/ui/button-link.test.tsx`.

## Testing quirks

- No jsdom/testing-library: test client components with `renderToStaticMarkup`, stubbing `next/navigation` hooks via `vi.mock`. Interactive behavior (menus, navigation) is verified in the browser/E2E, not unit tests.
- Disclosure/collapsible components (e.g. `CourseAccordion`) use native `<details>`/`<summary>` — assert collapsed state via the absence of the `open` attribute, never `aria-expanded`; anchor ordering assertions to `</summary>`, not `</button>`.
- `prisma/challenge-specs.test.ts`, `prisma/practice-exercises.test.ts`, `prisma/concept-lessons.test.ts`, and `prisma/learning-paths.test.ts` pin seed invariants (76 challenges / 100 exercises / 10 articles / 5 quizzes / 1 path, unique slugs, order, format) — seed content changes must keep them green.
- `e2e/account.spec.ts` asserts account state through `e2e/db.ts` and removes its test users after each test. Run it with the same `DATABASE_URL` as the dev server; the local fallback is `prisma/dev.db`. Email-verification and OAuth flows are intentionally outside this core account suite.

## Database & seeding

- `prisma/seed.ts` is additive by default: it creates missing records but never overwrites existing ones (preserves admin-studio edits). `npm run db:seed:sync` / `SEED_SYNC=1` deliberately restores checked-in content (and un-publishes the `rust-ownership-and-borrowing` and `rust-concurrency` lessons + the `rust-developer` path).
- Seeds: `rust-fundamentals` + `rust-beyond-basics` (76 coding challenges from `prisma/challenge-specs/`), `rust-concept-guides` (10 articles + 5 quizzes with 25 questions from `prisma/concept-lessons/`), `rust-practice-exercises` (100 output-graded exercises from `prisma/practice-exercises/`, split across eight modules, `xpReward` 10, empty `testHarnessCode`, stdout compared to `expectedOutput`), and the `rust-developer-core` learning path (`rust-fundamentals` → `rust-concept-guides` → `rust-beyond-basics`).
- Generated, never commit: `prisma/dev.db`, `.env*` (except example), `.next/`, `tsconfig.tsbuildinfo`. Committed: `prisma/migrations/`.
- Windows: `prisma generate` can fail with EPERM renaming `query_engine-windows.dll.node.tmp…` — stop Node/dev processes and retry.
- After the dev server stops, `tsc --noEmit` can error TS6053 on `.next/dev/types/*` — delete `tsconfig.tsbuildinfo` and rerun (safe to delete when tsc reports stale generated types).

## UI/UX change authorization

- Default to logic-only changes. Do not change existing UI/UX, copy, colors, spacing, layout, component styling, animations, transitions, or interaction behavior unless the user explicitly requests it.
- Adding a component or moving a component's position is allowed when needed for the requested task; keep the existing visual style and avoid unrelated presentation changes.
- If the requested behavior cannot be implemented without a broader visual or animation change, ask the user before making that change.

## Rust practice exercise authoring (`prisma/practice-exercises/`)

- All learner-facing content in English. Exact format — headings are load-bearing (`src/features/workspace/lib/parse-lesson-guide.ts` parses them; tests pin them): `[Exercise N] Title`, `Task:`, `Hint:`, then `Starter Code:`.
- Starter must be a runnable Rust program beginning `fn main() { ... }`, identical to the `Starter Code:` block; valid syntax unless the task specifically teaches fixing a compiler error (then comment out a valid line, don't invent an error).
- Task, hint, starter, solution, and expected stdout must describe the same behavior. Expected output includes the final newline. `testHarnessCode` stays empty (output-graded); verify solutions through the Playground.
- Standard library only unless the task calls for another dependency. Adding/removing exercises requires updating `prisma/practice-exercises.test.ts`.
- When authoring `prisma/challenge-specs/` in TypeScript template literals: `\"` inside backticks collapses to a bare `"` (can emit invalid Rust) and an unescaped backtick breaks the literal — check emitted strings, don't assume.

## Docs & plans

- `project_implementation_plan_karatrust.md` and `add_feature.md` are historical roadmap documents. Their checkboxes predate the current curriculum, Neon local workflow, and account tests; treat them as context, not as a status source. `AGENTS.md` and `README.md` are the current operational sources.
- New implementation plans must include a technical section a coding agent can follow (likely files, data flow, ordered bounded steps, tests, validation commands, out-of-scope boundaries) and must not claim a change is implemented merely because it appears in the plan.
- `design/` holds implemented plans; `100_rust_practice_exercises_english_pseudocode_format.txt` is the raw exercise source doc.

## Reference

- Do not list, grep, or scan `node_modules/`, `.next/`, or `dist/`. For Next.js 16 / React 19 / Zod v4 / Better-Auth / Prisma 6 API questions, consult the docs MCP (e.g., Context7) or web docs first; read a single specific `.d.ts` inside `node_modules/<package>/` only as a last resort for a type mismatch.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
