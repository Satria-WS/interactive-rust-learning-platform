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

# KaratRust — interactive Rust learning platform

Single-repo Next.js 16.5.1 App Router full-stack app: structured lessons, an in-browser Monaco Rust editor, an XP/streak/level/achievement gamification system, guided learning paths, and an admin curriculum studio. Auth is Better Auth (email/password) over SQLite via Prisma (PostgreSQL recommended for production); student code is executed remotely through the Rust Playground API (HTTP, plus the Playground WebSocket API when stdin is provided).

## Tech Stack & Version Guardrails

- Framework: Next.js 16.5 (App Router), React 19.3, TypeScript 5, Tailwind CSS v4 (`@tailwindcss/turbopack`).
- Validation: Zod v4 (`^4.6.7`) — use Zod v4 APIs, NOT v3 deprecated methods.
- Auth & DB: Better-Auth (`^1.7.30`) with `@better-auth/prisma-adapter` and Prisma v6 (`^6.19.0`).
- UI & Editor: Radix UI primitives, `sonner` for toasts, `@monaco-editor/react`, `react-resizable-panels` v3.
- Testing: Vitest v3 (unit/integration) & Playwright (E2E).

## Documentation & `node_modules` Rules

- NEVER list, grep, or scan `node_modules/`, `.next/`, or `dist/`.
- When uncertain about APIs for Next.js 16, React 19, Zod v4, Better-Auth, or Prisma v6, query the documentation MCP (e.g., Context7) or web docs first.
- Only read a single specific `.d.ts` file inside `node_modules/<package>/` as a last resort if a TypeScript type mismatch occurs.

Main parts:

- Public landing (`/`) plus reference routes (`/syllabus`, `/cheatsheet` with dynamic `/cheatsheet/[slug]` detail pages, `/glossary`) and auth routes (`/login`, `/register`, `/forgot-password`, `/reset-password`). API routes: `src/app/api/auth/[...all]/route.ts` delegates HTTP auth to Better Auth, and `src/app/api/health/route.ts` reports `{ status: "ok", database: "ok" }` (200) or 503 via `src/lib/health-check.ts`.
- Learner surfaces (`/learn`, `/courses`, `/paths`): course catalog with search/difficulty filters, course detail with challenge difficulty/status filtering via URL searchParams, learning-path progress, level card, badge strip, XP/streak stats, and recent submissions.
- Workspace (`/workspace/[lessonSlug]`) branching by lesson type: coding (Monaco + terminal with Run/Submit, hints drawer, runner options, and a dedicated `WorkspaceHeader` with course breadcrumb, lesson selector, level/streak chip, and Exit/menu), article reader, or quiz runner. Article/quiz lessons use the shared `LessonPageHeader` with prev/next/exit navigation.
- Profile (`/profile`) and settings (`/settings`): account, password, sessions, verification, deletion, level/XP history, and badge grid.
- Admin studio (`/admin/courses`) for authoring courses, modules, lessons (including quiz JSON, hidden solution/test-harness code), and learning paths.

## Commands

- Install: `npm install` (requires Node.js 20+ per the README; CI pins Node 20; the `postinstall` script runs `prisma generate`).
- Setup: copy `.env.example` to `.env` (required: `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `RUST_RUNNER_URL`, `RUST_RUNNER_WS_URL`), then `npm run db:deploy` and seed with `npm run db:seed` plus optional `npm run db:seed:badges`. Prisma migrations (`prisma/migrations/`) are the source of truth; use `npm run db:migrate` to create a migration when the schema changes. After seeding, `npx tsx prisma/verify-rust-fundamentals.ts` checks the 76-lesson structure and runs every solution+harness through the Rust Playground (takes several minutes; transient 12s runner timeouts clear on rerun). `prisma/verify-practice-exercises.ts` and `verify-practice-catalog-seed.ts` do the same for the practice catalog (now 100 exercises; the former runs every solution and takes a few minutes).
- Optional email/OAuth: `RESEND_API_KEY` + `EMAIL_FROM`, `GITHUB_CLIENT_ID/SECRET`, `GOOGLE_CLIENT_ID/SECRET`. Without a Resend key, reset/verification links are printed to the server console. OAuth buttons appear only when the provider env vars are set.
- Dev: `npm run dev` (http://localhost:3000). Build/serve: `npm run build`, then `npm run start`.
- Typecheck: `npm run typecheck` (`tsc --noEmit`). Lint: `npm run lint` (ESLint 10 + `eslint-config-next/core-web-vitals` + `typescript`); target paths with `npm run lint -- <path>`. `npm run check` runs typecheck + lint + unit tests together.
- Unit tests: `npm run test:run` (Vitest, one-off) or `npm test` (watch). Run a single file with `npx vitest run src/lib/streak.test.ts` or a single test with `npx vitest run -t "increments when the last activity was yesterday"`. 41 test files (242 tests) cover `src/lib/*` (streak, gamification, `lesson-completion` against a temporary SQLite database, cargo-test, program-output, rust-errors, rust-runner, rust-cheatsheet, rust-cheatsheet-routes, plus `architecture.test.ts` which parses imports to enforce feature boundaries, keep shared components free of feature/route imports, centralize session reads, forbid `src/app/` from importing Prisma/`@/lib/db`, and require `db.$transaction` plus the shared completion service in the three completion actions), feature Zod schemas (auth, profile, admin-curriculum, workspace), runner options, learning-path progress (`learning-path-progress`, `learning-path-card`), safe-return-path, challenge filtering, `prisma/challenge-specs.test.ts` and `prisma/practice-exercises.test.ts` (seed invariant tests), workspace component/lib tests (`instruction-pane`, `lesson-guide-steps`, `lesson-page-header`, `terminal-output-pane`, `workspace-header`, `mobile-workspace-tabs`, `parse-lesson-guide`, `workspace-navigation`, `ui/tabs`), layout tests (`primary-nav-items`, `primary-desktop-navigation`, `mobile-navigation`, `site-header-actions`), and component tests (`markdown-content`, `glossary-browser`, `rust-cheatsheet-browser`, `rust-cheatsheet-catalog`, `rust-cheatsheet-errors`, `ui/difficulty-badge`, `ui/form-field`). Component tests use `renderToStaticMarkup`; client components that call `usePathname()` are tested by stubbing `next/navigation` with `vi.mock` (no testing-library/jsdom is installed).
- E2E: `npm run test:e2e` (Playwright, chromium only, config in `playwright.config.ts`). It auto-starts `npm run dev` against `http://127.0.0.1:3000` (reusing an existing server). Specs: `e2e/smoke.spec.ts` (landing page, `/api/health`), `e2e/cheatsheet.spec.ts` (cheatsheet catalog search/category filtering and detail pages), and `e2e/glossary.spec.ts` (glossary search, mobile overflow containment, cheatsheet-to-glossary links). Vitest excludes `e2e/**`.
- CI: `.github/workflows/ci.yml` runs on pushes to main and PRs — `quality` job (typecheck, lint, unit tests, `prisma migrate deploy`, both seeds, production build) then `e2e` job (Chromium + all three specs), with env vars set inline against `file:./ci.db`.
- Vitest stays on 3.x; Vitest 5 requires `@types/node` >= 22 but this repo uses ^20 (npm peer conflict).

## Code layout

- `src/app/`: root layout (fonts, sonner `Toaster`, highlight.js CSS), error/loading/not-found boundaries, and `api/auth/[...all]/route.ts` + `api/health/route.ts`. Route groups: `(site)` — a shared server layout that reads the session via `getCurrentSession()` and renders the unified `SiteHeader`, wrapping nested `(site)/(dashboard)` (learn, courses, paths, profile, settings, admin; redirects to `/login` without a session and renders the email-verification banner) and `(site)/(public)` (landing, cheatsheet catalog + `[slug]` detail, syllabus, glossary; renders `PublicFooter`); plus `(auth)` and `(workspace)`. All session-dependent layouts declare `export const instant = false;`.
- `src/features/`: domain behavior. Each feature owns `actions/`, `components/`, `queries/`, `schemas/`, and `types/` as needed:
  - `auth`: login/register/logout, password reset, social sign-in, forms, Zod schemas, `lib/safe-return-path.ts`.
  - `curriculum`: courses-with-progress, single lesson, catalog, public-syllabus, quiz-by-slug, lesson-navigation, and challenge-filtering queries (`filterChallenges` by difficulty + lesson status).
  - `learning-path`: learning-path/path-course cards, path and progress queries, and shared types.
  - `progress`: user stats (XP, streak, level, badges), `get-user-header-stats.ts` (the slim XP/streak read the site header renders), achievement catalog, and recent submissions.
  - `workspace`: run/submit/draft/reset, hint-view recording, article/quiz actions, autosave and viewport hooks, runner options, Monaco editor, instruction/terminal panes, article/quiz/workspace views; `workspace-shell.tsx` fires `canvas-confetti` celebrations when badges are awarded. Also `lib/parse-lesson-guide.ts` (recognizes the `[Exercise N]` / `Task:` / `Hint:` / `Starter Code:` practice-exercise format and falls back to raw markdown) driving the `LessonGuideSteps` Understand/Code/Check strip, `lib/workspace-navigation.ts` (`getCodingBackHref`, course-slug wiring for the coding header), `workspace-header.tsx` (coding-only header), `lesson-page-header.tsx` (article/quiz header), and `mobile-workspace-tabs.tsx` (owns mobile editor/terminal tab state locally and lazy-loads `RustMonacoEditor`/`TerminalOutputPane` via `next/dynamic`, so tab switches never rerender `WorkspaceShell`).
  - `profile`: account/password/session actions and forms.
  - `admin-studio`: course/module/lesson/quiz CRUD actions, editor forms, admin curriculum query, learning-path actions, schemas, and `run-admin-test-harness.ts` — an ADMIN-only harness preview that concatenates the lesson's private solution with `testHarnessCode` server-side (ADMIN role is checked in the action, not just in `src/proxy.ts`).
- `src/components/ui/`: shared Radix UI / Tailwind primitives. Also `src/components/layout/`: the site header is a server shell (`site-header.tsx`) composed of client islands — `site-header-brand.tsx`, `site-header-actions.tsx` (desktop account controls, public CTAs, logout form), `site-mobile-navigation.tsx` (menu `Sheet`), and `primary-desktop-navigation.tsx` — all reading the shared `primary-nav-items.ts` (`PRIMARY_NAV_ITEMS`, `isActiveRoute`, `isPublicSiteRoute`; static, no hooks). Also `public-footer.tsx`, `skip-link.tsx`, `email-verification-banner.tsx`, and their tests. `src/components/gamification/` (`achievement-badge.tsx`), `src/components/glossary-browser.tsx`, `src/components/rust-cheatsheet-catalog.tsx` / `rust-cheatsheet-browser.tsx` / `rust-cheatsheet-errors.tsx` (the `/cheatsheet` catalog, category/error detail views), `src/components/rust-error-explainer.tsx`, and `src/components/markdown-content.tsx` — the shared `react-markdown` renderer (`remark-gfm` + `rehype-highlight`) used by the workspace instruction pane and article lessons. There is no `src/components/shared/` directory.
- `src/lib/`: `db.ts` (Prisma singleton), `auth.ts` (Better Auth config), `get-current-session.ts` (the cached `getCurrentSession()` read plus `requireCurrentSession()`; all non-proxy session reads go through this module), `lesson-completion.ts` (`recordLessonCompletion()` and `recordLessonAttempt()`: the shared, transaction-bound completion and failed-attempt progress service), `cache-tags.ts` (`CURRICULUM_TAG` and `userCacheTag()` shared by cached reads and actions), `email.ts` (Resend/dev email), `health-check.ts` (`checkDatabaseConnection()` via `SELECT 1`), `rust-runner.ts` (Playground boundary: HTTP POST to `RUST_RUNNER_URL` with a 12s `RUNNER_TIMEOUT_MS` `AbortController`, or the `RUST_RUNNER_WS_URL` WebSocket API when stdin is set), `streak.ts` (UTC-day streak math), `gamification.ts` (level curve `floor((xp/100)^(2/3)) + 1`, i.e. `calculateLevel` walks `getXpForLevel(level) = Math.round(100 * (level - 1)^1.5)`; also `getLevelProgress`, `awardAchievements`, `hasCompletedCourse` — one dialect-portable aggregate query per completion, not a full course-tree load — and `recordDailyActivity`), `cargo-test.ts` (Playground test-result parsing, `didAllTestsPass`), `program-output.ts` (CRLF-normalizing stdout comparison for output-checked lessons), `rust-errors.ts` (compiler-error classification for the explainer), `rust-glossary.ts` (glossary data), `rust-cheatsheet.ts` (cheatsheet category/entry data with optional `relatedGlossarySlug` links), `rust-cheatsheet-routes.ts` (cheatsheet catalog cards, detail lookup, and the `common-errors` cheatsheet slug built from `rust-errors.ts` data), `revalidate.ts` (`revalidateLearnerSurfaces()`/`revalidateAdminSurfaces()` plus `updateTag`-based `invalidateCurriculumCaches()`/`invalidateUserCaches()`), `utils.ts`.
- `src/types/`: shared types — `action-response.ts` (`ActionResponse<T>`), `auth.ts` (`LogoutAction`), `lesson-navigation.ts` (`LessonNavigationItem`/`LessonNavigation`, including the optional ordered `lessons` list the workspace lesson selector renders), `quiz.ts`, `rust-execution.ts`, `user-header-stats.ts` (`UserHeaderStats`).
- `src/proxy.ts`: route protection for `/learn`, `/courses`, `/paths`, `/profile`, `/settings`, `/workspace`, and `/admin`; redirects to `/login` with `?next=`, and non-admins away from `/admin`.
- `prisma/`: `schema.prisma` (SQLite datasource; Better Auth tables + curriculum, progress, submission, quiz, achievement, daily-activity, and learning-path models; `Lesson.challengeDifficulty` uses the shared `Difficulty` enum, default `BEGINNER`), `migrations/` (committed; `0_init` is the baseline, `add_longest_streak_and_performance_indexes` adds `User.longestStreak` with a daily-activity backfill plus hot-path indexes on `Lesson.moduleId`, `Module.courseId`, `UserLessonProgress(userId,status)`, `SubmissionLog(userId,createdAt)`, and `QuizAttempt(userId,createdAt)`), `seed.ts` (deterministic, idempotent seed of three courses — `rust-fundamentals` and `rust-beyond-basics` (the 10 Rust Fundamentals modules split across them: module 0 -> fundamentals, the rest -> beyond-basics) with 76 explicit topic-specific coding challenges built from `prisma/challenge-specs/`, plus `rust-practice-exercises` with all 100 output-graded exercises from `prisma/practice-exercises/` (slugs `rust-practice-<topic>-01`…`-100`, seeded as BEGINNER CODING lessons with `xpReward` 10, empty `testHarnessCode`, and stdout compared to `expectedOutput`). Seeds additively by slug/fixed ids: it creates missing records but never overwrites existing ones by default, so admin-studio edits are preserved; `npm run db:seed:sync` (or `SEED_SYNC=1`) deliberately restores the checked-in content and also un-publishes the `rust-ownership-and-borrowing` and `rust-concurrency` lessons and the `rust-developer` learning path), `challenge-specs/` (`types.ts` with the `ChallengeSpec` shape plus `XP_BY_DIFFICULTY` 10/15/20 and `MINUTES_BY_DIFFICULTY`, `make-spec.ts`, an `index.ts` exporting `ALL_CHALLENGE_SPECS`, and 10 batch files covering lessons 1–76; difficulty spread: BEGINNER 41, INTERMEDIATE 19, ADVANCED 16), `practice-exercises/` (`types.ts` + `index.ts` with `PRACTICE_EXERCISES`), `challenge-specs.test.ts` and `practice-exercises.test.ts` (Vitest invariants: spec count, unique slugs, sequential order, non-empty fields, no `todo!()`/`challenge_XX` in solutions, student queries must not reference hidden fields), `verify-rust-fundamentals.ts` / `verify-practice-exercises.ts` / `verify-practice-catalog-seed.ts` (structural checks + live Playground execution), `seed-badges.ts` (seeds badge slugs `first-lesson`, `seven-day-streak`, `ten-lessons`, `course-complete`, `no-hint-solve` via idempotent slug upserts), and the generated `dev.db` (do not commit).
- `e2e/` (`smoke.spec.ts`, `cheatsheet.spec.ts`, `glossary.spec.ts`) + `playwright.config.ts`: Playwright coverage (landing/health, cheatsheet catalog+detail, glossary search/overflow/cross-links). `.github/workflows/ci.yml`: CI for typecheck/lint/unit/build/e2e.
- `project_implementation_plan_karatrust.md` and `add_feature.md` are planning/roadmap docs; update their checkboxes as work is completed. `design/` holds implemented plans: `plan.md`, `small-task.md` (workspace lesson-guide redesign), `workspace-navigation-plan.md` (lesson navigation/headers), `header-render-isolation-plan.md` (site-header client-island split), `tab-navigation-performance-plan.md` (workspace mobile tabs/lazy panes), `learning-path-page-plan.md`, and `cheatsheet-completion-plan.md`. `100_rust_practice_exercises_english_pseudocode_format.txt` is the raw exercise source doc.

## Implementation Plan Requirements

- Every new or updated implementation plan must include a technical implementation section that a local coding AI can follow: likely files/components, existing data flow and relevant props/types/state, concrete changes per step, edge cases, focused tests and validation commands, and explicit out-of-scope boundaries.
- Break implementation into ordered, bounded steps. Identify assumptions and direct the coding AI to inspect current code and follow repository patterns instead of guessing when a symbol or behavior is uncertain.
- Keep design goals and code instructions distinct: do not claim a code change is implemented merely because it appears in the plan.

## Conventions

- Import boundaries: `src/app/` may import `features/`, `components/`, `lib/`, `types/`; features may import `components/`, `lib/`, `types/` but never `src/app/` or sibling features. `src/app/` never imports `@prisma/client` or `@/lib/db` (pages go through feature queries). Use the `@/*` alias for `src/`. These boundaries are enforced by `src/lib/architecture.test.ts`.
- Naming: kebab-case files/directories, PascalCase components/types, camelCase functions/variables.
- Reads live in `features/<name>/queries/`; writes live in `features/<name>/actions/` with `"use server"`. Pages call query modules and must not query Prisma directly.
- Server actions validate raw `FormData` through a Zod schema in `features/<name>/schemas/`, obtain the session with `requireCurrentSession()` from `src/lib/get-current-session.ts` (which wraps the cached `getCurrentSession()`), then enforce authorization before DB/external work. Return `ActionResponse<T>` from `src/types/action-response.ts`; validation failures return `parsed.error.flatten().fieldErrors`.
- Admin actions/queries must explicitly check `session.user.role === "ADMIN"` (not just rely on `src/proxy.ts`). Learner queries/actions are scoped to `session.user.id`.
- Curriculum hierarchy is `Course -> Module -> Lesson` with `LearningPath -> PathCourse -> Course` alongside it; learner state is `UserLessonProgress`, `SubmissionLog`, `QuizAttempt`, `UserAchievement`, `UserDailyActivity`; quiz content is `QuizQuestion`. Progress upserts use the `userId_lessonId` compound unique key.
- Mutations that affect other views call `revalidatePath()` and `revalidateLearnerSurfaces()` from `src/lib/revalidate.ts` (e.g. admin course writes revalidate `/admin/courses` and `/learn`).
- Cached reads use `use cache` with an explicit `cacheLife` plus `cacheTag`s from `src/lib/cache-tags.ts`: curriculum reads tag `CURRICULUM_TAG` + `user:<id>`, learner stats tag `user:<id>`. Invalidate with `updateTag` (Server Actions only): learner actions pass the user id to `revalidateLearnerSurfaces(lessonSlug, userId)`; admin curriculum writes call `invalidateCurriculumCaches()`. Never cache `getLessonBySlug` (it carries autosaved drafts), admin reads, or quiz reads with `includeUnpublished`.
- Completions and submissions that update progress, logs, XP, streak, daily activity, and achievements together run inside `db.$transaction()`; the three completion actions (`submit-lesson-solution`, `complete-article-lesson`, `submit-quiz-attempt`) route their completion side effects through `recordLessonCompletion()` in `src/lib/lesson-completion.ts`, which marks completion atomically and awards badges via `awardAchievements`, returning `awardedBadges` for UI feedback. Failed attempts use `recordLessonAttempt()` so a completed lesson is never downgraded. Badge awards must stay idempotent (unique `[userId, achievementId]`).
- `User.totalXp` is authoritative; levels are derived from XP, never stored. `User.longestStreak` is the authoritative longest streak, maintained transactionally by `recordLessonCompletion` (backfilled from `UserDailyActivity` by migration). XP rewards live on `Lesson.xpReward` and `Achievement.xpReward`.
- Keep Rust execution server-authoritative in `src/lib/rust-runner.ts`: HTTP POST to `RUST_RUNNER_URL` (12s `AbortController`), or the `RUST_RUNNER_WS_URL` WebSocket API when stdin is provided (the HTTP API can't deliver stdin). Never run `rustc`, `cargo`, or `child_process` on the host.
- Both `runRustCode` and `submitLessonSolution` append `lesson.testHarnessCode` when the lesson has one and report `didAllTestsPass`; submit additionally scores progress/XP/badges (and compares stdout via `src/lib/program-output.ts` for output-checked lessons). Runner options (edition, channel, mode, stdin, up to 10 crates via `runner-options.ts`) apply to both. Student-facing queries must omit `solutionCode`, `testHarnessCode`, and quiz `correctJson`.
- Lesson content is markdown: render it with `MarkdownContent` (`react-markdown` + `remark-gfm` + `rehype-highlight`), not raw text. The `workspace/[lessonSlug]` page branches on `lessonType`: `CODING` -> `WorkspaceShell` (which renders `WorkspaceHeader` and needs `learner`/`stats` props from the page), `ARTICLE` -> `ArticleLesson`, `QUIZ` -> `QuizLesson`.
- The site header stays a Server Component shell; `usePathname()` and menu `useState()` live only in the client navigation islands, so pathname/menu changes never rerender brand/account markup. Keep session/stat reads in the server `(site)` layouts (via `getCurrentSession()`), pass only serializable name/role/stats props across the boundary, and pass `logout` from the `(site)` layout into the header as a prop rather than importing feature actions inside `src/components/`. Shared components must not import from `src/features/` or `src/app/`.
- Quiz correct answers live only in `QuizQuestion.correctJson` server-side. `getQuizByLessonSlug` must never select `correctJson`; scoring happens in `submitQuizAttempt` against `Lesson.quizPassingScore`.
- Hint views are recorded by the `record-hint-view` action (increments `hintsCount`) so the `no-hint-solve` badge can be evaluated.
- Article/quiz completion awards XP once and updates streaks through the same `recordLessonCompletion()` transaction service used by coding submissions.
- Session-dependent pages/layouts declare `export const instant = false;` (Cache Components); follow the existing pattern when adding such routes, and consult `node_modules/next/dist/docs/` before changing caching or route conventions.
- Reuse `src/components/ui/*` rather than duplicating controls.
- Style with semantic theme tokens from `src/app/globals.css`; no arbitrary hex in feature components. Geist Sans for text, Geist Mono for code. Orange is brand; Zinc neutral; Green/Amber/Red/Blue semantic.
- Animations are transform/opacity-only (GPU-composited, layout-neutral): workspace tabs in `src/components/ui/tabs.tsx` and the `Sheet` drawer (`sheet-slide-*` keyframes) follow this. `html` reserves `scrollbar-gutter: stable`; `html:has(body[data-scroll-locked])` drops it while Radix locks scroll so fixed right-edge panels stay flush with the viewport edge.
- `next.config.ts` enables top-level `cacheComponents` and `partialPrefetching`, experimental `agentFeedback`, `allowedDevOrigins: ["127.0.0.1"]`, a security-headers block (`X-Content-Type-Options`, `X-Frame-Options: DENY`, referrer/permissions policies, HSTS), and the Tailwind Turbopack CSS rule.

## UI/UX Change Authorization

- Default to logic-only changes. Do not change existing UI/UX, copy, colors, spacing, layout, component styling, animations, transitions, or interaction behavior unless the user explicitly requests it.
- Adding a component or moving a component's position is allowed when needed for the requested task. Keep the existing visual style and avoid unrelated presentation changes.
- If the requested behavior cannot be implemented without a broader visual or animation change, ask the user before making that change.

## Rust Practice Exercise Authoring Rules

Seeded practice exercises live in `prisma/practice-exercises/`. For every question in the `100 Rust Practice Exercises` catalog:

- Write all learner-facing content in English, including exercise titles, prompts, hints, labels, and starter-code comments. This English-only rule applies specifically to the `100 Rust Practice Exercises` catalog.
- Follow the learner-facing format exactly: `[Exercise N] Title`, `Task:`, `Hint:`, then `Starter Code:` followed by the starter Rust code.
- Make the starter a runnable Rust program beginning with `fn main() { ... }`. Do not use pseudocode such as `FN solution() -> String` or make a helper-return value the primary submission format.
- Make the task, hint, starter, solution, and expected stdout describe the same behavior. Use `println!` for printed-output exercises; remember the expected output includes the final newline. Use English for printed text authored for the exercise unless the reference requires a specific literal.
- Store the completed program in `solutionCode` and the exact expected stdout in `expectedOutput`. Leave `testHarnessCode` empty for this output-graded catalog; verify solutions through the Rust Playground.
- Keep the starter and `Starter Code` block identical. Use valid Rust syntax unless the task specifically teaches fixing a compiler error.
- The `[Exercise N]` / `Task:` / `Hint:` / `Starter Code:` headings are load-bearing: `src/features/workspace/lib/parse-lesson-guide.ts` parses them to render the Understand/Code/Check guide in the instruction pane, falling back to raw markdown when the format doesn't match. Keep the headings exact (pinned by `parse-lesson-guide.test.ts` and `practice-exercises.test.ts`).
- When teaching comments, use a valid line that should be disabled (for example, comment out the second `println!`); do not invent an unrelated syntax error.
- Use only the Rust standard library unless a task explicitly calls for another dependency.
- Adding or removing exercises requires updating `prisma/practice-exercises.test.ts` too — it pins the title list and formatting invariants above, plus `verify-practice-exercises.ts` runs the solutions against the live Playground.

## Gotchas

- **Never add `src/middleware.ts`.** Next 16.5.1 rejects it alongside `src/proxy.ts`, which this app uses for auth redirects. `src/proxy.ts` also redirects non-admins from `/admin` to `/learn`; admin actions must still check the role themselves.
- **Render isolation in the workspace:** keep `MobileWorkspaceTabs` state local; do not lift mobile tab state into `WorkspaceShell`, and keep `RustMonacoEditor`/`TerminalOutputPane` behind `next/dynamic` in `mobile-workspace-tabs.tsx`.
- **Client-component tests and hooks:** there is no DOM test environment (no jsdom/testing-library); test client components with `renderToStaticMarkup`, stubbing `next/navigation` hooks via `vi.mock`. Interactive behavior (menu open/close, navigation) is verified in the browser, not in unit tests.
- **`npx prisma generate` can fail on Windows** with `EPERM` renaming `node_modules/.prisma/client/query_engine-windows.dll.node.tmp…`; stop Node/dev processes and retry. Regenerate after schema changes.
- **`npx tsc --noEmit` can fail with TS6053 for `.next/dev/types/*`** after the dev server stops or a build replaces `.next/`. Delete the generated `tsconfig.tsbuildinfo` and rerun.
- **Seeding runs through npm scripts**: `npm run db:deploy` (or `db:migrate` when developing the schema) then `npm run db:seed` and `npm run db:seed:badges`. Migrations are the source of truth — don't use `prisma db push` for schema changes.
- **`prisma/seed.ts` is additive by default**: it creates missing seed records and leaves existing lesson, module, and course rows untouched, preserving admin-studio edits. Use `npm run db:seed:sync` / `SEED_SYNC=1` only when you intentionally want the checked-in seed content to replace existing records.
- `prisma/dev.db`, `.env*` (except `.env.example`), `.next/`, and `tsconfig.tsbuildinfo` are generated; do not commit or hand-edit them (`prisma/migrations/` IS committed — edit via `npm run db:migrate`). Deleting `tsconfig.tsbuildinfo` is safe when `tsc` reports stale generated types.
- Auth email verification is enabled but not required at login. `sendOnSignUp: true` sends a verification link; `requireEmailVerification` is not set anywhere (Better Auth defaults it to false), so existing users are not locked out.
- OAuth login cannot be verified without provider credentials; keep the conditional `getEnabledProviders` pattern so buttons only render when configured.
- `experimental.agentFeedback` is on, so `next dev` appends a block to AGENTS.md. Leave it alone.
- `src/features/curriculum/queries/get-user-stats.ts.bak` is a leftover backup and is not imported anywhere; the live query is `src/features/progress/queries/get-user-stats.ts`.
- Badge awarding is evaluated in `awardAchievements` against the seeded slugs above; adding a new badge requires both `prisma/seed-badges.ts` and a rule in `src/lib/gamification.ts`.
- When authoring challenge specs, remember TypeScript template literals: `\"` inside a backtick string collapses to a bare `"`, which can emit invalid Rust (unescaped quotes in string literals) and an unescaped backtick breaks the literal. The harness/solution strings in `prisma/challenge-specs/` must be checked, not assumed.
- `prisma/verify-rust-fundamentals.ts` and `prisma/verify-practice-exercises.ts` hit the live Playground for every lesson/exercise; an occasional `This operation was aborted` is the 12s `AbortController` timing out on network latency, not a solution failure — rerun to confirm.
