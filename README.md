# KaratRust

KaratRust is an interactive Rust learning platform built with Next.js App Router, React, Prisma, Better Auth, Monaco, and the Rust Playground.

It includes published courses and learning paths, coding/article/quiz lessons, server-verified submissions, XP, streaks, achievements, learner profiles, and an admin curriculum studio.

## Seeded content

A fresh database contains four published courses and one learning path:

- **Rust Fundamentals** and **Rust Beyond Basics** — 76 coding challenges across 10 modules, from printing and variables through ownership, traits, smart pointers, concurrency, and advanced Rust.
- **Rust Concept Guides** — 10 article lessons and 5 checkpoint quizzes (25 questions) covering the concepts behind the coding challenges.
- **100 Rust Practice Exercises** — 100 output-checked exercises split into eight themed modules.
- **Rust Developer** learning path — the ordered route through Rust Fundamentals, Rust Concept Guides, and Rust Beyond Basics.

The first 12 Rust Fundamentals lessons are in English, matching the rest of the curriculum. Admins can create, reorder, publish, and delete learning paths from `/admin/paths`.

## Requirements

- Node.js 20+
- npm
- SQLite for the automated test/CI workflow, or a Neon development branch for the local app
- A Rust Playground-compatible HTTP/WebSocket runner

## Setup

```bash
npm install
cp .env.example .env
npm run db:deploy
npm run db:seed
npm run db:seed:badges
npm run dev
```

Open `http://localhost:3000`.

Required environment variables:

- `DATABASE_URL`
- `BETTER_AUTH_SECRET`
- `BETTER_AUTH_URL`
- `RUST_RUNNER_URL`
- `RUST_RUNNER_WS_URL`

Optional email and OAuth variables are documented in `.env.example`.

## Local development with Neon

For local app development against Neon, use a **dedicated Neon development branch**, not the production branch. The app connects to that branch directly, so no local-to-Neon synchronization is needed.

1. Put the development branch's pooled URL in `DATABASE_URL` and direct URL in `DIRECT_URL`.
2. Keep non-production local auth configuration in `.env.local`, at least:

   ```env
   BETTER_AUTH_URL="http://localhost:3000"
   ```

3. On a new/empty development branch, apply migrations and seed:

   ```bash
   npm run db:deploy:postgres
   npm run db:seed:postgres
   ```

   For a database seeded before the practice catalog was split into eight modules, also run `npm run db:normalize:practice` once.

4. Start the app:

   ```bash
   npm run dev:neon
   ```

`dev:neon` regenerates the PostgreSQL Prisma client and starts Next.js. `npm install` regenerates the SQLite client through `postinstall`, so run `npm run dev:neon` again after installing dependencies.

The generated Prisma client is provider-specific. The automated test suite and CI remain on SQLite. Stop the dev server, then run:

```bash
npm run check:sqlite
```

That switches to the SQLite client, runs typecheck/lint/unit tests, and restores the PostgreSQL client. Playwright E2E tests are still SQLite-targeted; run them in CI or after switching to the SQLite workflow manually. Do not run local seeds or migrations with the SQLite commands (`db:deploy`, `db:seed`) against Neon.

## Database workflow

Prisma migrations are the source of truth:

```bash
npm run db:migrate
npm run db:deploy
npm run db:seed
npm run db:seed:badges
```

`db:seed` is additive: it creates missing seed courses, modules, lessons, quiz questions, and learning paths but leaves existing rows untouched, so curriculum edited in the admin studio is preserved. Use `npm run db:seed:sync` only when you intentionally want to overwrite existing seed records with the checked-in content.

Databases created before the 100 practice exercises were split into eight themed modules need one structural normalization after seeding:

```bash
npm run db:normalize:practice
```

That command only moves the 100 seed-owned practice lessons and updates the eight seed-owned module records; it does not touch lesson content, learner progress, or XP. It is safe to run more than once. Fresh databases already seed the eight modules directly.

Do not commit `prisma/dev.db`. Use PostgreSQL and a managed migration workflow for production.

## Quality checks

```bash
npm run check
npm run build
npm run test:e2e
```

GitHub Actions runs typecheck, lint, unit tests, production build, and Playwright E2E coverage (including account creation) for pushes and pull requests.

After those checks pass on `main`, GitHub Actions deploys the production build to Vercel, applies pending PostgreSQL migrations, and additively seeds missing curriculum and badges. Configure these GitHub Actions secrets before merging to `main`: `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`, and `PRODUCTION_DATABASE_URL` (the direct/unpooled PostgreSQL connection string). Configure `DATABASE_URL` (the pooled Neon URL), `DIRECT_URL` (the direct Neon URL), `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `RUST_RUNNER_URL`, and `RUST_RUNNER_WS_URL` in the Vercel project settings. Production builds run on Vercel (not via `vercel build` in GitHub Actions) so Secret/Sensitive environment variables are decrypted for the build; `vercel pull` in CI only links the project. The `production` GitHub environment can be configured with deployment protection rules or environment-scoped secrets. `vercel.json` disables Vercel's automatic Git deployment for `main` to prevent duplicate production deployments; Git-based deployments for other branches remain enabled.

The automated test suite and CI use `prisma/schema.prisma` with SQLite. Local app development may use a Neon development branch, and production uses `prisma/postgres/schema.prisma` with its separate PostgreSQL migration history; use `npm run db:migrate:postgres` to create PostgreSQL migrations and `npm run db:seed:postgres` to seed Neon manually when needed. The deploy workflow runs the additive seed automatically.

## Key commands

- `npm run dev` - start the development server using the locally generated Prisma client
- `npm run dev:neon` - generate the PostgreSQL client and start the app on a Neon development branch
- `npm run check:sqlite` - run the quality gate with SQLite, then restore the PostgreSQL client
- `npm run check` - run typecheck, lint, and unit tests with the currently generated client
- `npm run typecheck` - run strict TypeScript checking
- `npm run lint` - run ESLint
- `npm run test:run` - run Vitest once
- `npm run test:e2e` - run Playwright
- `npm run db:normalize:practice` - move the 100 seeded practice lessons into their eight themed modules
- `npm run build` - create a production build
- `npm run start` - serve the production build
