# Small Tasks: Implement `design/plan.md`

## Instructions for the Local AI

Implement the workspace guide redesign described in `design/plan.md`.

Work on **one task at a time**, in the order below. If the user does not name a task number, start with the first task that is not complete. After finishing that one task, stop and report:

- What changed.
- Which checks you ran and their results.
- The next task number.

Do not implement every task in one response. Do not print large source files or the full exercise catalog into chat.

Before editing:

1. Read `design/plan.md` and `AGENTS.md`.
2. Inspect the files listed in the selected task.
3. Check real examples of coding lesson content. Do not assume every lesson uses the same Markdown format.

## Implementation Plan Detail Rule

Every implementation plan used by a local AI must include technical coding guidance, not only a UI/UX goal. Name the likely files and components, explain the existing data flow and relevant props/types/state, list concrete ordered code steps, describe edge cases and fallback behavior, and specify focused tests and commands. Mark uncertain details as items to inspect rather than inventing APIs or behavior.

## Task 1 — Safely Read Lesson Instruction Content

**Goal:** Prepare task and starter-code content for the new guide without breaking lessons that use other formats.

**Inspect:**

- `src/features/workspace/components/instruction-pane.tsx`
- `src/components/markdown-content.tsx`
- Workspace lesson types and the query that provides `contentMarkdown`
- Several existing coding lesson examples, including a 100 Rust Practice Exercise

**Do:**

- Identify which content patterns are consistent and safe to recognize.
- Add a small typed helper to extract the lesson title, task, and starter code only when the format is recognized.
- Keep the original Markdown as a fallback for unknown or incomplete formats.
- Keep authored hints out of the main guide when a recognized format contains a `Hint:` section. Continue using the existing hints prop and **Show hints** action; do not change hint recording.
- Do not create a concept explanation if the lesson does not already provide one.
- Add focused tests for recognized content, missing sections, and fallback content.

**Do not:** change lesson seed content, database schema, grading, or the editor.

**Done when:** supported lessons can provide safe guide data, other lessons still retain all their content, and the helper tests pass.

## Task 2 — Show a Clear Lesson Guide

**Goal:** Replace the generic instructions presentation with a clear hierarchy that helps learners understand what to do.

**Inspect:**

- `src/features/workspace/components/instruction-pane.tsx`
- The helper and tests completed in Task 1
- Existing shared UI components and theme tokens

**Do:**

- Make **Your task** the most prominent section.
- Visually separate the task, any already-authored concept explanation, and starter code.
- Label starter code clearly and tell the learner to write or edit their solution in the workspace editor.
- Use the Task 1 Markdown fallback for lessons that cannot be safely structured.
- Keep the existing **Show hints** action and Rust reference links.
- Add or update focused component tests.

**Do not:** redesign the editor or terminal, or invent instructional text.

**Done when:** the task is easy to find, starter code is visually distinct, fallback lessons remain complete, and focused tests pass.

## Task 3 — Add the Understand / Code / Check Guide

**Goal:** Show the learning flow from reading instructions to writing and checking code.

**Inspect:**

- `src/features/workspace/components/workspace-shell.tsx`
- The existing mobile tabs, editor change state, run result, and completion state
- Tests for the workspace guide

**Do:**

- Show a compact **Understand → Code → Check** sequence in the instructions guide.
- Use only existing, reliable state to indicate a current or completed step.
- Do not mark a step complete just because a tab was opened.
- If completion cannot be determined, show the sequence without claiming progress.
- Keep all existing tabs and actions freely usable. The sequence must not lock or require a step.
- Add focused tests for any progress state shown.

**Do not:** add persistent progress, database fields, new completion rules, or new server actions.

**Done when:** the sequence is understandable, does not misrepresent progress, and does not change lesson behavior.

## Task 4 — Check Responsive Layout and Finish

**Goal:** Confirm the guide works in the existing desktop and small-screen workspace.

**Do:**

- Ensure the task remains near the top and visible without an oversized header.
- Keep the existing resizable desktop panels and Instructions / Code / Output tabs.
- Check short and narrow viewports; keep the task, hints action, and guide readable.
- Preserve keyboard navigation, focus visibility, semantic labels, and reduced-motion behavior.
- Review the final diff and remove unrelated edits.
- Run the focused tests, targeted lint, and TypeScript check.

**Done when:** the acceptance criteria in `design/plan.md` are met and the relevant checks pass.

## Rules for Every Task

- Follow repository patterns and existing theme tokens.
- Preserve Run, Submit, grading, XP, hints, lesson navigation, editor contents, and terminal behavior.
- Do not copy Progate or Codecademy branding or exact visual designs; use only the general step-by-step learning idea.
- Do not change files outside the selected task unless a directly required test or helper needs it.
- If a task reveals a content format that cannot be handled safely, stop and report the example and blocker instead of hiding or deleting its content.
