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

Single-repo Next.js 16.5.1 App Router full-stack app: structured lessons, an in-browser Monaco Rust editor, an XP/daily-streak system, and an admin curriculum studio. Auth is Better Auth (email/password) over SQLite via Prisma; student code is executed remotely through the Rust Playground API.

Main parts:

- Public landing (`/`) and static syllabus preview (`/syllabus`).
- Auth routes (`/login`, `/register`) and `src/app/api/auth/[...all]` delegated to Better Auth.
- Learner dashboard (`/learn`) with courses, progress, XP/streak stats, and recent submissions.
- Workspace (`/workspace/[lessonSlug]`) with instruction pane, Monaco editor, terminal output, draft autosave, run, and submit.
- Admin studio (`/admin/courses`) for authoring courses, modules, and lessons including hidden solution/test-harness code.

## Commands

- Install: `npm install` (the `postinstall` script runs `prisma generate`).
- Setup: copy `.env.example` to `.env`, then `npx prisma db push` and seed with `npx tsx prisma/seed.ts`.
- Dev: `npm run dev` (http://localhost:3000).
- Build/serve: `npm run build`, then `npm run start`.
- Typecheck: `npx tsc --noEmit`.
- Lint: `npm run lint` (ESLint 10 + `eslint-config-next/core-web-vitals` + `typescript`). Target paths with `npm run lint -- <path>`.
- Tests: `npm run test:run` (Vitest, one-off) or `npm test` (watch). Run a single file with `npx vitest run src/lib/streak.test.ts` or a single test with `npx vitest run -t "increments when the last activity was yesterday"`. Unit tests cover `src/lib/streak.ts` and the Zod schemas; there are no component/E2E tests committed. `npx tsc --noEmit` and targeted `npm run lint -- <path>` remain the type/lint gates.

## Code layout

- `src/app/`: thin App Router route groups — `(public)`, `(auth)`, `(dashboard)` — plus root layout/page, error/loading boundaries, and `api/auth/[...all]/route.ts`.
- `src/features/`: domain behavior. Each feature owns `actions/`, `components/`, `queries/`, `schemas/`, and `types/` as needed:
  - `auth`: login/register/logout actions, forms, Zod schemas.
  - `curriculum`: read queries for courses-with-progress and a single lesson.
  - `progress`: user stats and recent submissions queries.
  - `workspace`: run/submit/draft/reset actions, autosave hook, Monaco editor, instruction/terminal panes, workspace shell.
  - `admin-studio`: course/module/lesson CRUD actions, editor forms, admin curriculum query, schemas.
- `src/components/ui/`: shared Radix UI / Tailwind primitives (button, card, dialog, tabs, etc.). There is no `src/components/shared/` directory.
- `src/components/markdown-content.tsx`: shared `react-markdown` renderer (`remark-gfm` + `rehype-highlight`) used by the workspace instruction pane and article lessons.
- `src/lib/`: `db.ts` (Prisma singleton), `auth.ts` (Better Auth config), `rust-runner.ts` (Playground HTTP boundary), `streak.ts` (UTC-day streak math), `utils.ts`.
- `src/types/`: shared types such as `ActionResponse<T>`.
- `src/proxy.ts`: route protection for `/learn`, `/workspace`, and `/admin`.
- `prisma/`: `schema.prisma` (Better Auth tables + curriculum/progress models), `seed.ts`, and the ignored `dev.db`.
- `project_implementation_plan_karatrust.md`: implementation roadmap; update its Track A checkboxes as work is completed.

## Conventions

- Import boundaries: `src/app/` may import `features/`, `components/`, `lib/`, `types/`; features may import `components/`, `lib/`, `types/` but never `src/app/` or sibling features. Use the `@/*` alias for `src/`.
- Naming: kebab-case files/directories, PascalCase components/types, camelCase functions/variables.
- Reads live in `features/<name>/queries/`; writes live in `features/<name>/actions/` with `"use server"`. Pages call query modules and must not query Prisma directly.
- Server Actions validate raw `FormData` through a Zod schema in `features/<name>/schemas/`, obtain the session with `auth.api.getSession({ headers: await headers() })`, then enforce authorization before DB/external work. Return `ActionResponse<T>` from `src/types/action-response.ts`; validation failures return `parsed.error.flatten().fieldErrors`.
- Admin actions/queries must explicitly check `session.user.role === "ADMIN"` (not just rely on `src/proxy.ts`). Learner queries/actions are scoped to `session.user.id`.
- Curriculum hierarchy is `Course -> Module -> Lesson`; learner state is `UserLessonProgress` and `SubmissionLog`. Progress upserts use the `userId_lessonId` compound unique key.
- Mutations that affect other views call `revalidatePath()` (e.g. admin course writes revalidate `/admin/courses` and `/learn`).
- Submissions that update logs, progress, XP, and streak together run inside `db.$transaction()`.
- Keep Rust execution server-authoritative in `src/lib/rust-runner.ts`: POST to `RUST_RUNNER_URL` with a 12s `AbortController`. Never run `rustc`, `cargo`, or `child_process` on the host.
- Lesson content is markdown: render it with `MarkdownContent` (`react-markdown` + `remark-gfm` + `rehype-highlight`), not raw text. The `workspace/[lessonSlug]` page branches on `lessonType`: `CODING` -> `WorkspaceShell`, `ARTICLE` -> `ArticleLesson`, `QUIZ` -> `QuizLesson` (currently a placeholder).
- `runRustCode` executes user code without tests; only `submitLessonSolution` appends `lesson.testHarnessCode` and runs with tests. Student-facing queries must omit `solutionCode` and `testHarnessCode`.
- Session-dependent pages/layouts declare `export const instant = false;` (Cache Components); follow the existing pattern when adding such routes.
- Reuse `src/components/ui/*` rather than duplicating controls.
- Style with semantic theme tokens from `src/app/globals.css`; no arbitrary hex in feature components. Geist Sans for text, Geist Mono for code. Orange is brand; Zinc neutral; Green/Amber/Red/Blue semantic.
- `next.config.ts` enables `cacheComponents`, `partialPrefetching`, experimental agent feedback, and the Tailwind Turbopack CSS rule.

## Gotchas

- **Never add `src/middleware.ts`.** Next 16.5.1 rejects it alongside `src/proxy.ts`, which this app uses for auth redirects.
- **`npx prisma generate` can fail on Windows** with `EPERM` renaming `node_modules/.prisma/client/query_engine-windows.dll.node.tmp…`; stop Node/dev processes and retry. `npx prisma db push` still works. Regenerate after schema changes.
- **Seeding is manual.** There is no `db:seed` script; run `npx tsx prisma/seed.ts` after `npx prisma db push`.
- `prisma/dev.db` and `prisma/migrations/` are gitignored, as are `.env*` (except `.env.example`). Never commit `.env`.
- `.env` is secret-bearing and is not readable by inspection tooling — only `.env.example` is readable.
- **Vitest stays on 3.x.** Vitest 5 requires `@types/node` >=22, but this repo uses `@types/node` ^20; installing Vitest 5 causes an npm peer-dependency conflict.
- `npm run lint` currently reports 0 errors and 0 warnings.
- `tsconfig.tsbuildinfo`, `.next/`, and `next-env.d.ts` are generated/gitignored; do not hand-edit.
- `experimental.agentFeedback` is on, so `next dev` appends a block to AGENTS.md. Leave it alone.
