# Learning Path Card: Single Primary Action

## Goal & Architecture Summary

- Keep `LearningPathCard({ path }: { path: LearningPathProgress })` and all existing metadata/progress rendering unchanged.
- Keep the title link as navigation to `/paths/${path.slug}`.
- Remove the redundant “View path” button; the title already opens the detail page.
- Make the existing “Start path” / “Continue path” workspace link the only button and primary action when `path.nextLesson` exists.
- Preserve completed, no-course, and no-lesson states; do not change queries, types, or route behavior.

## Task 1: Promote the Start/Continue CTA in `LearningPathCard`

- **Target File:** `src/features/learning-path/components/learning-path-card.tsx`
- **Context Needed:** Only `src/features/learning-path/components/learning-path-card.tsx`, `src/features/learning-path/types/learning-path.types.ts`, `src/components/ui/button.tsx`
- **Exact Changes:**
  1. In `LearningPathCard`, keep the `CardTitle` `Link` to `/paths/${path.slug}` unchanged.
  2. Remove the first `<Button>` and its nested `<Link href={`/paths/${path.slug}`}>View path</Link>` from the final action `<div>`.
  3. In the `path.nextLesson` branch, keep the workspace link destination `/workspace/${path.nextLesson.lessonSlug}` and keep the label rule `path.completedLessons > 0 ? "Continue path" : "Start path"`.
  4. Remove `variant="outline"` from that branch's `<Button>` so it uses the shared default primary variant. Keep `asChild` and `size="sm"`.
  5. Leave the `path.isComplete` badge and the `path.courseCount === 0` / “No lessons available yet” text branches unchanged.
- **Do NOT Touch:** `paths/page.tsx`, `[slug]/page.tsx`, `PathCourseCard`, `LearningPathProgress`, query modules, schemas, Prisma seed/schema, auth/session checks, title-link styling, or any copy outside the removed “View path” button.
- **Done Criteria / Verify:** Run `npm run lint -- src/features/learning-path/components/learning-path-card.tsx`. Pass when ESLint exits with code 0 and no lint errors.

## Task 2: Add state regression tests for `LearningPathCard`

- **Target File:** `src/features/learning-path/components/learning-path-card.test.tsx` (create)
- **Context Needed:** Only `src/features/learning-path/components/learning-path-card.tsx`, `src/features/learning-path/types/learning-path.types.ts`, `src/components/ui/difficulty-badge.test.tsx`
- **Exact Changes:**
  1. Import `renderToStaticMarkup` from `react-dom/server`; import `describe`, `expect`, and `it` from `vitest`; import `LearningPathCard` and the `LearningPathProgress` type.
  2. Add a typed `makePath(overrides: Partial<LearningPathProgress> = {}): LearningPathProgress` fixture with one course, two lessons, zero completed lessons, `percentage: 0`, `isComplete: false`, and a non-null `nextLesson`.
  3. Test the zero-progress state: rendered HTML contains “Start path”, links it to `/workspace/first-lesson`, keeps the title link to `/paths/rust-basics`, and does not contain “View path”.
  4. Test partial progress (`completedLessons: 1`): rendered HTML contains “Continue path” and not “Start path”.
  5. Test completed progress (`completedLessons: 2`, `completedCourses: 1`, `percentage: 100`, `isComplete: true`, `nextLesson: null`): rendered HTML contains “Path complete” and contains no `/workspace/` link.
  6. Test empty-course state (`courseCount: 0`, `lessonCount: 0`, `nextLesson: null`, `isComplete: false`): rendered HTML contains “No published courses yet”.
  7. Test no-lesson state (`courseCount: 1`, `lessonCount: 0`, `nextLesson: null`, `isComplete: false`): rendered HTML contains “No lessons available yet”.
- **Do NOT Touch:** Production components, route pages, data queries, `LearningPathProgress` types, CSS/Tailwind classes, seed data, or test setup/dependencies.
- **Done Criteria / Verify:** Run `npx vitest run 'src\features\learning-path\components\learning-path-card.test.tsx'`. Pass when all five state tests pass.
