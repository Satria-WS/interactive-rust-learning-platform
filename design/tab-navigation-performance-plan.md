# Workspace Tab Navigation — Performance and CLS Plan

## Goal

Improve the mobile Instructions / Code / Output tabs in the lesson workspace so changing tabs does not update the large `WorkspaceShell`, tab triggers never change dimensions, page content does not jump when scrollbars appear, and heavy panels load only when needed.

This plan targets the **mobile workspace tabs**. The desktop workspace uses resizable panels, while the main-site Learn/Courses/Paths/Cheatsheet/Syllabus/Glossary navigation is URL navigation with `next/link` and a shared `(site)` layout; leave those systems unchanged.

## Current implementation to preserve

- `src/features/workspace/components/workspace-shell.tsx` is a large Client Component. It owns lesson execution, editor code, autosave, output, completion, and mobile `activeTab` state.
- `renderMobile()` renders the Radix `Tabs` component from `src/components/ui/tabs.tsx`. Its `onValueChange` currently updates `activeTab` in `WorkspaceShell`, so a tab click schedules a render of that large component.
- The mobile tab panels are Instructions, Code, and Output. The Code panel contains `RustMonacoEditor`; Output contains `TerminalOutputPane`.
- `src/components/ui/tabs.tsx` gives every trigger `font-semibold`, so active-state changes currently keep the font weight consistent. It uses `transition-all` and does not reserve a border.
- `src/app/globals.css` does not currently set `scrollbar-gutter`.
- The existing global reduced-motion rule in `globals.css` must continue to apply.

## Scope and constraints

- Keep desktop `PanelGroup` behavior, Run/Submit/reset flows, code state, autosave, hints, grading, output, and lesson progress unchanged.
- Keep Radix Tabs semantics and keyboard behavior. Do not replace the accessible tabs interaction with clickable generic elements.
- Do not add a dependency, global client provider, database state, or route changes.
- Keep the main-site route links and `SiteHeader` untouched.
- Read the installed Next.js 16.5.1 documentation under `node_modules/next/dist/docs/` before implementing `next/dynamic`, Suspense, or other Next-specific behavior. Inspect the installed Radix Tabs behavior before relying on inactive panels being unmounted.

## Recommended component and data boundaries

Extract the mobile-only tabs into a focused Client Component, for example:

```text
WorkspaceShell (owns lesson/code/run state)
├── desktop resizable panels (unchanged)
└── MobileWorkspaceTabs (owns active tab and tab-transition state)
    ├── Instructions panel
    ├── Code panel (lazy-load Monaco)
    └── Output panel (lazy-load if bundle/profile evidence supports it)
```

`MobileWorkspaceTabs` should receive the minimum typed values and handlers needed to render its panels: lesson instruction/hint data, code and `onCodeChange`, editor path/read-only state, save-status data, and output/result state. Keep run, submit, autosave, completion, and authoritative code state in `WorkspaceShell`. Do not pass an untyped catch-all object or move business logic into the navigation component.

Own `activeTab` inside `MobileWorkspaceTabs`, rather than in `WorkspaceShell`; a tab click then updates the mobile tabs subtree without scheduling a state update on the heavy parent. Use a typed union (`"instructions" | "code" | "output"`) and validate Radix's string `onValueChange` input with a small type guard instead of an unchecked cast.

For the state update, use `useTransition` around the local active-tab update as required for these local tabs. Keep the trigger interaction responsive; if a pending state is exposed, use it only as a non-blocking status on the content region and do not disable tab changes. Verify the transition does not delay `aria-selected`/Radix's active state in the installed React/Radix combination.

## Ordered implementation tasks

### Task 1 — Isolate mobile tab state

1. Add `src/features/workspace/components/mobile-workspace-tabs.tsx` as a Client Component and move the existing mobile `<Tabs>`, trigger list, and three panel wrappers into it.
2. Move only `activeTab` state out of `WorkspaceShell`. Leave code, runner settings, output, completion, and autosave state in `WorkspaceShell`.
3. Give the component an explicit props type based on values already passed to the existing `InstructionPane`, `RustMonacoEditor`, and `TerminalOutputPane`.
4. Add a guard for Radix's string tab value; ignore unknown values without changing the selected tab.
5. Keep `WorkspaceShell`'s desktop rendering and bottom Run/Submit controls unchanged.

### Task 2 — Remove trigger layout changes and animate without layout

1. Update `TabsTrigger` in `src/components/ui/tabs.tsx` only as needed for the workspace triggers, while preserving default behavior for other consumers.
2. Keep trigger font weight identical in inactive and active states (`font-semibold` is already consistent); do not introduce active-only bold text. If labels are wrapped in a span, an optional `data-text` reservation pseudo-element may be used, but do not add it when consistent font weight already prevents width changes.
3. Reserve border geometry in the base trigger style using `border border-transparent` and switch only the border color for the active state. Confirm Tailwind's existing `box-sizing: border-box` behavior and keep padding/line-height identical.
4. Replace broad `transition-all` with explicit color/shadow transitions. Do not animate `width`, `left`, padding, font size, or font weight.
5. Add a decorative active indicator using a pseudo-element whose fixed-size underline transitions with `transform: scaleX(...)` (or an equivalent `transform`-only approach). Keep the indicator `aria-hidden`/decorative and ensure it does not affect the trigger's measured size. Do not add Framer Motion unless already installed and justified.
6. Preserve focus-visible styling, disabled styling, Radix keyboard navigation, and the active-state contrast.

### Task 3 — Prevent page-level scrollbar shift

1. In `src/app/globals.css`, add `html { scrollbar-gutter: stable; }` near the global document styles.
2. Verify it does not create horizontal overflow or an unexpected permanent gutter at narrow widths. Keep page-level overflow behavior otherwise unchanged.

### Task 4 — Lazy-load heavy panels with stable fallbacks

1. Inspect the import graph and existing panel sizes before choosing the lazy-loading boundary. Monaco is the primary candidate; lazy-load `RustMonacoEditor` so its code is not required merely to show Instructions.
2. Lazy-load `TerminalOutputPane` only if its bundle or render cost justifies it; do not add indirection to lightweight instruction content without evidence.
3. Place each lazy panel behind `<Suspense>` or the documented `next/dynamic` loading boundary. Use a fallback that fills the same allocated panel geometry (`h-full`, `min-h-0`, and the same flex constraints) so loading the panel does not change the workspace height.
4. Keep Monaco's editor container dimensions stable while it loads. The loaded editor must still receive the current code, change handler, lesson path, and preview read-only flag.
5. Preserve panel-local state only if current behavior requires it. Confirm whether Radix unmounts inactive content; do not force-mount every heavy panel merely to preserve state.
6. Provide an explicit error path for a failed dynamic import using the project's existing error-boundary conventions; do not silently render a successful-looking empty panel.

### Task 5 — Focused verification and responsive review

1. Add focused tests for the extracted component: the three tab labels, valid tab selection, unknown-value handling, and required props reaching the correct panels.
2. Add/adjust tests for stable trigger classes and accessible active state. Prefer checking measured trigger bounds in a browser test over snapshot-only CSS assertions when a safe workspace fixture exists.
3. Verify keyboard navigation and focus-visible behavior with Radix tabs; verify reduced-motion preference suppresses the indicator transition through the existing global rule.
4. If an authenticated Playwright workspace fixture already exists, test that switching tabs preserves the workspace shell's DOM node and the tab triggers' dimensions. Do not create persistent users in the developer database. Otherwise, cover the extracted tab component with existing unit-test patterns and document that browser profiling needs a valid fixture.
5. Compare render behavior with React DevTools Profiler or an equivalent local profile: tab selection should not invoke `WorkspaceShell` due solely to mobile tab state. Do not add permanent render counters or treat a unit test of render counts as a substitute for profiling.
6. Check a narrow viewport and a viewport where vertical overflow appears/disappears. Confirm the tab strip and panel retain their geometry, and the output/editor remain usable.

## Edge cases and fallback behavior

- A route/page change can replace the workspace; tab isolation applies only while the same lesson workspace remains mounted.
- A new `lesson.slug` must still provide the correct editor path and autosave key; do not accidentally retain a prior lesson's tab panel or editor state.
- If Monaco's dynamic chunk is still loading, keep the Code tab selected and show its fixed-size skeleton; do not jump back to Instructions or disable the other tabs.
- If a lazy import fails, surface an error/retry state using the existing error handling pattern.
- Short content and long output must remain contained within the panel (`min-h-0`/overflow rules) rather than expanding the tab layout.
- Respect `prefers-reduced-motion`; the indicator must remain visible without relying on animation to communicate the selected tab.
- Do not use the `data-text` reservation technique alongside an animated pseudo-element unless separate pseudo-elements or an inner label wrapper prevent conflicts.

## Likely files

| File | Planned work |
| --- | --- |
| `src/features/workspace/components/workspace-shell.tsx` | Replace inline mobile tabs with `MobileWorkspaceTabs`; retain all lesson/run state and desktop panels. |
| `src/features/workspace/components/mobile-workspace-tabs.tsx` (new) | Own mobile selected-tab state, render triggers/panels, validate tab values, and provide lazy panel boundaries. |
| `src/components/ui/tabs.tsx` | Keep dimensions stable and use explicit transitions; preserve Radix semantics and shared-component behavior. |
| `src/app/globals.css` | Add stable scrollbar gutter without changing other overflow rules. |
| Workspace component test files (inspect existing names/patterns first) | Cover selection, invalid values, accessibility, and stable panel behavior. |
| `e2e/` workspace specs (only if an existing safe authenticated fixture is available) | Verify tab interaction, trigger geometry, and shell persistence in a browser. |

## Acceptance criteria

- Selecting Instructions, Code, or Output does not update state in `WorkspaceShell`; profiling confirms the shell does not re-render solely because the selected mobile tab changed.
- Tab clicks remain responsive, and Radix roles, selected state, focus, and keyboard navigation work as before.
- Trigger dimensions do not change between active and inactive states: font weight stays consistent, border width is reserved, and only colors/shadows/transform animate.
- The active indicator animates with `transform`, not layout properties.
- `html` uses `scrollbar-gutter: stable`; switching between short and overflowing content does not shift the page horizontally in supported browsers.
- Heavy panels load on demand and show a fallback with the same allocated height; the editor remains functional after loading.
- Desktop panels, Run/Submit, autosave, hint behavior, output behavior, and lesson completion behavior are unchanged.
- Focused tests, targeted lint, typecheck, and applicable E2E checks pass.

## Commands for the local AI

Run the focused tests that cover the changed files, then:

```powershell
npm run lint -- src/components/ui/tabs.tsx src/features/workspace/components/workspace-shell.tsx src/features/workspace/components/mobile-workspace-tabs.tsx src/app/globals.css
npm run typecheck
npm run test:run -- <focused-test-files>
npm run test:e2e
git diff --check
```

Use the repository's existing test scripts and only run E2E if a safe workspace fixture/configuration is available. If a command fails because of an unrelated pre-existing environment issue, report the exact failure and do not modify unrelated files to hide it.
