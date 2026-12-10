<!-- BEGIN:nextjs-agent-rules -->



## Mandatory Rules
- Use the folder structure map below as the sole reference for file locations.
- DO NOT guess the paths of folders or files that are not included in this list.
- If you need to locate a file that is not yet listed, use the `find` tool first; do not simply run `ls` on a guessed path.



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

Single-repo Next.js 16.5.1 (App Router) full-stack app: structured lessons, an in-browser Rust editor, and an XP/daily-streak system, authenticated with Better Auth and backed by SQLite/Prisma. Student code is executed remotely through the official Rust Playground API.

## Code Layout

- `src/app/`: Next.js App Router pages, layouts, and API routes. Includes grouped routes for `(auth)`, `(dashboard)`, and `(public)`.
- `src/components/`: Shared UI components and specialized feature components. `src/components/ui/` contains base components from Radix UI / Shadcn.
- `src/features/`: Feature-specific modules organized by domain (e.g., `auth`, `workspace`, `admin-studio`). Each feature contains its own `actions/`, `components/`, `queries/`, `schemas/`, and `types/`.
- `src/lib/`: Shared library code including database client (`db.ts`), Rust execution logic (`rust-runner.ts`), streak logic (`streak.ts`), and authentication.
- `src/types/`: Global type definitions used across the application.
- `prisma/`: Database schema and migrations.

## Dev environment

- `npm install`, then `npm run dev` (starts on http://localhost:3000; there is no other dev port).
- Copy `.env.example` to `.env` and set `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, and `RUST_RUNNER_URL`.
- `.env` is secret-bearing and gitignored.
- Initialize local data with `npx prisma db push`, then `npx tsx prisma/seed.ts`. The SQLite database is `prisma/dev.db` and must stay ignored.
- Prisma schema is SQLite-only and DB-agnostic (no `@db.*` annotations), so SQLite → PostgreSQL migration needs no schema edits. `npx prisma db push` creates the local `dev.db`.
- Typecheck: `npx tsc --noEmit`. Lint: `npm run lint` (ESLint 10 + `eslint-config-next/core-web-vitals` + `typescript`).
- Target a file or directory with `npm run lint -- src/features/workspace/actions/ src/features/workspace/components/rust-monaco-editor.tsx`.
- `npm run build` runs `next build` (Turbopack, Cache Components and Partial Prefetching on). `npm run start` serves the production build. There is no test suite; `npm test` is not defined and `npx tsc --noEmit` is the type gate.
- After Prisma schema or generated-client changes, run `npx prisma generate`. On Windows, stop Node/dev processes if regeneration reports `EPERM` while renaming the generated engine.

## Conventions

- One Next.js monolith. `src/app/` may import from `features/`, `components/`, `lib/`, `types/`. `src/features/` may import from `components/`, `lib/`, `types/` only — never from `src/app/` or sibling features. Move shared code to `components/shared/` or `lib/`.
- kebab-case for files and directories, PascalCase for components and types, camelCase for functions, variables and Server Actions.
- Reads live in `features/<name>/queries/`; writes live in `features/<name>/actions/` with a `use server` directive and a `revalidatePath()` call. Pages must never query the database directly.
- Every Server Action returns `ActionResponse<T>` from `src/types/action-response.ts` (`success`, `message`, optional `data`, `errors`).
- Validate all Server Action input with Zod on the server and scope every query/action to `userId` or `role`.
- `src/lib/rust-runner.ts` is the only place code leaves the host: POST to `RUST_RUNNER_URL` with a 12s `AbortController` timeout. Never run `rustc`, `cargo` or `child_process` on the Next.js host.
- `testHarnessCode` and `solutionCode` are never exposed to student queries or client components. Concatenate `userCode + testHarnessCode` only inside the server-side `submitLessonSolution`.
- `runRustCode` executes code without tests; `submitLessonSolution` appends the hidden harness and executes with tests enabled, then records the submission, updates progress, and awards XP/streak state in a Prisma transaction.
- Curriculum hierarchy is `Course -> Module -> Lesson`; learner state is split between `UserLessonProgress` and `SubmissionLog`, both scoped by user and lesson.
- Dashboard pages obtain the Better Auth session with `headers()` and `auth.api.getSession()` and use `notFound()` or redirects for unauthorized/missing access. Admin actions must recheck `session.user.role === "ADMIN"` because proxy protection is not sufficient.
- Prisma progress upserts and lookups use the `{ userId, lessonId }` compound key `userId_lessonId`.
- Every mutation that changes rendered curriculum or progress should call `revalidatePath()` for the affected dashboard/admin routes.
- Keep externally executed or time-sensitive work server-owned: Rust runner calls stay in `src/lib/rust-runner.ts`, and streak calculations stay in `src/lib/streak.ts`.
- Reuse `src/components/ui/*` and `src/components/shared/*` — no duplicate buttons, inputs, cards, dialogs, tabs, badges or loaders.
- Semantic theme tokens from `src/app/globals.css` only, never arbitrary hex in feature components. Orange is brand, Zinc is neutral, Green/Amber/Red/Blue are semantic. Geist Sans for text, Geist Mono for code, 4px spacing scale.
- `src/lib/db.ts` holds the singleton Prisma client. `npm run postinstall` runs `prisma generate`.

## Gotchas

- **`npm run build` fails: middleware + proxy conflict.** Next 16.5.1 rejects having both `src/middleware.ts` and `src/proxy.ts`. Remove or relocate one before building.
- **`npm run build` fails: TS1005 in three workspace actions.** `src/features/workspace/actions/{save-draft-code,reset-lesson-code,submit-lesson-solution}.ts` use `where: { userId lessonId: { ... } }` with no comma between `userId` and `lessonId`.
- **`npm run lint` fails.** 9 errors: the 3 parsing errors above, `react-hooks/refs` and `react-hooks/set-state-in-effect` in `src/features/workspace/hooks/use-auto-save-code.ts`, `rust-monaco-editor.tsx` and `terminal-output-pane.tsx`, and `no-assign-module-variable` in `prisma/seed.ts`.
- **`npx prisma generate` fails on Windows** with `EPERM` renaming `node_modules/.prisma/client/query_engine-windows.dll.node.tmp…`. `npx prisma db push` still succeeds; regenerate the client after touching the schema via another route or accept the existing generated client.
- `.env` is secret-bearing and is not readable by inspection tooling — only `.env.example` is readable. Never commit it.
- `tsconfig.tsbuildinfo` and `.next/` are generated and gitignored; do not hand-edit.
- `experimental.agentFeedback` is on, so `next dev` appends a block to AGENTS.md. Leave it alone.
