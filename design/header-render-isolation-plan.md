# Persistent Site Header Across Navigation — Technical Plan

## Goal

Keep one shared site header mounted while navigating among learner and public content routes, including `/paths` to `/cheatsheet`, `/syllabus`, and `/glossary`. Only the small client-side navigation controls should update their active state or mobile-menu state. Preserve route URLs, learner auth gates, footer behavior, accessibility, and existing account actions.

The implementation now uses a shared `(site)` route-group layout. The existing `(dashboard)` and `(public)` layouts are nested beneath it, so their page-specific content can change without replacing the shared `SiteHeader`.

## Navigation and rendering behavior

“Do not rerender everything” means pathname and mobile-menu state updates are localized to client navigation components. React may rerender these small components and reconcile the active-link classes/attributes; that is expected.

The app has a single root `src/app/layout.tsx`. `/paths` is now under `src/app/(site)/(dashboard)`, while `/cheatsheet`, `/syllabus`, and `/glossary` are under `src/app/(site)/(public)`. Their route-group layouts may switch, but the common `src/app/(site)/layout.tsx` and its `SiteHeader` remain shared. Auth and workspace route groups remain outside `(site)`.

## Current implementation

- The prior learner and public headers were separate, route-group-owned components. Cross-group navigation therefore replaced the header as well as the page.
- `src/components/layout/primary-nav-items.ts` is the shared static navigation source: Learn, Courses, Paths, Cheatsheet, Syllabus, Glossary.
- `src/app/(site)/layout.tsx` is now the shared Server Component. It obtains the cached session, loads header stats when signed in, and renders one `SiteHeader`.
- `src/app/(site)/(dashboard)/layout.tsx` retains the learner auth gate and email-verification banner but no longer renders a second header.
- `src/app/(site)/(public)/layout.tsx` retains the public main landmark and footer but no longer renders a second header.
- The root `src/app/layout.tsx` remains unchanged. Auth and workspace pages keep their existing separate layout behavior.

## Recommended component boundaries

Use one Server Component shell in the shared `(site)` layout and keep pathname/menu interactions in small Client Components:

```text
RootLayout
└── SiteLayout (server; common ancestor of public and learner content)
    ├── SiteHeader (server; shared brand and auth-aware account controls)
    │   ├── PrimaryDesktopNavigation (client; usePathname only)
    │   └── SiteMobileNavigation (client; usePathname + Sheet open state)
    └── nested route-group layout and page
        ├── (dashboard): learner auth gate, verification banner, main
        └── (public): main and public footer
```

`SiteHeader` chooses the authenticated account cluster or guest sign-in/register actions from server-provided session data. The mobile menu uses the same shared links and displays account actions for signed-in users or public auth actions for guests. This keeps one header component and one mobile menu mounted across both nested route groups.

`SiteMobileNavigation` owns its `Sheet` state and closes on navigation. A menu toggle should update that client island only. A route change updates the desktop/mobile navigation islands' active links, while the shared server-rendered brand/account shell stays in the common layout.

Do not add `React.memo` as the primary fix. First remove hooks from the large shells and establish the component boundaries; memoization is unnecessary unless profiling later demonstrates a remaining avoidable rerender.

## Technical implementation map

| File | Current role | Planned change |
| --- | --- | --- |
| `src/components/layout/primary-nav-items.ts` | Shared ordered list of six primary links. | Keep this module static and free of `"use client"`. If the active-route predicate remains duplicated, add one small pure helper here; do not put React hooks in this module. |
| `src/app/(site)/layout.tsx` (new) | Shared Server Component ancestor for main public and learner routes. | Fetch the request session once, fetch learner header stats only when signed in, render `SiteHeader`, and keep the shared outer shell/skip link here. Export `instant = false`. |
| `src/lib/get-current-session.ts` (new) | No shared request-cached session helper existed. | Wrap `auth.api.getSession({ headers: await headers() })` in `React.cache` so nested route layouts can reuse the same result in one request. Do not share session data across requests. |
| `src/components/layout/site-header.tsx` (new; replaces old separate header shells) | Public and learner headers were separate. | Render one server header with shared brand/nav, learner stats/profile/admin/sign-out when authenticated, and public sign-in/register CTAs for guests. Keep all route-dependent state out of this shell. |
| `src/components/layout/site-mobile-navigation.tsx` (new; replaces separate mobile menus) | Public and learner menus were separate. | Render one `Sheet`, use the current route for active links, and show authenticated account actions or guest CTA based on minimal serialized props. Keep `useState` inside this component. |
| `src/components/layout/primary-desktop-navigation.tsx` | Client component for desktop tabs. | Keep it as the only desktop tab component using `usePathname()`. It maps `PRIMARY_NAV_ITEMS`, accepts an accessible nav label, applies active styles, and sets `aria-current`. |
| `src/app/(site)/(dashboard)/layout.tsx` | Nested learner layout with auth/session checks and header stats. | Preserve auth redirect and verification banner. Remove duplicate header, skip link, and header-stat query; render only banner and the learner `<main>`. Reuse `getCurrentSession()`. |
| `src/app/(site)/(public)/layout.tsx` | Nested public layout with header/footer/session. | Preserve public `<main>` and footer. Remove duplicate header and skip link; reuse `getCurrentSession()` to choose the footer auth link. |
| `src/app/layout.tsx` | Root HTML/body layout shared by the app. | Leave unchanged; do not put request-dependent auth/session work at the root. |
| `src/components/layout/primary-nav-items.test.ts` | Tests the shared navigation order. | Keep the ordered-list regression test. Add component/helper tests only for new active-link behavior; do not test render counts as a substitute for profiling. |
| `src/components/layout/primary-desktop-navigation.test.tsx` | Tests the desktop navigation island. | Verify active `aria-current`, active styling, accessible nav label, parent-route matching, and shared item order. |
| `src/components/layout/mobile-navigation.test.tsx` | Tests the shared mobile menu trigger. | Verify guest and signed-in initial states and accessible trigger state. Add interaction tests for opening/closing only if the existing test setup supports them without adding dependencies. |
| `e2e/smoke.spec.ts` | Playwright smoke tests. | Verify the same header DOM node persists while navigating among public reference tabs. If a valid authenticated test fixture is available, also cover `/paths` to `/cheatsheet`; do not create persistent test users in the developer database. |

### Data and state boundaries

- Keep authentication and Prisma reads in Server Components. Never fetch session, XP, streak, or roles from the client navigation components.
- Keep `getCurrentSession()` request-scoped with `React.cache`; do not use a cross-request cache for session data.
- Load `getUserHeaderStats()` in the shared `(site)` layout for authenticated users so the same header can retain learner stats on every main-site route.
- `usePathname()` belongs only in navigation client components where it is needed to update the active tab.
- `useState()` for `Sheet` open/close belongs only in the matching mobile-navigation component.
- Keep route links as `next/link`; do not add `window.location`, a page refresh, or a pathname key to the header.
- Preserve the shared `PRIMARY_NAV_ITEMS` source and all current hrefs/order.
- Keep `logout` as the existing server action; do not create a replacement action.
- Props crossing Server/Client boundaries must be serializable. Do not pass database models, headers, or session objects when a minimal name/role/stats object is sufficient.

## Ordered implementation tasks

### Task 1 — Keep all main-site destinations under one shared layout

1. Move the existing `(dashboard)` and `(public)` route groups beneath `(site)` without changing their URL paths.
2. Keep one shared `src/app/(site)/layout.tsx` above both groups. It owns the shared shell, skip link, and `SiteHeader`.
3. Keep the learner auth redirect and verification banner in the nested dashboard layout; keep the public footer in the nested public layout.
4. Do not move auth or workspace pages into `(site)`.

### Task 2 — Share auth/session data safely

1. Add `getCurrentSession()` using `React.cache` around the existing Better Auth session lookup so nested layouts reuse one result per request.
2. Load header stats in the shared layout only when a session exists.
3. Pass only the header's name/role/stats to `SiteHeader`; never pass the full session or headers to client components.
4. Keep page-level and action-level authorization checks unchanged.

### Task 3 — Render one auth-aware header

1. Replace the separate public/learner header shells with one server-rendered `SiteHeader`.
2. Use the existing `PrimaryDesktopNavigation` client island and the same `PRIMARY_NAV_ITEMS`.
3. Use one mobile `Sheet` that shows learner account actions for signed-in users and public auth actions for guests.
4. Preserve accessible labels, active route indication, keyboard behavior, and existing responsive breakpoints.
5. Do not add a pathname key, full-page reload, `React.memo` blanket, or new state library.

### Task 4 — Verify persistent rendering

1. Run the focused nav tests and targeted lint, typecheck, and `git diff --check`.
2. Run the production build to regenerate route types and detect Next.js route collisions.
3. Add a browser test that captures the shared header element and verifies it remains the same DOM node while navigating the public reference tabs.
4. If a safe authenticated test fixture exists, also verify `/paths` to `/cheatsheet`; never create persistent test users in a developer database.
5. Confirm that page content and nested route layouts may change while the shared header remains mounted. Treat auth/workspace transitions as out of scope.

## Acceptance criteria

- `/paths`, `/cheatsheet`, `/syllabus`, and `/glossary` share the same `(site)` parent layout and one `SiteHeader`.
- Client navigation across those routes does not replace the shared header DOM node.
- `SiteHeader` is a Server Component; only desktop/mobile navigation controls use client hooks.
- All six links still use `PRIMARY_NAV_ITEMS` in the same order in desktop and mobile navigation.
- Active styles and `aria-current` update correctly after navigation.
- Guest sign-in/register actions and authenticated learner stats/profile/admin/sign-out actions remain available.
- Learner route protection and email-verification banner remain intact; public footer remains on public routes.
- Session and stats reads remain server-side and session memoization is request-scoped.
- No extra database call is introduced for repeated session lookups within the same request.
- No new dependency, global client provider, design redesign, or workspace-header change is introduced.

## Out of scope

- Moving auth and workspace route groups under `(site)`.
- Changing public page content or redesigning the public/account header beyond the unified shared header behavior.
- Changing navigation order, styling, menu content, auth behavior, route protection, or workspace navigation.
- Adding `React.memo`, a global state library, render counters, or other optimization machinery without profiler evidence.
