# KaratRust

KaratRust is an interactive Rust learning platform built with Next.js App Router, React, Prisma, Better Auth, Monaco, and the Rust Playground.

It includes published courses and learning paths, coding/article/quiz lessons, server-verified submissions, XP, streaks, achievements, learner profiles, and an admin curriculum studio.

## Requirements

- Node.js 20+
- npm
- SQLite for local development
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

## Database workflow

Prisma migrations are the source of truth:

```bash
npm run db:migrate
npm run db:deploy
npm run db:seed
npm run db:seed:badges
```

`db:seed` is additive: it creates missing seed courses, modules, and lessons but leaves existing rows untouched, so curriculum edited in the admin studio is preserved. Use `npm run db:seed:sync` only when you intentionally want to overwrite existing seed records with the checked-in content.

Do not commit `prisma/dev.db`. Use PostgreSQL and a managed migration workflow for production.

## Quality checks

```bash
npm run check
npm run build
npm run test:e2e
```

GitHub Actions runs typecheck, lint, unit tests, production build, and Playwright smoke coverage for pushes and pull requests.

After those checks pass on `main`, GitHub Actions deploys the production build to Vercel, applies pending PostgreSQL migrations, and additively seeds missing curriculum and badges. Configure these GitHub Actions secrets before merging to `main`: `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`, and `PRODUCTION_DATABASE_URL` (the direct/unpooled PostgreSQL connection string). Configure `DATABASE_URL` (the pooled Neon URL), `DIRECT_URL` (the direct Neon URL), `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `RUST_RUNNER_URL`, and `RUST_RUNNER_WS_URL` in the Vercel project settings. Production builds run on Vercel (not via `vercel build` in GitHub Actions) so Secret/Sensitive environment variables are decrypted for the build; `vercel pull` in CI only links the project. The `production` GitHub environment can be configured with deployment protection rules or environment-scoped secrets. `vercel.json` disables Vercel's automatic Git deployment for `main` to prevent duplicate production deployments; Git-based deployments for other branches remain enabled.

Local development and CI keep using `prisma/schema.prisma` with SQLite. Production uses `prisma/postgres/schema.prisma` and its separate PostgreSQL migration history; use `npm run db:migrate:postgres` to create PostgreSQL migrations and `npm run db:seed:postgres` to seed Neon manually when needed. The deploy workflow runs the additive seed automatically.

## Key commands

- `npm run dev` - start the development server
- `npm run typecheck` - run strict TypeScript checking
- `npm run lint` - run ESLint
- `npm run test:run` - run Vitest once
- `npm run test:e2e` - run Playwright
- `npm run build` - create a production build
- `npm run start` - serve the production build
