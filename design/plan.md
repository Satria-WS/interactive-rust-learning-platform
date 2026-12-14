# Workspace Lesson Guide Redesign

## Goal

Make the coding workspace feel like a guided, step-by-step lesson inspired by the learning flow of platforms such as Progate and Codecademy. The learner should quickly understand what to do, what Rust concept is being practiced, where to write code, and how to check the result.

This plan focuses on the **Lesson instructions** area shown in the supplied screenshot, while preserving the existing editor, Run/Submit actions, hints, terminal, lesson navigation, and overall visual language.

## Current experience

- `InstructionPane` renders the entire lesson as Markdown inside a card titled “Read and complete”.
- Practice exercise content already has a predictable structure: exercise title, task, hint, and starter code.
- The coding editor and output are separate workspace panes on desktop and separate tabs on smaller viewports.
- In the screenshot, the useful instructions occupy only the top of a tall pane, leaving the task visually unstructured and surrounded by a large amount of unused space.

## Proposed learner experience

### Instructions panel

Replace the generic “Read and complete” presentation with a compact lesson guide:

1. **Lesson context** — show the lesson title and a small “Step 1 of 3” indicator.
2. **Your task** — present the exercise task as the most prominent content, with clear wording and any required output emphasized.
3. **Concept to practice** — a short, plain-language explanation of the Rust idea involved. Reuse existing lesson text where possible; do not invent extra instructional content.
4. **Starter code** — keep the starter snippet available in the guide, but visually separate it from the task. Make it clear that the learner should edit the code in the workspace editor.
5. **Hints** — retain the existing “Show hints” action and reveal hints only when requested.

Use restrained step navigation such as **Understand → Code → Check**. This is a progress cue, not a mandatory lock: learners can switch to the editor, run code, revisit instructions, or open hints at any time. Mark a step complete only when the corresponding action or result is known; do not imply that merely opening a tab completes learning.

### Responsive behavior

- **Desktop:** keep the existing resizable instructions/editor/output layout. The guide should use the available panel width and keep its primary task visible without requiring the learner to scroll past redundant headings.
- **Small screens:** keep the existing Instructions, Code, and Output tabs. Show the task and current guide step first, then let learners scroll to the concept and starter snippet. Preserve easy access to hints and make the Code tab/action easy to return to.
- Keep the panel useful at short viewport heights; avoid adding a large fixed header or stepper that pushes the task out of view.

### Visual and interaction principles

- Follow the app’s current semantic theme tokens, typography, borders, and controls; use the reference platforms for the **guided learning pattern**, not as a visual copy.
- Use clear hierarchy and concise labels rather than decorative cards for every sentence.
- Maintain keyboard accessibility, visible focus, screen-reader labels, and reduced-motion behavior. Any step transition should work without animation.
- Preserve existing lesson navigation, XP/completion status, hint tracking, editor contents, and Run/Submit behavior.

## Implementation approach

1. Review the lesson-content formats used by coding lessons and identify the stable fields or Markdown patterns for task, concept, and starter code.
2. Add a small, typed presentation layer for the guide. Prefer structured lesson data when available; for existing Markdown-only lessons, parse only known patterns and retain a Markdown fallback so unrelated lessons do not lose content.
3. Update `InstructionPane` to render the guide hierarchy and lightweight Understand/Code/Check progress cue.
4. Connect completion indicators only to reliable existing workspace state (for example, run result or completed lesson state). Keep steps navigable and avoid introducing new completion rules or database state for the first iteration.
5. Check the guide in desktop and small-screen layouts, including lessons with missing optional sections and legacy Markdown.

## Likely files

- `src/features/workspace/components/instruction-pane.tsx` — guide layout and content presentation.
- `src/features/workspace/components/workspace-shell.tsx` — pass any existing lesson/run/completion state needed for the guide.
- `src/features/workspace/types/workspace.types.ts` or a focused workspace helper — typed guide content or Markdown extraction, if required.
- `src/features/workspace/components/instruction-pane.test.tsx` and/or a helper test — coverage for parsed sections, fallback content, and step states.

The exact file list should be confirmed after inspecting the lesson query and the range of existing lesson formats. Avoid changing database schema or seed content unless the current content cannot support the guide safely.

## Acceptance criteria

- A learner can identify the task and the next useful action at a glance.
- Task, concept, and starter code are visually distinct and remain faithful to authored lesson content.
- Existing lessons that do not match the structured practice-exercise format still render their full instructions.
- The learner can move freely between instructions, code, and output; the guide does not block or alter Run/Submit.
- Hints remain optional and retain their existing progress-recording behavior.
- Desktop resizing and small-screen tabs continue to work, with no important instruction hidden below an oversized header.
- Keyboard and screen-reader users can understand the guide’s current step and operate its controls.

## Out of scope for this iteration

- Reworking the Monaco editor, terminal, lesson navigation, or course curriculum.
- Adding a new database model, persistent step progress, or mandatory lesson gating.
- Rewriting all lesson content or changing the exercise solutions and grading rules.
- Copying another platform’s branding, exact layout, text, or illustrations.
