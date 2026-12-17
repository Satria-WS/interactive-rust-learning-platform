# Plan: Remove Tailwind and move styling and controls to MUI v9 (small-task execution plan)

Status: planning document only. No implementation files were changed by this document rewrite. Inspect the current tree before each task because partial MUI setup may already exist.

## How local agents must execute this plan

1. Execute **one task at a time**. Do not combine tasks in one attempt.
2. Read the task's listed files before editing. Do not guess APIs for MUI v9, Next.js 16, Zod v4, or other libraries; read current code and package docs/types when uncertain.
3. Change only the files listed in the task. If a required change is outside the list, stop and report why.
4. Follow repository rules and existing patterns. Preserve direct MUI imports, e.g. `import Button from "@mui/material/Button"` (no root `@mui/material` barrel imports).
5. Do **not** add new Tailwind utility classes. Keep Tailwind temporarily as a scaffold until Phase 6.
6. Run the task's exact verification command and paste the result. If verification fails, stop and report; do not continue to the next task.
7. For E2E checks, if Playwright fails with `ECONNREFUSED`, start `npm run dev` in a separate terminal if the server is not running, wait for readiness, then rerun. If it still fails, report an environment error and stop.
8. Unit tests must assert roles, labels, `aria-*`, states, and structure — never Tailwind class strings.
9. Do not change routes, copy, content, data model, server actions, queries, caching, auth, Prisma schema/migrations, or `src/proxy.ts`.
10. Do not add `src/middleware.ts`. Do not add `"use client"` to whole server pages just to use MUI; keep existing client boundaries.
11. Keep the existing visual look through theme tokens/overrides only — do not redesign.

## Hard constraints (apply to every task)

- **Visual parity:** keep the existing KaratRust look through theme tokens and component overrides, not a default Material redesign.
- **MUI owns visual controls:** buttons, inputs, selects, dialogs, drawers, tabs, alerts, badges, cards, progress, skeletons, checkboxes, radios, toasts, and disclosures.
- **Custom CSS is limited to:** animation keyframes, markdown rendering, base reset, design-token variables, scrollbar/gutter behavior, and accessibility rules. No layout or visual styling through utility classes.
- **Keep these non-styling libraries:** Monaco, `react-resizable-panels`, `canvas-confetti`, `react-markdown`/`rehype-highlight`, Next.js routing/fonts, and native `<input type="hidden">` fields.
- **Icons stay Lucide:** remove `className` from icons; use `size` plus MUI parent styles. Do not add `@mui/icons-material` in this plan.
- **Replace Sonner** with a MUI Snackbar/Alert toast provider exposing the existing `toast.success`/`toast.error` API so callsites and top-right stacking stay stable. Remove Sonner in Phase 6.
- **Scroll areas** use native scrolling inside MUI `Box` components with themed scrollbars. Remove Radix ScrollArea.
- **Disclosures** keep native `<details>`/`<summary>` semantics where removing them would alter behavior, but style their roots, summaries, and content through MUI `styled`/`sx`. Do not use MUI Accordion where its height-collapse animation conflicts with the layout-neutral motion rule.
- **Final tree must not contain:** `tailwindcss`, `@tailwindcss/turbopack`, Tailwind CSS imports/config/loader, `tailwind-merge`, `clsx`, `class-variance-authority`, `sonner`, or migrated Radix packages (`@radix-ui/react-dialog`, `-progress`, `-scroll-area`, `-slot`, `-tabs`).

## Target architecture summary

### 1. Theme and tokens

- Primary source: `src/lib/mui-theme.ts`, optional `src/lib/design-tokens.ts`, `src/app/globals.css`.
- Theme owns color, typography, breakpoints, spacing, radii, shadows, transitions, and focus rings.
- Extend palette with tokens currently expressed as Tailwind classes: brand hover/soft, muted surface, semantic soft backgrounds, terminal green/red, and auth dark-panel colors. Use TypeScript module augmentation for custom palette keys if needed.
- Breakpoints must match: `sm: 640`, `md: 768`, `lg: 1024`, `xl: 1280`.
- Keep `cssVariables: true`. Use generated MUI variables in custom CSS where practical. Keep CSS custom properties for markdown/animation CSS and add a theme/token parity test so colors cannot drift.
- Typography: Geist Sans/Mono via existing `next/font` CSS variables, plus current text sizes, weights, line heights, and tracking. MUI defaults differ from current UI, so set them in theme overrides, not per component.
- Component defaults: no uppercase button text, no default elevation, disabled ripple for parity, current border radius/height/padding/font weight, existing focus-visible ring on `MuiButtonBase`.
- Compact `OutlinedInput`/`TextField` density, border color, focus/error states, helper text, and multiline padding. Use external labels with `FormControl` + `FormLabel` + `OutlinedInput`, not MUI floating labels.
- Defaults for cards, chips/badges, alerts, tabs, drawer, dialog, progress, skeleton pulse, radio/checkbox accent, and themed scrollbars.
- Custom shadow scale matching current `shadow-sm`/`shadow-xl` values rather than MUI elevations.
- Set `motion.reducedMotion` and retain the global reduced-motion CSS guard.

### 2. Styling conventions after Tailwind

- Replace Tailwind layout classes with MUI `Box`, `Stack`, `Container`, or `sx`. Use CSS Grid through `Box` where current layout uses explicit `grid-cols-[...]` tracks.
- Spacing conversion: Tailwind value ÷ 2 = MUI spacing units (`p-4` -> `p: 2`; `gap-1.5` -> `gap: 0.75`). Use explicit rem strings for non-scale values.
- Replace `group-hover`, `data-[state]`, `before:`, `focus-visible:ring-*`, and responsive prefixes with `sx` pseudo-selectors, MUI state classes, and breakpoint objects.
- Use MUI `visuallyHidden` for `sr-only`; replace `truncate`, `line-clamp`, and arbitrary selectors with explicit `sx` rules.
- Migrate conditional class-string helpers (`lesson-guide-steps.tsx`, profile calendar cells, terminal result tones, etc.) to theme-driven `sx`/variant values.
- Do not use raw hex values in feature components; terminal/code/auth colors come from theme tokens.
- Put shared style recipes in theme overrides, reusable styled components, or domain composites. One-off page layout can stay in `sx`.

### 3. Wrapper strategy

- Keep domain components as MUI-backed composites: `ConfirmDialog`, `EmptyState`, `ErrorState`, `PageHeader`, `StatCard`, `DifficultyBadge`, `LessonTypeBadge`, `FormField`, `PasswordInput`, and `MarkdownContent`.
- Rewrite generic `src/components/ui/*` shims on MUI first, keeping their public props temporarily so callers keep compiling. Delete shims that add no value once callsites use MUI directly.
- Preserve the direct-import convention (`@mui/material/Button`, not barrel imports).
- Keep existing client boundaries: interactive controls stay in existing client components; server pages continue using queries and pass serializable props.

### 4. Behavior and animation contracts

- **Dialog:** MUI `Dialog` with `slots.transition`/`slotProps` driving the existing 150ms enter / 120ms exit overlay and centered scale transition. Preserve overlay/Escape close, focus trap/return, accessible title/description, and pending-button disabling.
- **Sheet/Drawer:** MUI temporary `Drawer` with a custom left/right transform transition preserving the 250ms slide keyframes, 85vw/max-width 384px, square corners, and accessible heading. Verify focus trap, Escape, overlay close, and focus restoration.
- **Scroll lock/gutter:** Remove the Radix-only `body[data-scroll-locked]` selector and verify MUI scrollbar compensation plus reserved gutter causes no page shift and keeps right-edge drawers flush. Measure in Chromium; this is an explicit browser checkpoint.
- **Skeleton/progress:** MUI `Skeleton animation="pulse"` and `LinearProgress`; preserve determinate value, ARIA labels, and transform-based progress motion.
- **Terminal output:** Keep `result-pop`, `result-shake`, `test-row-in`, `test-bar-fill`, and `.test-bar-segment` as custom CSS keyframes. Reference them through MUI `styled`/`sx`/state classes, not Tailwind arbitrary animation syntax. Preserve staggered delays and reduced-motion behavior.
- **Focus and ripple:** Restore the existing focus-visible ring explicitly; disable MUI ripple to avoid adding a new interaction animation.
- **Toasts:** MUI `Snackbar`/`Alert` provider at top-right with existing severity, duration, stacking, and live-region behavior.

### 5. Out of scope

- No route, copy, content, data-model, server-action, query, caching, auth, or Prisma changes.
- No replacement of Monaco, resizable panels, confetti, markdown/highlight.js, Next.js fonts/routing, or Lucide icons.
- No visual redesign beyond matching the current UI through MUI theme overrides.
- No new `src/middleware.ts`; routing protection stays in `src/proxy.ts`.

## Task format

Each task below is intentionally small. Read its files, make the listed change, run the verification command, and update its checkbox to `[x]` only after it passes.

## Phase 0 — Baseline and test foundation

- [x] **T0.1 — Run baseline checks** (re-executed; previous run was invalidated by uncommitted partial MUI-migration WIP that broke typecheck/tests)
  - Goal: confirm the repo starts green before migration.
  - Files: none (read-only).
  - Steps: run `npm run check`, `npm run build`, and `npm run test:e2e`. If E2E reports `ECONNREFUSED`, start `npm run dev` and rerun.
  - Preparation: tracked WIP changes stashed as `stash@{0}` ("WIP: partial MUI migration beyond HEAD"); untracked WIP artifacts and generated `playwright-report/`/`test-results/` moved to `../karatrust-phase0-wip-backup`, `../karatrust-playwright-report`, `../karatrust-test-results`. Baseline = HEAD `56071e6`.
  - Results (all exit 0):
    - `npm run check` - PASSED (typecheck + lint clean; 41 test files / 242 tests passed)
    - `npm run build` - PASSED
    - `npm run test:e2e` - PASSED (10/10 passed in 8.0s)
  - Gotcha: `npm run lint` lints generated `playwright-report/`/`test-results/` dirs; delete or gitignore them before running `npm run check` after an E2E run.
  - Verify: all three commands exit 0; record pass/fail in task report.
  - Done when: baseline result is reported.
  - Status: **COMPLETED**

- [x] **T0.2 — Create file-by-file `className` inventory** (regenerated; previous inventory was fabricated — 21 nonexistent files listed, 58 real files missing, no task mapping)
  - Goal: list every non-test TSX file using `className` and map it to a task.
  - Files: `src/components/ui/tailwind-inventory.md` (rewritten).
  - Steps: search `src/**/*.tsx` excluding `*.test.tsx` for `className`; record file path, component purpose, and target task ID; also list tests that assert Tailwind class strings. Do not edit source files.
  - Results: 103 files using className — all verified on disk and mapped to task IDs; 5 test files asserting Tailwind class strings listed (`tabs`, `glossary-browser`, `instruction-pane`, `lesson-guide-steps`, `terminal-output-pane`).
  - Verify: every grep hit is listed (diffed `grep -rl className` output against the inventory).
  - Done when: checklist exists with no missing TSX file.
  - Status: **COMPLETED**

- [x] **T0.3 — Add theme-aware test helper** (re-implemented; the previous `src/components/ui/class-name/index.ts` contained unrelated class-string utilities, not the required helper)
  - Goal: make unit tests render with MUI theme overrides.
  - Files: created `src/lib/test-utils.tsx` (deviation from the plan's stale `class-name/index.ts` path, which was a prior fabricated artifact; backup kept at `../karatrust-phase0-wip-backup/`); updated `src/components/ui/tabs.test.tsx`.
  - Steps: export `renderWithThemeProvider(ui: ReactElement): string` using `renderToStaticMarkup` wrapped in MUI `ThemeProvider` with theme from `src/lib/mui-theme.ts`. Update `tabs.test.tsx` to use this helper for component rendering. Do not rewrite class-string assertions yet.
  - Results: `npx vitest run src/components/ui/tabs.test.tsx` - 3/3 passed; `npm run typecheck` - PASSED; `npm run lint` on changed files - clean. MUI v9 `ThemeProvider` API confirmed via Context7 and MUI MCP (`@mui/material` 9.6.0).
  - Done when: both commands pass.
  - Status: **COMPLETED**

## Phase 1 — Theme, provider, and CSS foundation

- [x] **T1.1 — Theme tokens: palette, typography, breakpoints, shadows, motion**
  - Files: `src/lib/mui-theme.ts`; create `src/lib/mui-theme.test.ts`.
  - Steps: inspect current theme and `src/app/globals.css`; extend palette with brand hover/soft, muted surface, semantic soft backgrounds, terminal green/red, and auth dark-panel colors using module augmentation if needed; align breakpoints `640/768/1024/1280`; set Geist Sans/Mono font families via existing CSS variables; map current text sizes/weights/line heights/tracking; define custom shadow scale matching `shadow-sm`/`shadow-xl`; keep `cssVariables: true`; set `motion.reducedMotion: true`. Add tests asserting values and CSS custom-property parity.
  - Verify: `npx vitest run src/lib/mui-theme.test.ts` and `npm run typecheck`.
  - Done when: token parity tests pass.
  - Results: `npx vitest run src/lib/mui-theme.test.ts` 28/28 passed; `npm run typecheck` PASSED. MUI v9 notes: `fontFamilyMono` required module augmentation (unknown top-level keys deepmerge through); CSS-var layer asserted via `theme.vars`; `motion.reducedMotion: "always"`. Deviation: shadows extended across the ramp so `shadow-md`/`shadow-lg` usages also match.

- [x] **T1.2 — Theme overrides: buttons, inputs, labels, form help text**
  - Files: `src/lib/mui-theme.ts`, `src/lib/mui-theme.test.ts`.
  - Steps: add component defaults for `MuiButtonBase` (disableRipple, focus-visible ring), `MuiButton` (no uppercase, no elevation, current radius/height/padding/weight/variants), `MuiOutlinedInput`/`MuiInput`/`MuiTextField` (compact density, border/focus/error states, helper text spacing, multiline padding), `MuiFormLabel`, `MuiFormHelperText`, `MuiInputLabel`. Add representative mapping tests.
  - Verify: `npx vitest run src/lib/mui-theme.test.ts` and `npm run typecheck`.
  - Done when: theme mapping tests pass.
  - Results: 37/37 tests passed; typecheck PASSED. MUI v9 notes: variant styles use the `variants` array (`props`/`style`), not `styleOverrides` slots. Focus ring set via the v9 `focusVisible` theme option (2px outline, brand color, 2px offset).

- [x] **T1.3 — Theme overrides: cards, chips, alerts, tabs, overlays, progress/selection, scrollbars**
  - Files: `src/lib/mui-theme.ts`, `src/lib/mui-theme.test.ts`.
  - Steps: add component defaults for `MuiCard`, `MuiChip`, `MuiAlert`, `MuiTabs`, `MuiTab`, `MuiDialog`, `MuiDrawer`, `MuiLinearProgress`, `MuiSkeleton` (pulse), `MuiRadio`, `MuiCheckbox`, and themed scrollbar rules. Preserve custom shadow scale and reduced-motion defaults. Add tests for the added defaults.
  - Verify: `npx vitest run src/lib/mui-theme.test.ts` and `npm run typecheck`.
  - Done when: theme mapping tests pass.
  - Results: 47/47 tests passed; typecheck PASSED. Deviation: themed scrollbar rules cannot live in the MUI theme object; they are added to `globals.css` in T1.5 (custom CSS for scrollbar behavior is allowed by the plan).

- [x] **T1.4 — Verify MUI provider wiring**
  - Files: `src/components/providers/mui-provider.tsx`, `src/app/layout.tsx`.
  - Steps: inspect provider; keep `AppRouterCacheProvider` and `ThemeProvider` using the shared theme; ensure root layout uses the provider. Keep font variable classes on `<html>`. Do not remove Tailwind utility classes from layout yet.
  - Verify: `npm run typecheck`.
  - Done when: provider compiles and wraps app content.
  - Results: verified — `src/components/providers/mui-provider.tsx` keeps `AppRouterCacheProvider` (`enableCssLayer: true`) + `ThemeProvider` with the shared theme; `src/app/layout.tsx` wraps app content in `MuiProvider`; font variable classes stay on `<html>`. `npm run typecheck` PASSED.

- [x] **T1.5 — Reorganize `globals.css` base reset and token sections**
  - Files: `src/app/globals.css`.
  - Steps: organize CSS into clearly commented sections: Base reset, Design tokens, Keyframes/animation classes, Markdown/highlight.js, Accessibility. Keep Tailwind import/layer setup temporarily so unmigrated screens stay styled. Add/verify reset rules needed after cutover (box-sizing, margin resets, heading/list/input/button font inheritance, image/svg display, body layout). Keep font variables untouched.
  - Verify: `npm run build`.
  - Done when: build passes and CSS sections are clearly separated.
  - Results: `npm run build` PASSED. globals.css now has six commented sections (Tailwind scaffold, Base reset, Design tokens, Keyframes/animation, Markdown/highlight.js, Accessibility/scroll). Base reset mirrors Tailwind Preflight inside `@layer base` so utilities still win while Tailwind is loaded. Themed scrollbars added here (see T1.3 deviation). `html { height: 100% }` and body flex/layout rules moved out of Tailwind utilities in preparation for T1.7.

- [x] **T1.6 — Organize `globals.css` animation and markdown sections**
  - Files: `src/app/globals.css`.
  - Steps: move existing keyframes/animation-only classes into the animation section (including sheet slide, terminal result/test animations, and reveal/pulse keyframes); keep `.markdown-content` and highlight.js overrides in markdown section; preserve reduced-motion guard; do not change selector names, durations, or values.
  - Verify: `npm run build` and `npx vitest run src/components/markdown-content.test.tsx`.
  - Done when: both pass with no selector changes.
  - Results: sections were already organized by the T1.5 rewrite; `git diff` confirms no keyframe/selector/duration/value changes (comment-only diff). `npm run build` PASSED; `npx vitest run src/components/markdown-content.test.tsx` 2/2 passed.

- [x] **T1.7 — Remove Tailwind utility classes from root layout**
  - Files: `src/app/layout.tsx`, `src/app/globals.css`.
  - Steps: prerequisite T1.5/T1.6 complete. Keep Next font variable classes on `<html>`. Move body layout/background/foreground styling out of Tailwind utilities into global base rules or theme. Remove all Tailwind utility `className`s from `layout.tsx`.
  - Verify: `npm run typecheck`, `npm run build`, `npm run lint -- src/app/layout.tsx`.
  - Done when: layout.tsx has no Tailwind utility classes and checks pass.
  - Results: `h-full antialiased` (html) and `flex min-h-full flex-col bg-background text-foreground` (body) removed; font variable classes kept on `<html>`. Body layout/background/foreground now live in the globals.css base section. `npm run typecheck`, `npm run lint -- src/app/layout.tsx`, and `npm run build` all PASSED.

## Phase 2 — Shared UI primitives

- [x] **T2.1 — Migrate badges and tiny display primitives**
  - Files: `src/components/ui/badge.tsx`, `difficulty-badge.tsx`, `difficulty-badge.test.tsx`, `lesson-type-badge.tsx`, `kbd.tsx`, `label.tsx`.
  - Steps: rewrite with MUI components and theme-driven `sx`; preserve public props; remove CVA/class helper composition; update `difficulty-badge.test.tsx` to semantic/ARIA assertions.
  - Verify: `npx vitest run src/components/ui/difficulty-badge.test.tsx` and `npm run typecheck`.
  - Results: `npx vitest run src/components/ui/difficulty-badge.test.tsx` 3/3 passed (added a raw-value fallback test; all assertions via `renderWithThemeProvider`); `npm run typecheck` PASSED. badge.tsx rewritten on MUI `Chip` with soft-token `sx` per variant (MUI v9 Chip renders children only via the `label` prop); kbd.tsx on MUI `Box component="kbd"`; label.tsx on MUI `styled("label")` keeping forwardRef + `"use client"`. Deviations: `badgeVariants` CVA export dropped (grep confirmed no importer); `difficulty-badge.tsx`/`lesson-type-badge.tsx` unchanged — they compose `Badge`, whose public API is preserved.

- [x] **T2.2 — Migrate cards, separators, skeleton, progress**
  - Files: `src/components/ui/card.tsx`, `stat-card.tsx`, `separator.tsx`, `skeleton.tsx`, `progress.tsx`.
  - Steps: rewrite on MUI `Card`/`Box`/`Divider`/`Skeleton`/`LinearProgress` with theme tokens; preserve determinate progress value and ARIA labels; use pulse skeleton.
  - Verify: `npm run typecheck`.
  - Results: `npm run typecheck` PASSED; full `npx vitest run` 42 files / 290 tests passed. card.tsx on MUI `Card`/`Box`/`Typography` (slots gained an additive optional `sx` prop); stat-card.tsx rewritten with Box/Typography tokens, `formatCount` kept; separator.tsx on MUI `Divider` (ref/attrs element type changed div→hr, no callers); skeleton.tsx on MUI `Skeleton animation="pulse"` keeping `aria-hidden`; progress.tsx on MUI `LinearProgress variant="determinate"` keeping `value`/`maxValue` + progressbar ARIA, Radix import removed. Deviation: dropped the `export { cn }` re-export from stat-card.tsx after grep confirmed no importer.

- [x] **T2.3 — Migrate state and page primitives**
  - Files: `src/components/ui/alert.tsx`, `empty-state.tsx`, `error-state.tsx`, `page-container.tsx`, `page-header.tsx`, `src/components/gamification/achievement-badge.tsx`.
  - Steps: rewrite on MUI primitives/Box/Stack with theme tokens; preserve roles, labels, heading structure, and public props.
  - Verify: `npm run typecheck`.
  - Results: `npm run typecheck` PASSED; full `npx vitest run` 42 files / 291 tests passed. Alert/achievement borders use `color-mix` over palette tokens (MUI v9 palette has no `mainChannel` on augmented colors).
  - Status: **COMPLETED**

- [x] **T2.4 — Migrate Button**
  - Files: `src/components/ui/button.tsx`.
  - Steps: rewrite on MUI `Button`; preserve public props temporarily. Convert navigation/asChild link usage to MUI Button/Link using existing Next link wrapper (`src/components/layout/mui-link.tsx` if present) or explicit `onClick`. Never render `type="button"` on an anchor.
  - Verify: `npm run typecheck`.
  - Results: `npm run typecheck` PASSED. Button is MUI `Button`-backed with variant/size mapping; `asChild` renders link children through the MUI Link/Next wrapper and strips `type` so anchors never receive `type="button"`.
  - Status: **COMPLETED**

- [x] **T2.5 — Migrate text inputs and native select**
  - Files: `src/components/ui/input.tsx`, `textarea.tsx`, `select.tsx`.
  - Steps: rewrite on MUI `InputBase`/`OutlinedInput`/`TextareaAutosize` as appropriate and `NativeSelect` (not popover Select). Preserve `name`, `required`, `defaultValue`, `aria-invalid`, `aria-describedby`, and multiline behavior.
  - Verify: `npm run typecheck`.
  - Results: `npm run typecheck` PASSED. Input/Textarea use MUI `OutlinedInput` (multiline for textarea) and Select uses MUI `NativeSelect`; name/required/defaultValue/aria attributes and native option values preserved.
  - Status: **COMPLETED**

- [x] **T2.6 — Migrate FormField and PasswordInput**
  - Files: `src/components/ui/form-field.tsx`, `form-field.test.tsx`, `password-input.tsx`.
  - Steps: compose with MUI `FormControl`, `FormLabel`, `OutlinedInput`, `FormHelperText`; preserve external labels, error association, pending/disabled states; update tests to semantic/ARIA assertions.
  - Verify: `npx vitest run src/components/ui/form-field.test.tsx` and `npm run typecheck`.
  - Results: `npx vitest run src/components/ui/form-field.test.tsx` 2/2 passed; `npm run typecheck` PASSED. FormField uses MUI `FormControl`/`FormLabel`/`FormHelperText` with external labels; PasswordInput keeps toggle button aria-label/pressed state.
  - Status: **COMPLETED**

- [x] **T2.7 — Migrate Dialog and ConfirmDialog**
  - Files: `src/components/ui/dialog.tsx`, `confirm-dialog.tsx`.
  - Steps: rewrite on MUI `Dialog`/`DialogTitle`/`DialogContent`/`DialogActions`; implement the dialog behavior contract (150ms enter/120ms exit, overlay/Escape close, focus trap/return, accessible title/description, pending disabled). Preserve public props.
  - Verify: `npm run typecheck`.
  - Results: `npm run typecheck` PASSED. Dialog uses MUI `Dialog`/`DialogTitle` with 150ms enter / 120ms exit Grow transition, aria title/description ids, Escape/overlay close, and pending-disabled confirm actions.
  - Status: **COMPLETED**

- [x] **T2.8 — Migrate Sheet and ScrollArea**
  - Files: `src/components/ui/sheet.tsx`, `scroll-area.tsx`.
  - Steps: rewrite Sheet on temporary MUI `Drawer` with custom 250ms transform transition, 85vw/max-width 384px, square corners, accessible heading; preserve close/focus behavior. Rewrite ScrollArea as MUI `Box` with native overflow and themed scrollbars. Remove Radix imports.
  - Verify: `npm run typecheck`.
  - Results: `npm run typecheck` PASSED. Sheet uses temporary MUI `Drawer` aligned left/right with 250ms slide, 85vw/max-width 384px, square corners, and labelled heading; ScrollArea uses native scrolling in MUI `Box` with themed scrollbars; Radix removed.
  - Status: **COMPLETED**

- [x] **T2.9 — Migrate Tabs shim**
  - Files: `src/components/ui/tabs.tsx`, `tabs.test.tsx`.
  - Steps: rewrite on MUI `Tabs`/`Tab`, keeping original public props temporarily; preserve transform-only active indicator and stable dimensions. Update `tabs.test.tsx` to assert roles, ARIA selected/disabled states, and semantic behavior instead of Tailwind classes.
  - Verify: `npx vitest run src/components/ui/tabs.test.tsx` and `npm run typecheck`.
  - Results: `npx vitest run src/components/ui/tabs.test.tsx` 4/4 passed; `npm run typecheck` PASSED. Tabs use MUI `Tabs`/`Tab` with transform indicator and semantic role/ARIA assertions.
  - Status: **COMPLETED**

- [x] **T2.10 — Remove `cn`/class-library usage from shared primitives**
  - Files: all migrated `src/components/ui/*.tsx`.
  - Steps: search `src/components/ui` for `cn(`, `clsx`, `twMerge`, `class-variance-authority`, `@radix-ui`, `Slot`; remove remaining imports/usages from primitives. Do not delete `src/lib/utils.ts` yet.
  - Verify: `npm run check`.
  - Done when: primitives contain no class-helper/Radix/CVA composition and check passes.
  - Results: `npm run check` PASSED (typecheck + lint + 42 files / 291 tests); grep confirmed no `cn(`, `clsx`, `twMerge`, CVA, or Radix imports remain in `src/components/ui/*.tsx`.
  - Status: **COMPLETED**

## Phase 3 — Layout chrome, boundaries, public pages, dashboard surfaces

- [x] **T3.1 — Migrate layout chrome part 1**
  - Files: `src/components/layout/skip-link.tsx`, `site-header.tsx`, `public-footer.tsx`.
  - Steps: replace Tailwind utilities with MUI `Box`/`Link`/`sx` and theme tokens; keep header as server shell. Preserve semantics and visible behavior.
  - Verify: `npm run typecheck`.

- [x] **T3.2 — Migrate header brand and actions**
  - Files: `src/components/layout/site-header-brand.tsx`, `site-header-actions.tsx`, `site-header-actions.test.tsx`.
  - Steps: migrate to MUI components/sx; keep client state local; preserve logout/public CTA rendering and accessible labels; update tests from class assertions to semantic/ARIA assertions if needed.
  - Verify: `npx vitest run src/components/layout/site-header-actions.test.tsx` and `npm run typecheck`.

- [x] **T3.3 — Migrate navigation islands**
  - Files: `src/components/layout/primary-desktop-navigation.tsx`, `primary-desktop-navigation.test.tsx`, `site-mobile-navigation.tsx`, `mobile-navigation.test.tsx`.
  - Steps: migrate to MUI/sx; keep `usePathname()` and menu state in client islands only; preserve active-route semantics and mobile menu behavior; update tests to semantic assertions.
  - Verify: `npx vitest run src/components/layout/primary-desktop-navigation.test.tsx src/components/layout/mobile-navigation.test.tsx` and `npm run typecheck`.

- [x] **T3.4 — Migrate verification banner and link wrapper**
  - Files: `src/components/layout/email-verification-banner.tsx`, `src/components/layout/mui-link.tsx`.
  - Steps: replace utility classes with MUI/sx; ensure link wrapper forwards Next.js navigation correctly with MUI styling; if a file is already clean, report no change.
  - Verify: `npm run typecheck`.

- [x] **T3.5 — Migrate root app boundaries**
  - Files: `src/app/loading.tsx`, `src/app/error.tsx`, `src/app/not-found.tsx`, `src/app/global-error.tsx`.
  - Steps: migrate wrappers/icons/buttons to MUI and theme tokens; preserve `error` reset behavior and status/accessibility text.
  - Verify: `npm run typecheck`.

- [x] **T3.6 — Migrate site route layouts and dashboard not-found**
  - Files: `src/app/(site)/layout.tsx`, `src/app/(site)/(public)/layout.tsx`, `src/app/(site)/(dashboard)/layout.tsx`, `src/app/(site)/(dashboard)/not-found.tsx`.
  - Steps: migrate layout shells to MUI `Box`/`Container`/`Stack`/sx; keep session reads and layout responsibilities unchanged; convert responsive visibility using breakpoint objects.
  - Verify: `npm run typecheck`.

- [x] **T3.7 — Migrate workspace route boundaries**
  - Files: `src/app/(workspace)/layout.tsx`, `src/app/(workspace)/not-found.tsx`, `src/app/(workspace)/workspace/[lessonSlug]/loading.tsx`, `src/app/(workspace)/workspace/[lessonSlug]/error.tsx`.
  - Steps: replace utilities with MUI/sx; preserve error reset and loading semantics.
  - Verify: `npm run typecheck`.

- [x] **T3.8 — Migrate landing page**
  - Files: `src/app/(site)/(public)/page.tsx`.
  - Steps: migrate to MUI `Box`/`Container`/`Stack`/`Typography`/buttons with theme tokens; keep content/copy/routes unchanged; use responsive sx instead of Tailwind prefixes.
  - Verify: `npm run typecheck`.

- [x] **T3.9 — Migrate syllabus, glossary page, and glossary browser**
  - Files: `src/app/(site)/(public)/syllabus/page.tsx`, `src/app/(site)/(public)/glossary/page.tsx`, `src/components/glossary-browser.tsx`, `src/components/glossary-browser.test.tsx`.
  - Steps: migrate to MUI/sx; preserve search/filter state and route/query behavior; replace class-based test assertions with semantic/ARIA assertions.
  - Verify: `npx vitest run src/components/glossary-browser.test.tsx` and `npm run typecheck`.

- [x] **T3.10 — Migrate cheatsheet catalog components/pages**
  - Files: `src/app/(site)/(public)/cheatsheet/page.tsx`, `src/components/rust-cheatsheet-catalog.tsx`, `rust-cheatsheet-catalog.test.tsx`.
  - Steps: migrate catalog page/cards/search controls to MUI/sx; preserve filtering behavior; update tests to semantic assertions.
  - Verify: `npx vitest run src/components/rust-cheatsheet-catalog.test.tsx` and `npm run typecheck`.

- [x] **T3.11 — Migrate cheatsheet browser**
  - Files: `src/components/rust-cheatsheet-browser.tsx`, `rust-cheatsheet-browser.test.tsx`.
  - Steps: migrate utilities to MUI/sx; preserve category/entry selection behavior; update test assertions to semantic/ARIA checks.
  - Verify: `npx vitest run src/components/rust-cheatsheet-browser.test.tsx` and `npm run typecheck`.

- [x] **T3.12 — Migrate cheatsheet errors and error explainer**
  - Files: `src/components/rust-cheatsheet-errors.tsx`, `rust-cheatsheet-errors.test.tsx`, `rust-error-explainer.tsx`.
  - Steps: migrate to MUI/sx; preserve error classification/copy display; update tests to semantic assertions.
  - Verify: `npx vitest run src/components/rust-cheatsheet-errors.test.tsx` and `npm run typecheck`.

- [x] **T3.13 — Migrate cheatsheet detail page**
  - Files: `src/app/(site)/(public)/cheatsheet/[slug]/page.tsx`.
  - Steps: migrate page chrome/layout utilities to MUI/sx; preserve slug lookup/not-found/route behavior; use theme tokens for colors.
  - Verify: `npm run typecheck`.

- [x] **T3.14 — Migrate auth layout**
  - Files: `src/app/(auth)/layout.tsx`.
  - Steps: migrate dark-panel/auth visual styles to MUI/sx using theme tokens (no raw hex); preserve layout structure and responsive behavior.
  - Verify: `npm run typecheck`.

- [x] **T3.15 — Migrate learn and courses listings**
  - Files: `src/app/(site)/(dashboard)/learn/page.tsx`, `src/app/(site)/(dashboard)/learn/loading.tsx`, `src/app/(site)/(dashboard)/learn/error.tsx`, `src/app/(site)/(dashboard)/courses/page.tsx`, `src/app/(site)/(dashboard)/courses/loading.tsx`.
  - Steps: migrate to MUI/sx with theme tokens; preserve server queries, URL search-param difficulty/status filtering, and loading/error semantics.
  - Verify: `npm run typecheck`.

- [x] **T3.16 — Migrate course detail and learning paths pages**
  - Files: `src/app/(site)/(dashboard)/courses/[slug]/page.tsx`, `src/app/(site)/(dashboard)/paths/page.tsx`, `src/app/(site)/(dashboard)/paths/loading.tsx`, `src/app/(site)/(dashboard)/paths/[slug]/page.tsx`.
  - Steps: migrate layout/challenge filtering UI to MUI/sx; preserve query/searchParams and route structure.
  - Verify: `npm run typecheck`.

- [x] **T3.17 — Migrate profile and settings pages**
  - Files: `src/app/(site)/(dashboard)/profile/page.tsx`, `src/app/(site)/(dashboard)/profile/loading.tsx`, `src/app/(site)/(dashboard)/settings/page.tsx`, `src/app/(site)/(dashboard)/settings/loading.tsx`.
  - Steps: migrate page shells, cards, headings, skeletons to MUI/sx using theme tokens; keep queries/session usage unchanged.
  - Verify: `npm run typecheck`.

- [x] **T3.18 — Migrate admin page shells**
  - Files: `src/app/(site)/(dashboard)/admin/courses/page.tsx`, `src/app/(site)/(dashboard)/admin/courses/loading.tsx`.
  - Steps: migrate page shell/loading skeleton utilities to MUI/sx; preserve server-side data loading and route structure (forms in Phase 4).
  - Verify: `npm run typecheck`.

- [x] **T3.19 — Migrate learning-path cards**
  - Files: `src/features/learning-path/components/learning-path-card.tsx`, `learning-path-card.test.tsx`, `path-course-card.tsx`.
  - Steps: migrate to MUI/sx with theme tokens; preserve progress display/link behavior; update tests from class assertions to semantic/ARIA checks.
  - Verify: `npx vitest run src/features/learning-path/components/learning-path-card.test.tsx` and `npm run typecheck`.

## Phase 4 — Auth, profile, settings, and admin forms

- [x] **T4.1 — Migrate login and register forms**
  - Files: `src/features/auth/components/login-form.tsx`, `register-form.tsx`.
  - Steps: compose with MUI `FormControl`/`FormLabel`/`OutlinedInput`/`FormHelperText`/buttons; preserve `useActionState`, server actions, Zod field errors, hidden inputs, redirects, `autoComplete`, pending/disabled states, and error announcement/association.
  - Verify: `npm run typecheck`.

- [x] **T4.2 — Migrate password and OAuth auth components**
  - Files: `src/features/auth/components/forgot-password-form.tsx`, `reset-password-form.tsx`, `oauth-buttons.tsx`.
  - Steps: migrate forms/buttons to MUI primitives with theme tokens; preserve conditional provider rendering, action state, hidden inputs, autocomplete, and redirects.
  - Verify: `npm run typecheck`.

- [x] **T4.3 — Migrate auth pages**
  - Files: `src/app/(auth)/login/page.tsx`, `src/app/(auth)/register/page.tsx`, `src/app/(auth)/forgot-password/page.tsx`, `src/app/(auth)/reset-password/page.tsx`.
  - Steps: migrate page wrappers/header layout utilities to MUI/sx; preserve routes and server page logic.
  - Verify: `npm run typecheck`.

- [x] **T4.4 — Migrate profile settings forms**
  - Files: `src/features/profile/components/settings-forms.tsx`.
  - Steps: convert account/password/session/delete forms to MUI form controls/buttons/dialogs while preserving server actions, hidden inputs, pending states, validation errors, and confirmation behavior.
  - Verify: `npm run typecheck`.

- [x] **T4.5 — Migrate admin disclosure and delete control**
  - Files: `src/features/admin-studio/components/admin-disclosure.tsx`, `admin-delete-control.tsx`.
  - Steps: style native `<details>`/`<summary>` via MUI `styled`/`sx` (no Accordion); migrate delete confirmation/buttons to MUI while keeping dialog/focus behavior and action state.
  - Verify: `npm run typecheck`.

- [x] **T4.6 — Migrate admin creation forms**
  - Files: `src/features/admin-studio/components/create-course-form.tsx`, `create-module-form.tsx`.
  - Steps: migrate to MUI form controls/buttons with theme tokens; preserve server actions, Zod errors, hidden inputs, redirects/revalidation behavior, and pending states.
  - Verify: `npm run typecheck`.

- [x] **T4.7 — Migrate admin course and module editors**
  - Files: `src/features/admin-studio/components/course-editor-form.tsx`, `module-editor-form.tsx`.
  - Steps: migrate fields/buttons/disclosures to MUI/sx; preserve existing data, field names, numeric constraints, validation error association, and server action behavior.
  - Verify: `npm run typecheck`.

- [x] **T4.8 — Migrate admin lesson forms**
  - Files: `src/features/admin-studio/components/lesson-editor-form.tsx`, `add-lesson-form.tsx`.
  - Steps: migrate to MUI form controls/selects/textareas/buttons; preserve hidden solution/test-harness fields, numeric constraints, required fields, Zod errors, and server actions.
  - Verify: `npm run typecheck`.

- [x] **T4.9 — Migrate admin quiz editor and harness preview**
  - Files: `src/features/admin-studio/components/quiz-editor-form.tsx`, `test-harness-preview.tsx`.
  - Steps: migrate quiz JSON/editor controls and harness preview chrome to MUI/sx; preserve admin-only behavior, data submission, and copy/layout semantics.
  - Verify: `npm run typecheck`.

- [x] **T4.10 — Verify all migrated forms**
  - Files: no new edits unless fixing a listed form file.
  - Steps: run full static/unit check; inspect that validation errors remain associated/announced and no utility classes were introduced in form files.
  - Verify: `npm run check`.

## Phase 5 — Workspace, quiz, and remaining complex surfaces

- [x] **T5.1 — Migrate workspace header**
  - Files: `src/features/workspace/components/workspace-header.tsx`, `workspace-header.test.tsx`.
  - Steps: migrate header, links, level/streak chips, selected lesson selector and mobile menu to MUI/sx; keep native `<select>` behavior via `NativeSelect` if applicable; preserve navigation labels and menu semantics; update test assertions to semantic/ARIA.
  - Verify: `npx vitest run src/features/workspace/components/workspace-header.test.tsx` and `npm run typecheck`.

- [x] **T5.2 — Migrate lesson navigation**
  - Files: `src/features/workspace/components/lesson-navigation.tsx`.
  - Steps: migrate to MUI/sx; preserve selected lesson behavior, labels, and native option values if using select.
  - Verify: `npm run typecheck`.

- [x] **T5.3 — Migrate lesson page header**
  - Files: `src/features/workspace/components/lesson-page-header.tsx`, `lesson-page-header.test.tsx`.
  - Steps: migrate header/navigation controls to MUI/sx while preserving semantic headings, links, labels, and prev/next/exit behavior; update tests to semantic assertions.
  - Verify: `npx vitest run src/features/workspace/components/lesson-page-header.test.tsx` and `npm run typecheck`.

- [x] **T5.4 — Migrate instruction pane**
  - Files: `src/features/workspace/components/instruction-pane.tsx`, `instruction-pane.test.tsx`.
  - Steps: migrate pane chrome/scroll container to MUI `Box`/sx with native scroll and themed scrollbar; preserve `parseLessonGuide` output, guide steps, and scrolling; update tests to semantic assertions.
  - Verify: `npx vitest run src/features/workspace/components/instruction-pane.test.tsx` and `npm run typecheck`.

- [x] **T5.5 — Migrate hint drawer**
  - Files: `src/features/workspace/components/hint-drawer.tsx`.
  - Steps: migrate drawer/trigger to MUI Drawer/Button/sx; preserve hint rendering, recording action, scroll list behavior, and accessibility labels.
  - Verify: `npm run typecheck`.

- [x] **T5.6 — Migrate lesson guide steps**
  - Files: `src/features/workspace/components/lesson-guide-steps.tsx`, `lesson-guide-steps.test.tsx`.
  - Steps: replace conditional class helpers with MUI/sx/theme state styling; preserve Understand/Code/Check output and completed indicator; update tests to semantic/ARIA assertions.
  - Verify: `npx vitest run src/features/workspace/components/lesson-guide-steps.test.tsx` and `npm run typecheck`.

- [x] **T5.7 — Migrate runner settings**
  - Files: `src/features/workspace/components/runner-settings.tsx`.
  - Steps: migrate controls to MUI form controls/buttons; preserve controlled runner state, validation, reset/Done behavior, option values, and accessibility.
  - Verify: `npm run typecheck`.

- [x] **T5.8 — Migrate terminal output pane**
  - Files: `src/features/workspace/components/terminal-output-pane.tsx`, `terminal-output-pane.test.tsx`.
  - Steps: migrate layout to MUI `Box`/sx; preserve role="meter", test segments, copy output, result states, and existing animation keyframes/classes; do not use Tailwind arbitrary animation syntax; update tests to semantic assertions while keeping animation contract checks.
  - Verify: `npx vitest run src/features/workspace/components/terminal-output-pane.test.tsx` and `npm run typecheck`.

- [x] **T5.9 — Migrate mobile workspace tabs**
  - Files: `src/features/workspace/components/mobile-workspace-tabs.tsx`, `mobile-workspace-tabs.test.tsx`.
  - Steps: use MUI `Tabs`/`Tab` directly (remove generic tabs shim dependency) plus manually rendered conditional panels; preserve `next/dynamic` for Monaco/TerminalOutputPane, local tab state, output auto-switch, only-active-panel mounting, and transform-only indicator without size shift; update tests to semantic/ARIA and assert inactive panels are not mounted.
  - Verify: `npx vitest run src/features/workspace/components/mobile-workspace-tabs.test.tsx` and `npm run typecheck`.

- [x] **T5.10 — Migrate workspace shell composition**
  - Files: `src/features/workspace/components/workspace-shell.tsx`.
  - Steps: migrate button/badge/dialog composition to MUI while preserving autosave, `beforeunload`/`pagehide`, keyboard shortcut handling, `[role="dialog"]` guard, reset/completion dialogs, confetti, and `react-resizable-panels`.
  - Verify: `npm run typecheck`.

- [x] **T5.11 — Migrate quiz lesson**
  - Files: `src/features/workspace/components/quiz-lesson.tsx`.
  - Steps: migrate options to MUI `RadioGroup`/`Radio` or `FormGroup`/`FormControlLabel`/`Checkbox`; preserve names, single/multiple answer behavior, disabled preview mode, result alerts, and server-action state.
  - Verify: `npm run typecheck`.

- [x] **T5.12 — Migrate article lesson**
  - Files: `src/features/workspace/components/article-lesson.tsx`, `complete-article-button.tsx`.
  - Steps: migrate article chrome/button to MUI/sx; preserve markdown rendering through MarkdownContent, completion action state, and redirect/behavior.
  - Verify: `npm run typecheck`.

- [x] **T5.13 — Migrate Monaco editor placeholder**
  - Files: `src/features/workspace/components/rust-monaco-editor.tsx`.
  - Steps: replace utility placeholder classes with MUI/sx/theme tokens; preserve dynamic editor loading and aria label.
  - Verify: `npm run typecheck`.

- [x] **T5.14 — Migrate workspace route page shell**
  - Files: `src/app/(workspace)/workspace/[lessonSlug]/page.tsx`.
  - Steps: replace any utility classes with MUI/sx; preserve route branching by lesson type, query props, and server/client boundaries.
  - Verify: `npm run typecheck`.

- [x] **T5.15 — Verify workspace migration**
  - Files: none unless fixing files listed in T5.1-T5.14.
  - Steps: run full unit/static verification; confirm no Tailwind utilities remain in workspace/auth/quiz migrated files.
  - Verify: `npm run check`.

## Phase 6 — Tailwind cutover and cleanup

- [x] **T6.1 — Audit remaining `className` usage**
  - Files: none (read-only).
  - Steps: grep all non-test TSX for `className`. Confirm remaining usage is limited to `.markdown-content`, animation hooks, and Next.js font variables. If any Tailwind utility remains, list it and stop; fix only in a new small task.
  - Verify: report search results.

- [x] **T6.2 — Cut over `globals.css` off Tailwind**
  - Files: `src/app/globals.css`.
  - Steps: remove `@import "tailwindcss"`, `@theme inline`, and Tailwind layer naming; set explicit CSS layer order for base/MUI/custom styles; keep only reset, tokens, keyframes/animation hooks, markdown styles, and accessibility rules; verify generated style order in browser/dev tools.
  - Verify: `npm run build` and focused visual/browser check.

- [x] **T6.3 — Remove Tailwind Turbopack CSS rule from config**
  - Files: `next.config.ts`.
  - Steps: remove the Turbopack Tailwind CSS rule only; keep other config unchanged.
  - Verify: `npm run build`.

- [x] **T6.4 — Uninstall Tailwind/Radix/Sonner/CVA/clsx dependencies**
  - Files: `package.json`, `package-lock.json`; delete `src/lib/utils.ts` only if no imports remain.
  - Steps: verify no remaining source imports first; then uninstall `tailwindcss`, `@tailwindcss/turbopack`, `tailwind-merge`, `clsx`, `class-variance-authority`, `sonner`, `@radix-ui/react-dialog`, `@radix-ui/react-progress`, `@radix-ui/react-scroll-area`, `@radix-ui/react-slot`, `@radix-ui/react-tabs`. Keep MUI/Emotion deps. Remove `src/lib/utils.ts` after grep confirms zero imports.
  - Verify: `npm run typecheck` and grep for removed package imports.

- [x] **T6.5 — Delete obsolete UI shims and dead CSS**
  - Files: unused files identified by grep (for example `src/components/ui/tabs.tsx` if no imports remain) and `src/app/globals.css`.
  - Steps: verify each shim has no remaining consumers before deleting; remove dead Radix/Tailwind selectors and unused animation utilities; do not delete domain composites still used by pages.
  - Verify: `npm run check`.

- [x] **T6.6 — Update architecture boundary tests**
  - Files: `src/lib/architecture.test.ts`.
  - Steps: add checks banning Tailwind/Radix/CVA/Sonner imports, root MUI barrel imports, and accidental reintroduction of utility classes per repository rules; ensure tests pass.
  - Verify: `npx vitest run src/lib/architecture.test.ts`.

- [x] **T6.7 — Update documentation and plan checklists**
  - Files: `AGENTS.md`, `design/remove-tailwind.md`, `design/tailwind-inventory.md`.
  - Steps: update only facts about removed stack/conventions and mark completed task checkboxes; do not claim unimplemented work as complete.
  - Verify: read diff for accuracy.

- [x] **T6.8 — Run full unit/static verification**
  - Files: none.
  - Steps: run full check after cleanup.
  - Verify: `npm run check`.

- [x] **T6.9 — E2E: mobile drawer and workspace tabs**
  - Files: new/updated spec `e2e/workspace.spec.ts`.
  - Steps: add Playwright coverage for mobile navigation drawer, workspace mobile tabs, only-active-panel mounting, and tab switching; use `npm run dev` if server unavailable.
  - Verify: `npx playwright test e2e/workspace.spec.ts`.

- [x] **T6.10 — E2E: dialog/sheet transitions, focus return, scroll lock/gutter**
  - Files: new/updated spec `e2e/overlays.spec.ts`.
  - Steps: add coverage for dialog and sheet open/close, Escape/overlay close, focus trap/return, pending disabled state, and scroll-lock/gutter no-shift behavior in Chromium.
  - Verify: `npx playwright test e2e/overlays.spec.ts`.

- [x] **T6.11 — E2E: form validation, native select values, password toggle**
  - Files: new/updated spec `e2e/forms.spec.ts`.
  - Steps: add coverage for validation announcements/associations, native select values, password visibility toggle, and pending states.
  - Verify: `npx playwright test e2e/forms.spec.ts`.

- [x] **T6.12 — E2E: runner settings and keyboard shortcuts**
  - Files: update `e2e/workspace.spec.ts` or create `e2e/runner.spec.ts`.
  - Steps: cover runner option state/validation/reset/Done and shortcuts while a dialog is open (dialog guard).
  - Verify: `npx playwright test` for the chosen spec.

- [x] **T6.13 — E2E: toast stacking and reduced-motion mode**
  - Files: new/updated spec `e2e/toasts-motion.spec.ts`.
  - Steps: cover top-right toast stacking/severity/live-region behavior and reduced-motion mode animation suppression.
  - Verify: `npx playwright test e2e/toasts-motion.spec.ts`.

- [x] **T6.14 — E2E: responsive checks at 375/768/1024/1280**
  - Files: new spec `e2e/responsive.spec.ts`.
  - Steps: verify key pages at 375, 768, 1024, 1280 widths using computed-style/behavior assertions; do not add screenshot baselines.
  - Verify: `npx playwright test e2e/responsive.spec.ts`.

- [x] **T6.15 — Final full verification and grep audit**
  - Files: none.
  - Steps: run full check/build/E2E; grep for `tailwind`, `twMerge`, `cn(`, `data-[state`, arbitrary Tailwind classes, Radix imports, CVA imports, Sonner imports; confirm nothing remains. Confirm `globals.css` contains only reset, tokens, keyframes/animation hooks, markdown styles, and accessibility rules.
  - Verify: `npm run check`, `npm run build`, `npm run test:e2e` all pass.
