# Project Implementation Plan: KaratRust (Interactive Rust Learning Platform)

> **Historical planning document.** This blueprint predates the expanded curriculum, account tests, admin learning-path management, and Neon local-development workflow. Its checkboxes are not a reliable source of current status. Use [AGENTS.md](AGENTS.md) and [README.md](README.md) for current commands and architecture; retained for project history.

> **AI Agent Execution Directive:** Follow this blueprint strictly from top to bottom. Do not deviate from the folder boundaries, coding rules, or phased execution roadmap. Complete **Track A (Local Development)** end-to-end before touching **Track B (Production Deployment)**.
>
> **Progress Tracking Rule:** Every time you finish implementing and verifying a feature or step in Section 7, you **MUST** immediately update its checkbox in this file from `- [ ]` to `- [X]` before proceeding to the next task.

---

## 1. Project Metadata & Overview

| Attribute | Specification |
| :--- | :--- |
| **Project Title** | **KaratRust** — Interactive Rust Learning Platform |
| **Version / Date** | `v1.2.0` — 2026-12-09 |
| **Core Purpose** | Interactive web-based Rust programming learning platform (inspired by Codecademy/Progate) featuring structured lessons, an in-browser Monaco code editor, real-time Rust compiler execution via the Official Rust Playground API, automated unit test validation, and an XP & daily streak system. |
| **Target Roles** | `Guest` (Landing & Syllabus Preview), `Student` (Learning Roadmap, Coding Workspace, Progress Tracking), `Admin` (Curriculum & Test CMS) |
| **Architecture** | Single-Repo Full-Stack Next.js Monolith (App Router) — Feature-Based + Thin Routing + External Rust Playground API + SQLite Local Database (Production-Ready for Neon & Vercel) |

---

## 2. System Execution Flow (How Components Interact)

```mermaid
sequenceDiagram
    actor Student
    participant UI as Workspace UI (3-Pane)
    participant Action as Server Action (workspace/actions)
    participant Runner as Rust Runner (lib/rust-runner.ts)
    participant API as Official Rust Playground API
    participant DB as SQLite / Prisma (lib/db.ts)

    Student->>UI: Clicks "Run" or "Submit"
    UI->>Action: Calls runRustCode() or submitLessonSolution()
    Action->>Action: Validate input via Zod & verify session
    alt Action == "Run"
        Action->>Runner: executeRustCode(userCode)
        Runner->>API: POST /execute (tests: false, 12s timeout)
        API-->>Runner: stdout / stderr
        Runner-->>Action: RustExecutionResult
        Action-->>UI: ActionResponse (Terminal Output)
    else Action == "Submit"
        Action->>DB: Fetch hidden testHarnessCode & xpReward
        Action->>Runner: evaluateRustSubmission(userCode + testHarnessCode)
        Runner->>API: POST /execute (tests: true, cargo test)
        API-->>Runner: Test pass/fail + stdout/stderr
        Runner-->>Action: RustExecutionResult
        Action->>DB: Save SubmissionLog, update UserLessonProgress, award XP & Streak
        Action-->>UI: ActionResponse (Passed + Confetti / Failed + Compiler Error)
    end
```

---

## 3. Dependencies & Installation Commands

Run the following commands in your local terminal to initialize the stack:

### Step 3.1: Create Next.js Project (TypeScript, Tailwind CSS, ESLint, App Router)
```bash
npx create-next-app@latest karat-rust --typescript --tailwind --eslint --app --src-dir
```

### Step 3.2: Core Backend, Database & Validation Dependencies
```bash
npm install zod prisma @prisma/client
npm install -D prisma tsx
```

### Step 3.3: Authentication & Security
```bash
npm install better-auth
```

### Step 3.4: UI, Icons & Form Utilities
```bash
npm install lucide-react clsx tailwind-merge sonner
npx shadcn@latest init
npx shadcn@latest add button input label card dialog form badge progress tabs separator scroll-area
```

### Step 3.5: Interactive Coding Platform Packages
```bash
npm install @monaco-editor/react                       # In-browser code editor (Rust syntax)
npm install react-markdown remark-gfm rehype-highlight # Render markdown lessons & code blocks
npm install react-resizable-panels                     # 3-pane layout (Instructions | Editor | Output)
npm install canvas-confetti                            # Celebration animation upon passing a lesson
npm install -D @types/canvas-confetti
```

### Step 3.6: `package.json` Script Prep
Add to `package.json` under `"scripts"`:
```json
"postinstall": "prisma generate"
```

---

## 4. Database Schema & Core Entities

Define models and relationships in `prisma/schema.prisma`:
* **Active Local Setup:** `provider = "sqlite"` (`DATABASE_URL="file:./dev.db"`)
* **Portability Rule:** Keep schema free of DB-specific annotations (e.g., `@db.Text`) so local SQLite models work identically if migrated to Neon PostgreSQL later.

### Entity Definitions
1. **`User`**
   * Fields: `id` (PK), `name`, `email` (Unique), `passwordHash`, `role` (`STUDENT | ADMIN`), `totalXp` (Int, default `0`), `currentStreak` (Int, default `0`), `lastActiveAt` (DateTime?), `createdAt`, `updatedAt`
2. **`Course`**
   * Fields: `id` (PK), `slug` (Unique), `title`, `description`, `difficulty` (`BEGINNER | INTERMEDIATE | ADVANCED`), `orderIndex` (Int), `isPublished` (Boolean), `createdAt`, `updatedAt`
3. **`Module`**
   * Fields: `id` (PK), `courseId` (FK -> `Course.id`), `title`, `description`, `orderIndex` (Int), `createdAt`, `updatedAt`
4. **`Lesson`**
   * Fields: `id` (PK), `moduleId` (FK -> `Module.id`), `slug` (Unique), `title`, `lessonType` (`CODING | QUIZ | ARTICLE`), `contentMarkdown` (String), `starterCode` (String), `solutionCode` (String), `testHarnessCode` (String), `hintsJson` (Json), `xpReward` (Int, default `10`), `orderIndex` (Int), `createdAt`, `updatedAt`
5. **`UserLessonProgress`**
   * Fields: `id` (PK), `userId` (FK -> `User.id`), `lessonId` (FK -> `Lesson.id`), `status` (`NOT_STARTED | IN_PROGRESS | COMPLETED`), `savedCode` (String), `attemptsCount` (Int, default `0`), `completedAt` (DateTime?), `updatedAt`
   * Constraint: `@@unique([userId, lessonId])`
6. **`SubmissionLog`**
   * Fields: `id` (PK), `userId` (FK -> `User.id`), `lessonId` (FK -> `Lesson.id`), `submittedCode` (String), `stdout` (String), `stderr` (String), `isPassed` (Boolean), `executionTimeMs` (Int), `createdAt`

### Relationships
* One `Course` has many `Modules`; one `Module` has many `Lessons` (Cascade delete).
* One `User` has many `UserLessonProgress` & `SubmissionLogs` (Cascade delete).
* One `Lesson` has many `UserLessonProgress` & `SubmissionLogs` (Cascade delete).

---

## 5. Directory Structure (Feature-Based Architecture)

Single-folder full-stack layout. Keep `src/app/` thin and domain-free.

```text
├── prisma/
│   ├── schema.prisma               # Portable DB schema (SQLite for local dev)
│   ├── seed.ts                     # Initial Rust curriculum seed script
│   └── dev.db                      # Local SQLite database file (MUST be gitignored)
├── public/                         # Static assets (logo, badges, icons)
├── src/
│   ├── app/                        # 1. ROUTING LAYER (URLs, Layouts, Loading/Error)
│   │   ├── (public)/               # Unauthenticated pages
│   │   │   ├── page.tsx            # Landing page & interactive demo snippet
│   │   │   └── syllabus/page.tsx   # Public preview of Rust courses & modules
│   │   ├── (auth)/                 # Auth routes (URL excludes "(auth)")
│   │   │   ├── layout.tsx
│   │   │   ├── login/page.tsx
│   │   │   └── register/page.tsx
│   │   ├── (dashboard)/            # Protected routes (Requires Auth)
│   │   │   ├── layout.tsx          # App Shell (Topbar XP/Streak, Sidebar, Session Check)
│   │   │   ├── learn/
│   │   │   │   ├── page.tsx        # Course roadmap & user learning progress
│   │   │   │   ├── loading.tsx     # Skeleton fallback UI
│   │   │   │   └── error.tsx       # Route error boundary
│   │   │   ├── workspace/
│   │   │   │   └── [lessonSlug]/
│   │   │   │       ├── page.tsx    # 3-Pane Interactive Rust Workspace
│   │   │   │       ├── loading.tsx
│   │   │   │       └── error.tsx
│   │   │   └── admin/              # Protected ADMIN-only routes
│   │   │       └── courses/page.tsx
│   │   ├── api/                    # External webhooks & auth callbacks ONLY
│   │   │   └── auth/[...all]/route.ts
│   │   ├── globals.css
│   │   └── layout.tsx              # Root layout (Fonts, Theme, Toaster)
│   │
│   ├── features/                   # 2. DOMAIN LAYER (Grouped by feature)
│   │   ├── auth/
│   │   │   ├── actions/            # login.ts, register.ts, logout.ts
│   │   │   ├── components/         # login-form.tsx, register-form.tsx
│   │   │   ├── schemas/            # auth-schema.ts (Zod)
│   │   │   └── types/              # auth.types.ts
│   │   │
│   │   ├── curriculum/             # Course, Module, Lesson & Syllabus navigation
│   │   │   ├── queries/            # get-courses-with-progress.ts, get-lesson-by-slug.ts
│   │   │   ├── components/         # course-card.tsx, module-accordion.tsx, lesson-nav.tsx
│   │   │   └── types/              # curriculum.types.ts
│   │   │
│   │   ├── workspace/              # 3-Pane Interactive Editor, Runner & Test Evaluator
│   │   │   ├── actions/            # run-rust-code.ts, submit-lesson-solution.ts, save-draft-code.ts, reset-lesson-code.ts
│   │   │   ├── components/         # workspace-shell.tsx, instruction-pane.tsx, rust-monaco-editor.tsx, terminal-output-pane.tsx, hint-drawer.tsx
│   │   │   ├── hooks/              # use-auto-save-code.ts
│   │   │   ├── schemas/            # workspace-schema.ts (Zod)
│   │   │   └── types/              # workspace.types.ts
│   │   │
│   │   ├── progress/               # XP, Streak & User Learning Statistics
│   │   │   ├── queries/            # get-user-stats.ts, get-recent-submissions.ts
│   │   │   ├── components/         # xp-streak-badge.tsx, progress-summary-card.tsx
│   │   │   └── types/              # progress.types.ts
│   │   │
│   │   └── admin-studio/           # Lesson & Test Case Content Management System (Role: ADMIN)
│   │       ├── actions/            # create-course.ts, upsert-lesson.ts, delete-lesson.ts
│   │       ├── queries/            # get-admin-curriculum.ts
│   │       ├── components/         # lesson-editor-form.tsx, test-harness-preview.tsx
│   │       ├── schemas/            # admin-curriculum-schema.ts
│   │       └── types/              # admin.types.ts
│   │
│   ├── components/                 # 3. SHARED UI LAYER (Domain-agnostic)
│   │   ├── ui/                     # Base primitives (shadcn/ui components)
│   │   └── shared/                 # navbar.tsx, empty-state.tsx, markdown-renderer.tsx
│   │
│   ├── lib/                        # 4. INFRASTRUCTURE & CONFIG
│   │   ├── db.ts                   # Singleton Prisma client instance
│   │   ├── auth.ts                 # Auth config & server session/role helpers
│   │   ├── rust-runner.ts          # HTTP wrapper for Official Rust Playground API
│   │   └── utils.ts                # Date streak calculator & cn() helper
│   │
│   ├── types/                      # 5. GLOBAL TYPES
│   │   └── action-response.ts      # Standardized Server Action return contract
│   │
│   └── middleware.ts               # Edge/Server route guard & role redirects
├── .env                            # Local environment secrets (gitignored)
└── .env.example                    # Safe template of required env variables
```

---

## 6. Feature Specifications (Queries & Actions)

### Feature 1: `curriculum`
* **Queries (`src/features/curriculum/queries/`):**
  * `get-courses-with-progress.ts` — Fetch published courses with modules, lessons, and completion percentage scoped to `userId`.
  * `get-lesson-by-slug.ts` — Fetch lesson details for workspace (**MUST** omit `solutionCode` & `testHarnessCode` from payload).

### Feature 2: `workspace`
* **Actions (`src/features/workspace/actions/`):**
  * `run-rust-code.ts` — Validate code via Zod $\rightarrow$ send to `rust-runner.ts` (`tests: false`, run `fn main()`) $\rightarrow$ return `stdout`/`stderr`.
  * `submit-lesson-solution.ts` — Concatenate user code + `testHarnessCode` on server $\rightarrow$ send to `rust-runner.ts` (`tests: true`, `cargo test`) $\rightarrow$ save `SubmissionLog` $\rightarrow$ if passed, mark `COMPLETED`, award `totalXp` & update streak $\rightarrow$ `revalidatePath("/learn")`.
  * `save-draft-code.ts` — Persist `savedCode` to `UserLessonProgress` so user code drafts are preserved across page refreshes.
  * `reset-lesson-code.ts` — Reset `savedCode` back to the lesson's initial `starterCode`.

### Feature 3: `progress`
* **Queries (`src/features/progress/queries/`):**
  * `get-user-stats.ts` — Fetch `totalXp`, `currentStreak`, completed lesson count, and next recommended incomplete lesson.
  * `get-recent-submissions.ts` — Fetch the user's last 10 compilation/submission logs.

### Feature 4: `admin-studio`
* **Queries (`src/features/admin-studio/queries/`):**
  * `get-admin-curriculum.ts` — Verify `role === "ADMIN"` $\rightarrow$ fetch all draft & published courses including `solutionCode` & `testHarnessCode`.
* **Actions (`src/features/admin-studio/actions/`):**
  * `create-course.ts` — Verify `ADMIN` role $\rightarrow$ validate Zod $\rightarrow$ insert `Course` $\rightarrow$ `revalidatePath`.
  * `upsert-lesson.ts` — Verify `ADMIN` role $\rightarrow$ validate Zod $\rightarrow$ create/update `Lesson` (including `starterCode` & Rust unit tests) $\rightarrow$ `revalidatePath`.
  * `delete-lesson.ts` — Verify `ADMIN` role $\rightarrow$ delete `Lesson` $\rightarrow$ `revalidatePath`.

---

## 7. Strict Coding Rules & AI Agent Guardrails

### Rule 1: Naming Conventions & Monolith Boundaries
* Keep frontend and backend inside **ONE** Next.js repository (no separate client/server folders).
* Use `kebab-case` for **ALL** files and directories (e.g., `rust-monaco-editor.tsx`).
* Use `PascalCase` for React component names and TypeScript types/interfaces.
* Use `camelCase` for functions, variables, and Server Actions.

### Rule 2: Unidirectional Import Flow
* `src/app/` $\rightarrow$ **MAY** import from `features/`, `components/`, `lib/`, `types/`.
* `src/features/` $\rightarrow$ **MAY** import from `components/`, `lib/`, `types/`.
* `src/features/` $\rightarrow$ **MUST NOT** import from `src/app/`.
* Cross-feature imports are **FORBIDDEN**. Move shared code to `components/shared/` or `lib/`.

### Rule 3: Separation of Reads (Queries) and Writes (Actions)
* **NEVER** write direct database queries inside `src/app/**/page.tsx`.
* All `SELECT` operations go into `features/<name>/queries/` (Server-only).
* All `INSERT`/`UPDATE`/`DELETE` operations go into `features/<name>/actions/` with `"use server"` directive and call `revalidatePath()` upon success.

### Rule 4: Standardized Server Action Contract (`src/types/action-response.ts`)
Every Server Action **MUST** return this exact shape:
```typescript
export type ActionResponse<T = null> = {
  success: boolean;
  message: string;
  data?: T;
  errors?: Record<string, string[]>;
};
```

### Rule 5: Security, External Sandbox & Data Isolation
* Validate 100% of Server Action inputs on the server using Zod schemas.
* Always verify authenticated session inside every query and action.
* Always scope database queries by `userId` or `role` (e.g., `WHERE userId = session.user.id`).
* **EXTERNAL RUST RUNNER ONLY:** NEVER execute local `rustc`, `cargo`, or `child_process` on the Next.js host. Always send user code via HTTP `POST` in `src/lib/rust-runner.ts` to `RUST_RUNNER_URL` (`https://play.rust-lang.org/execute`) with a 12s `AbortController` timeout.
* **HIDDEN TEST PROTECTION:** NEVER expose `testHarnessCode` or `solutionCode` to student-facing queries or client components; concatenate `userCode + testHarnessCode` strictly inside server-side `submitLessonSolution`.

### Rule 6: Local SQLite Discipline & Schema Portability
* Use `provider = "sqlite"` and `DATABASE_URL="file:./dev.db"` for all local phases.
* Gitignore `prisma/dev.db` and `prisma/ci.db`; track versioned files under `prisma/migrations/`.
* Keep `prisma/schema.prisma` free of database-specific native types (such as `@db.Text`) so the schema remains portable for future PostgreSQL migration without edits.

### Rule 7: Standardized UI/UX System
* Reuse components from `src/components/ui/` and `src/components/shared/`; do not create duplicate buttons, inputs, cards, dialogs, tabs, badges, or loaders.
* Use semantic theme colors from `src/app/globals.css`; never invent arbitrary hex values inside feature components.
* Color usage:
  - Brand / primary actions: Orange
  - Neutral text and surfaces: Zinc
  - Success / passed tests: Green
  - Warnings / hints: Amber
  - Errors / failed tests: Red
  - Informational states: Blue
* Use Geist Sans for interface text and Geist Mono for code.
* Use the 4px Tailwind spacing scale. Recommended spacing: `p-4`, `p-6`, `gap-3`, `gap-4`, `rounded-lg`, and `rounded-2xl`.
* Use one interaction vocabulary: run, submit, save, reset, cancel, continue, sign in, and sign out.
* Every interactive element must have hover, focus, active, disabled, and loading states.
* Every input needs a visible label, validation message, and accessible error description.
* Use `text-zinc-600` or the semantic muted-text token for supporting copy; reserve strong contrast for primary information.
* Never rely on color alone for status. Include text and, when useful, an icon.
* Maintain keyboard navigation and visible focus indicators with `focus-visible:ring-2`.
* Use skeleton loaders for route loading and inline spinners or disabled controls for active actions.
* Keep layouts responsive, with consistent page widths and clear mobile stacking.
* Add Sonner toasts for mutations and status changes; use confetti only for meaningful lesson completion events.
* Prefer composed, reusable feature components over large route-specific JSX.
* Before creating a new visual pattern, search existing shared components and reuse or extend it.

---

## 8. Step-by-Step Execution Planning (Separated: Local vs Production)

> **Checkbox Convention for AI Agent:**
> - `- [ ]` = Not started / Pending
> - `- [X]` = Completed & Verified (Update this immediately after finishing each item)

### TRACK A: Local Development Roadmap (Primary Focus — Phase 1 to Phase 4)
*Track A is local-first. Only checked steps below are complete and verified; unchecked steps still need implementation or validation.*

#### [PHASE 1] Project Setup & Local SQLite Infrastructure
- [ ] **Step 1.1:** Install required dependencies from Section 3 & add `"postinstall": "prisma generate"` to `package.json`. The markdown-rendering, resizable-panels, and confetti packages are currently missing.
- [X] **Step 1.2:** Configure local `.env` (`DATABASE_URL="file:./dev.db"`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL="http://localhost:3000"`, `RUST_RUNNER_URL="https://play.rust-lang.org/execute"`) and mirror keys in `.env.example`.
- [ ] **Step 1.3:** Set up and verify the singleton Prisma client in `src/lib/db.ts`; the current `@prisma/client` import does not expose a usable named `PrismaClient` at runtime.
- [X] **Step 1.4:** Define global `ActionResponse<T>` type in `src/types/action-response.ts`.
- [X] **Step 1.5:** Write portable Prisma schema (`provider = "sqlite"`), run `npx prisma db push`, and run `npx tsx prisma/seed.ts` for the initial *Rust Fundamentals* course.

#### [PHASE 2] Authentication & Route Protection (Local)
- [X] **Step 2.1:** Configure Better Auth in `src/lib/auth.ts` and `src/app/api/auth/[...all]/route.ts`; verify database-backed auth works after generating the Prisma client.
- [X] **Step 2.2:** Build and verify Zod schemas, Server Actions (`login`, `register`, `logout`), and UI forms inside `src/features/auth/`.
- [X] **Step 2.3:** Connect forms to `src/app/(auth)/login` and `register` pages.
- [X] **Step 2.4:** Implement and verify the Next.js 16 route guard in `src/proxy.ts` for `/learn`, `/workspace`, and `/admin/*`; confirm anonymous requests redirect to login and non-admins cannot access admin routes.

#### [PHASE 3] Core Feature Development (Repeat per Feature)
- [X] **Step 3.1 (`rust-runner`):** Build `src/lib/rust-runner.ts` (HTTP client to Rust Playground API) with a 12-second `AbortController` timeout & compiler `stdout`/`stderr` parsing.
- [X] **Step 3.2 (`curriculum` & `progress`):** Build curriculum & progress read queries scoped to `userId` (`get-courses-with-progress.ts`, `get-lesson-by-slug.ts`, `get-user-stats.ts`, `get-recent-submissions.ts`) and roadmap UI components.
- [X] **Step 3.3 (`workspace` backend):** Build workspace actions (`run-rust-code.ts`, `submit-lesson-solution.ts`, `save-draft-code.ts`, `reset-lesson-code.ts`) with XP & daily streak calculation.
- [X] **Step 3.4 (`workspace` frontend):** Build 3-Pane Workspace UI (`instruction-pane`, `rust-monaco-editor`, `terminal-output-pane`, `hint-drawer`) using `react-resizable-panels`.
- [X] **Step 3.5 (`admin-studio`):** Build `admin-studio` CMS (`create-course.ts`, `upsert-lesson.ts`, `delete-lesson.ts`, `get-admin-curriculum.ts`) to create/manage courses, modules, and test cases.
- [X] **Step 3.6 (`Rust Fundamentals challenge flow`):** Seed the published Rust Fundamentals course with 12 beginner `fn main()` exercises and publish Rust Beyond Basics with the remaining 64 lessons, preserving lesson records and learner progress.
  - [X] **Step 3.6.1 (Explicit challenge specs):** Replace generated formulas with explicit, topic-specific specs (`prisma/challenge-specs/`) and verify all 76 authored solutions: beginner programs against expected stdout, later lessons against their Rust test harnesses.
  - [X] **Step 3.6.2 (Beginner output validation):** Add private lesson `expectedOutput` grading to submissions, exact stdout checks, admin editing support, and output comparison tests; keep expected answers out of learner queries.
  - [X] **Step 3.6.3 (100 Rust Practice Exercises pilot):** Add a separate published practice course to the existing catalog with the first five `fn main()` exercises, expected-stdout validation, and a repeatable Rust Playground verification script.

#### [PHASE 4] Resilience, UX Polish & Local Build Verification
- [X] **Step 4.1:** Add `loading.tsx` (skeleton loaders) and `error.tsx` for `/learn` and `/workspace`.
- [X] **Step 4.2:** Add keyboard shortcuts in workspace (`Ctrl+Enter` to Run, `Ctrl+Shift+Enter` to Submit).
- [X] **Step 4.3:** Connect toast notifications (`sonner`) & confetti (`canvas-confetti`) when user passes lesson test cases.
- [X] **Step 4.4:** Verify end-to-end flow at `http://localhost:3000` (Register $\rightarrow$ Learn $\rightarrow$ Run $\rightarrow$ Submit $\rightarrow$ XP increases). *Verified with Playwright: register -> workspace -> Run -> Submit passed -> XP 10 on `/learn`; admin course/module/lesson creation also passed. Test data cleaned up.*
- [X] **Step 4.5:** Run `npx tsc --noEmit` and `npm run build` locally to ensure zero errors.
- [X] **Step 4.6:** Add baseline Prisma migrations, a database health route, repository quality scripts, security headers, and Playwright smoke tests.
- [X] **Step 4.7:** Add GitHub Actions CI for Prisma generation, typecheck, lint, unit tests, production build, fresh migration/seed validation, and Chromium smoke tests.
- [X] **Step 4.8:** Move cross-feature contracts to shared types, keep route handlers away from direct Prisma access, and add architectural regression tests for feature boundaries and transactional completion flows.

---

### TRACK B: Production Deployment Roadmap (Deferred — Execute When Ready to Go Live)
*Skip this section during local development. Execute only when Track A is complete and ready to deploy to Vercel + Neon PostgreSQL.*

#### [PHASE 5] Neon PostgreSQL Migration & Vercel Deployment
- [X] **Step 5.1 (PostgreSQL schema):** Keep SQLite for local development and CI; add a separate PostgreSQL Prisma schema and provider-specific migration history for production.
- [X] **Step 5.2 (Migration baseline):** Generate the initial PostgreSQL migration from the current Prisma schema. Production changes must use `prisma migrate deploy`; do not use `prisma db push`.
- [ ] **Step 5.3 (Serverless Timeout):** Add `export const maxDuration = 30;` to `src/app/(dashboard)/workspace/[lessonSlug]/page.tsx` so Vercel does not time out while awaiting Rust Playground API compilation.
- [X] **Step 5.4 (CI/CD workflow):** Deploy to Vercel from GitHub Actions after CI/E2E passes on `main`; apply PostgreSQL migrations before deploying.
- [ ] **Step 5.5 (Neon/Vercel setup and first deploy):** Configure pooled `DATABASE_URL` and direct `DIRECT_URL` in Vercel; configure `PRODUCTION_DATABASE_URL` (direct), Vercel credentials, and required app environment variables in GitHub/Vercel. Run the initial migrations, seed Neon once, and verify the production deployment.