# Coding Workspace Header — Screenshot-Inspired Layout

## Goal

Reshape the coding workspace header to follow the hierarchy and relative positions shown in the user-provided screenshot: brand at the far left, course/module/current-lesson breadcrumb across the center-left, and learner/account utilities at the far right. Use Progate and Codecademy as high-level learning-flow references, without copying proprietary branding, assets, colors, or exact styling.

This document is an implementation plan for a local AI. It does not authorize changing application code as part of this planning task.

## Current experience

- The coding workspace header shows course/module context, lesson position, Previous/Next lesson controls, and an Exit link to `/learn`.
- The workspace route does not currently have a full-width brand/account header; the workspace layout is a full-screen container with only the skip link and lesson content.
- The coding header lacks the reference screenshot's left brand mark, clickable course breadcrumb, current-lesson dropdown, and right-side learner/account cluster.
- `getLessonBySlug` selects the owning course slug, but the workspace route currently passes only the course title to the coding workspace.
- The course detail page is available at `/courses/[slug]`.
- `LessonPageHeader` is shared by coding, article, and quiz lessons. This plan changes the coding workspace header only.
- `AppHeader` and `getUserHeaderStats` already provide KaratRust branding, user identity, XP/streak information, profile navigation, and menu patterns in the dashboard. The workspace does not currently render them.

## Reference-pattern comparison

The user-provided screenshot is the positional reference. The public links below add learning-flow context, but do not expose the full authenticated lesson workspace.

| Reference | Observed pattern | KaratRust gap and planned adaptation | Limits |
| --- | --- | --- | --- |
| User-provided screenshot | A compact, full-width top bar: brand mark at far left; breadcrumb-like course > module > lesson path with a dropdown indicator; learner name/level, avatar, and utility/menu icons at far right. | Adopt this hierarchy and relative placement. Make the course breadcrumb the direct return to `/courses/[courseSlug]`; make the current lesson dropdown expose the course's visible lesson list. | The screenshot is the visual target supplied by the user; use its hierarchy and placement, not its proprietary logo, exact colors, icons, or measurements. |
| Codecademy public course page | The Learn Python 3 overview presents a syllabus of lessons, projects, and quizzes. Its platform showcase describes in-lesson hints and error explanations. | Keep current lesson context and assistance discoverable; do not make a course-return action look like previous/next lesson navigation. | The public page does not verify an authenticated workspace header's exact controls or positions. |
| Progate public homepage | Describes learning through courses and lessons and mentions learning on web and mobile. | Keep the course/lesson hierarchy clear and responsive when the breadcrumb and account controls wrap or collapse. | The public homepage does not show authenticated lesson workspace header positions. |

### Reference sources and limits

- User-provided header screenshot in this conversation: primary reference for order and relative placement.
- Codecademy course overview: <https://www.codecademy.com/learn/learn-python-3>. Public syllabus and platform-showcase content were accessible; the authenticated learner workspace was not.
- Progate public homepage: <https://progate.com/>. Course/lesson and mobile-learning information was accessible; the authenticated learner workspace was not.
- Do not describe the result as an exact Progate/Codecademy replica. The attached screenshot supplies the specific header composition; public pages only support general course/lesson navigation patterns.

## Desired header hierarchy for KaratRust

Create a compact, full-width top bar with the following left-to-right arrangement:

1. **Far left — KaratRust brand:** reuse the existing `KR` mark and link behavior from `AppHeader`, adapted to the tighter workspace bar.
2. **Center-left — lesson breadcrumb:** show `Course > Module > Current lesson`. Make the course segment a link to `/courses/[courseSlug]`. Give the current lesson segment a chevron/dropdown affordance that opens a keyboard-accessible selector of lessons visible to the current learner; indicate the current lesson and preserve its position in the course.
3. **Far right — learner and utilities:** show the signed-in learner identity and a level/progress indicator derived from existing learner stats, followed by the existing profile icon/link and a menu utility. Keep Exit-to-`/learn` reachable from this utility area.

Use KaratRust's existing logo, theme tokens, user/profile and menu patterns. The existing shared primitives include a native `Select` and a `Sheet`; there is no shared `DropdownMenu` or avatar component. Use the `Select` for the lesson list and `Sheet` for the responsive utility menu unless code inspection finds a newer suitable primitive. Do not invent a persisted level; if showing a level, derive it from `totalXp` with the existing gamification helper. Do not add a decorative app-grid icon without a real accessible action.

On narrow screens, keep the course link and current lesson selector discoverable, and collapse account utilities into the existing menu/sheet pattern if needed. Avoid horizontal overflow, clipped controls, or unlabeled icon-only navigation.

## Agreed scope and behavior

- Apply this header treatment to coding workspace lessons only; leave article and quiz lesson headers unchanged.
- The clickable course breadcrumb is the course-level Back action and links directly to `/courses/[courseSlug]`, not browser history.
- The current lesson dropdown replaces the separate visible Previous/Next buttons only if it preserves access to all currently reachable lessons. Otherwise keep compact Previous/Next controls as a fallback.
- Keep Exit-to-`/learn` available through the right-side utility menu.
- During admin preview, display course context without linking to a public course page that may not exist; keep admin preview and Exit behavior usable.
- Preserve autosave, Run/Submit behavior, editor contents, progress, lesson navigation, and all existing workspace interactions.

## Technical implementation map

Use this map as the starting point; inspect the current code before editing and adjust only if the existing implementation has changed:

| File | Current responsibility | Planned change |
| --- | --- | --- |
| `src/app/(workspace)/layout.tsx` | Provides the full-height authenticated workspace shell; no app header is rendered here. | Inspect height/overflow behavior. Add no global header that would also change article/quiz pages unless required; keep the new header coding-only. |
| `src/app/(workspace)/workspace/[lessonSlug]/page.tsx` | Loads session, lesson, navigation, and branches between coding, article, and quiz. | For coding lessons only, pass the owning course slug and the minimal learner identity/stats needed by the header. Reuse the session and `getUserHeaderStats`; do not change article/quiz props. |
| `src/features/curriculum/queries/get-lesson-by-slug.ts` | Selects the lesson and its `module.course.slug`. | Reuse the selected course slug; do not add a duplicate course lookup. |
| `src/features/curriculum/queries/get-lesson-navigation.ts` and `src/types/lesson-navigation.ts` | Query the course's ordered lessons but return only previous/next, position, and total. | If the current-lesson dropdown is used, expose a minimal ordered lesson list (`slug`, `title`, `lessonType`) from the existing query. Apply the same published/unpublished visibility rules as the course outline; do not reveal hidden lessons to learners. |
| `src/components/layout/app-header.tsx` | Contains the KaratRust `KR` mark, learner identity, XP/streak, profile action, and responsive `Sheet` menu. | Reuse its branding, account, and accessible-menu conventions. Do not blindly render the full dashboard nav in the coding workspace or duplicate unrelated controls. |
| `src/features/progress/queries/get-user-header-stats.ts` and `src/lib/gamification.ts` | Provide learner XP/streak; level is derived from XP. | Reuse existing stats and `calculateLevel` if the reference-style level label is shown. Do not add persisted level data or new gamification rules. |
| `src/features/workspace/components/workspace-shell.tsx` | Owns coding workspace state and currently renders `LessonPageHeader`. | Render a coding-only `WorkspaceHeader` above the existing editor/instructions/output layout; pass typed course, lesson-list, learner, preview, and navigation props. Preserve all workspace behavior. |
| `src/features/workspace/components/workspace-header.tsx` (new, unless a current component is a better fit) | No dedicated screenshot-inspired coding header exists. | Render the brand, breadcrumb/current-lesson selector, learner/status/profile cluster, utility menu, and Exit action in the positions defined below. Use the existing native `Select` and `Sheet` primitives; keep this component presentational where practical. |
| `src/features/workspace/components/lesson-page-header.tsx` | Shared by article and quiz pages and currently coding. | Keep current article/quiz header behavior unchanged. Remove the coding use only if `WorkspaceHeader` replaces it there. |
| `src/features/workspace/components/workspace-header.test.tsx` (or the existing focused test location) | No dedicated coding-header tests are currently listed. | Test header order, course link, lesson selector, current item, profile/level/menu, Exit, preview behavior, and mobile-accessible labels. |

Keep all props typed and avoid casts. When course or account data is unavailable, omit only the affected control and preserve the rest of the header. Prefer existing shared UI components and menu primitives over recreating them.

## Step-by-step implementation plan

### Step 1 — Map the screenshot to existing KaratRust patterns

1. Read `AGENTS.md` and the relevant Next.js 16.5.1 documentation before changing application code.
2. Use the user-provided screenshot as the direct layout reference. Record the visible zones and their order: brand; course/module/current-lesson breadcrumb; learner/status/profile; utility menu.
3. Inspect `AppHeader`, `WorkspaceLayout`, `WorkspacePage`, `WorkspaceShell`, `LessonPageHeader`, `getLessonNavigation`, and existing shared menu/button components.
4. Reuse existing KaratRust assets and account/menu behaviors. Do not infer inaccessible Progate/Codecademy workspace details beyond the supplied screenshot and cited public pages.
5. Keep article and quiz lesson headers unchanged.

### Step 2 — Prepare only the coding-workspace data

1. Reuse `lesson.module.course.slug` for the course breadcrumb target.
2. Reuse the current session user and existing header-stats query for the learner/account cluster; derive a level with `calculateLevel` only if displayed.
3. If a current-lesson selector is implemented, return only the minimal ordered course lesson fields needed by the menu from the existing navigation query.
4. Apply published-course/lesson visibility for learners and existing preview rules for admins. Never expose unpublished lesson entries in the learner dropdown.
5. Keep data changes limited to the coding workspace path.

### Step 3 — Build the coding workspace header

1. Prefer a dedicated `WorkspaceHeader` used by `WorkspaceShell`, leaving article and quiz calls to `LessonPageHeader` unchanged.
2. Put the existing `KR` brand/home link at the far left.
3. Place a breadcrumb immediately after it: clickable course name, module context, then current lesson title with a selector affordance. Give the course link an accessible name that makes its return-to-course purpose clear.
4. Mark the current lesson in the selector and keep lesson navigation reachable. If a safe full list is unavailable, retain the existing Previous/Next links instead of adding a broken selector.
5. On the far right, place learner identity plus derived level/progress, a profile/avatar control, and a functional utility menu. Reuse existing profile/menu actions. Keep Exit-to-`/learn` reachable from the menu.
6. During admin preview, show course context without linking to a public page that may not exist; preserve admin menu and exit behavior.
7. Reuse shared `Button`, `Select`, `Sheet`, semantic theme tokens, focus rings, and existing icon conventions. The current-lesson selector must be keyboard accessible; use the existing native `Select` unless inspection finds a newer shared primitive. Do not reproduce the screenshot's exact colors, brand mark, icon art, or pixel measurements.
8. Keep the desktop header compact and single-row. On smaller widths, collapse the account utilities into the accessible menu and allow the breadcrumb to truncate or wrap without horizontal scrolling or hiding the course return.
9. Keep the existing editor, instruction pane, output pane, run/submit, autosave, and lesson content behavior unchanged.

### Step 4 — Add focused tests

Add or update tests to verify:

- Header landmarks appear in the intended order: brand, breadcrumb/current lesson, learner/account utilities.
- The course breadcrumb links to `/courses/[courseSlug]` for published learner lessons and is not an invalid public link during preview.
- The current-lesson selector opens, lists only lessons the user may access, marks the active lesson, and navigates to the selected lesson; or Previous/Next remain available if a selector is not safe.
- The identity/level/profile/menu use provided existing data and actions; Exit remains reachable at `/learn`.
- Article and quiz headers are unchanged.
- Menu and breadcrumb controls have accessible names, keyboard operation, visible focus, and no clipped essential navigation at narrow widths.

Prefer focused component and query tests for the header and its data wiring. Do not add a new test dependency.

### Step 5 — Verify and review

1. Run the focused header/navigation tests, for example `npx vitest run src/features/workspace/components/workspace-header.test.tsx src/features/curriculum/queries/get-lesson-navigation.test.ts`. Use actual test paths if they differ.
2. Run targeted lint on changed files, including quoted paths containing parentheses.
3. Run `npx tsc --noEmit`.
4. Review the header at desktop and narrow/mobile widths using existing browser or test tools if available. Compare the relative grouping to the supplied screenshot, not exact colors or dimensions.
5. Run `git diff --check` and review the final diff.
6. Leave all unrelated or pre-existing worktree changes untouched.

## Acceptance criteria

- The coding workspace has a compact top header with brand left, course/module/current-lesson breadcrumb after it, and learner/account utilities right.
- The course breadcrumb provides a direct, labeled course return.
- The current lesson is identifiable and lesson navigation remains usable through the selector or existing Previous/Next controls.
- Learner name and level/progress use existing session/stat data; no level is stored or guessed.
- Exit-to-`/learn` remains reachable from the header utility menu.
- Article and quiz lesson headers are unaffected.
- Admin preview does not link to a potentially unavailable public course page and retains usable admin/exit controls.
- The header remains keyboard accessible and responsive, with no horizontal overflow or hidden course return.
- The result follows the reference comparison's high-level course/lesson navigation principles without claiming or copying Progate or Codecademy's exact visual design.
- No lesson content, grading, persistence, or editor behavior changes.

## Out of scope

- Redesigning the editor, instruction pane, output pane, or entire workspace around another platform's exact UI.
- Changing article/quiz navigation.
- Changing lesson ordering, course progress, or completion behavior.
- Adding persisted level data, server actions, or a new navigation backend.
- Modifying the separate lesson-guide redesign plan in `design/plan.md` or its task breakdown in `design/small-task.md`.
