# Cheatsheet Completion Plan

## Goal

Complete `/cheatsheet` as a searchable, mobile-friendly Rust quick reference.

Preserve:

- Existing public page layout and theme.
- Existing `/glossary` and `/learn` links.
- Existing compiler-error links and hash anchors.
- Existing compiler error data in `src/lib/rust-errors.ts`.
- Existing site header and route behavior.

Do not change database schema, authentication, Rust runner behavior, or hidden lesson data.

## Scope

In scope:

- Add more Rust quick-reference categories and examples.
- Add search and category filtering.
- Add copy buttons for code snippets.
- Add desktop and mobile in-page navigation.
- Add focused tests for data and rendering.
- Preserve existing deep links.

Out of scope:

- Admin CMS for cheatsheet content.
- Database-backed cheatsheet content.
- Executable code snippets.
- Rust runner integration.
- Full Rust language documentation.
- Major visual redesign.
- Replacing `/glossary` or `/syllabus`.

## Current State

The current page is in:

- `src/app/(site)/(public)/cheatsheet/page.tsx`

It already contains:

- `Quick reference` in one Markdown string.
- `Common compiler errors` data-driven from `src/lib/rust-errors.ts`.
- Desktop sticky table of contents.
- Existing compiler category anchors.
- A link to `/glossary`.

Missing:

- Search and category filtering.
- Enough structured reference categories.
- Copy controls.
- Clear mobile navigation.
- Separate typed reference data.
- Focused quick-reference tests.

## Existing Files to Inspect

Before editing, inspect these files:

- `src/app/(site)/(public)/cheatsheet/page.tsx`
- `src/lib/rust-errors.ts`
- `src/lib/rust-glossary.ts`
- `src/components/ui/button.tsx`
- `src/components/ui/input.tsx`
- `src/components/ui/card.tsx`
- `src/components/ui/empty-state.tsx`
- `src/components/glossary-browser.tsx`

Follow existing repository patterns. Do not guess component APIs.

## Implementation Steps

Complete the steps in order. Stop after each step to run or inspect only what that step requires.

### Step 1: Create typed reference data

Create `src/lib/rust-cheatsheet.ts`.

Add these types:

```ts
export type RustCheatSheetCategory = {
  id: string;
  title: string;
  description: string;
};

export type RustCheatSheetEntry = {
  id: string;
  categoryId: string;
  title: string;
  description: string;
  code: string;
  relatedGlossarySlug?: string;
};
```

Export:

- `rustCheatSheetCategories`
- `rustCheatSheetEntries`

Create these categories:

1. `basics`
2. `control-flow`
3. `functions`
4. `collections`
5. `custom-types`
6. `option-result`
7. `ownership`
8. `generics`
9. `iterators`
10. `modules`
11. `tooling`

Create short entries for the concepts in `Technical Content` below.

Required invariant:

- Every category ID is unique.
- Every entry ID is unique.
- Every entry `categoryId` exists in `rustCheatSheetCategories`.
- Every entry `code` is non-empty.
- Every `relatedGlossarySlug`, if present, exists in `rustGlossary`.

Do not include solution code or hidden test harnesses.

### Step 2: Add data tests

Create `src/lib/rust-cheatsheet.test.ts`.

Test:

1. Every category has at least one entry.
2. Category IDs are unique.
3. Entry IDs are unique.
4. Entry category IDs resolve to a category.
5. Code snippets are non-empty.
6. Related glossary slugs resolve to existing glossary entries.

Run:

```powershell
npx vitest run src/lib/rust-cheatsheet.test.ts
```

Do not proceed until this test passes.

### Step 3: Build the Quick Reference browser

Create `src/components/rust-cheatsheet-browser.tsx`.

Use `"use client"` because it requires search and copy state.

Props:

```ts
type RustCheatSheetBrowserProps = {
  categories: RustCheatSheetCategory[];
  entries: RustCheatSheetEntry[];
};
```

Implement:

1. Search input.
2. Category filter buttons.
3. `All` filter button.
4. Filtered entry count.
5. Empty state when nothing matches.
6. Clear search and clear filters actions.
7. Cards grouped by category.
8. Copy button for each code snippet.
9. Short `Copied` state after copy succeeds.
10. Safe clipboard failure handling.
11. Link to `/glossary#<slug>` when a glossary slug exists.

Use existing `Button`, `Input`, `Card`, and `EmptyState` components.

Search must match:

- Entry title
- Entry description
- Entry code
- Category title

Clipboard code:

```ts
try {
  await navigator.clipboard.writeText(code);
} catch {
  // Clipboard access may be denied. Leave the code selectable.
}
```

Do not show a success state after clipboard failure.

### Step 4: Add component tests

Create `src/components/rust-cheatsheet-browser.test.tsx`.

Use `renderToStaticMarkup`.

Test:

1. Categories render.
2. Entry titles render.
3. Search input is present.
4. Filter controls are present.
5. Copy controls are present.
6. Related glossary links use `/glossary#<slug>`.

No jsdom or Testing Library is required.

Run:

```powershell
npx vitest run src/components/rust-cheatsheet-browser.test.tsx
```

Do not proceed until this test passes.

### Step 5: Refactor the cheatsheet page

Update:

- `src/app/(site)/(public)/cheatsheet/page.tsx`

Preserve:

- `metadata`
- `PageContainer`
- `PageHeader`
- `/glossary` action link
- `/learn` footer link
- `Quick reference` section
- `Common compiler errors` section
- Existing compiler category headings
- Existing rustc explanation links

Replace the monolithic `CHEATSHEET` Markdown string with:

```tsx
<RustCheatSheetBrowser
  categories={rustCheatSheetCategories}
  entries={rustCheatSheetEntries}
/>
```

Keep `MarkdownContent` only if needed outside code snippets.

Do not expose `solutionCode`, `testHarnessCode`, or quiz answer data.

### Step 6: Preserve required deep links

Keep these IDs and links valid:

- `/cheatsheet#quick-reference`
- `/cheatsheet#common-errors`
- `/cheatsheet#ownership`
- `/cheatsheet#borrow-checker`
- `/cheatsheet#lifetime`
- `/cheatsheet#type-errors`
- `/cheatsheet#crates`

Existing workspace links must continue to resolve.

Add Quick Reference category anchors in this format:

```text
#reference-basics
#reference-control-flow
#reference-functions
#reference-option-result
#reference-ownership
#reference-tooling
```

Use `scroll-mt-24` for anchored sections.

### Step 7: Add desktop navigation

Keep the desktop sticky table of contents.

Derive its items from:

- Quick Reference categories
- Common Compiler Errors
- Existing compiler error categories

Do not duplicate links in a way that is easy to drift out of sync.

On desktop:

- Show navigation from `lg` width upward.
- Keep it inside `lg:grid-cols-[14rem_minmax(0,1fr)]`.
- Use the existing sticky top offset.

### Step 8: Add mobile navigation

Add compact mobile navigation above the quick-reference content.

Use a horizontal wrapping list or a compact jump menu.

Mobile navigation must:

- Be visible below `lg`.
- Include Quick Reference and Common Compiler Errors.
- Include compiler-error category links.
- Be keyboard accessible.
- Not hide page headings.
- Not add a second search control.

### Step 9: Improve compiler error presentation

Keep `src/lib/rust-errors.ts` as the source of truth.

For the existing error cards:

- Preserve the error code badge.
- Preserve the title and summary.
- Preserve the example code block.
- Preserve the fix text.
- Preserve the official rustc explanation link.
- Preserve links to `/glossary`.

Do not add unsupported or unverified Rust error entries.

### Step 10: Run focused validation

Run:

```powershell
npx vitest run src/lib/rust-cheatsheet.test.ts src/lib/rust-errors.test.ts
npx vitest run src/components/rust-cheatsheet-browser.test.tsx
npm run typecheck
npm run lint -- "src/app/(site)/(public)/cheatsheet/page.tsx" src/components/rust-cheatsheet-browser.tsx src/lib/rust-cheatsheet.ts
```

Fix failures one step at a time.

Do not run the full build until focused checks pass.

### Step 11: Run build verification

Run:

```powershell
npm run build
```

If the build passes, perform browser verification:

1. Open `/cheatsheet`.
2. Test desktop layout at 1024px or wider.
3. Test mobile layout at 375px to 768px.
4. Test search with known terms.
5. Test category filters.
6. Test copy success.
7. Test denied clipboard behavior.
8. Test empty state.
9. Test existing hash links.
10. Test links to `/glossary` and `/learn`.
11. Test workspace links into existing anchors.

## Technical Content

Add enough entries to cover these topics.

### Basics

- Immutable and mutable bindings
- Constants
- Primitive integers and floats
- Boolean
- Character
- Tuple
- Array
- Printing

### Control Flow

- `if`
- `if let`
- `match`
- `loop`
- `while`
- `for`
- Range

### Functions

- Function parameters
- Explicit return types
- Return expression
- Closure
- Method call

### Strings and Collections

- `&str`
- `String`
- Vector
- Slice
- Array iteration
- `HashMap`
- `HashSet`

### Structs and Enums

- Struct
- Tuple struct
- Impl block
- Constructor
- Enum
- Enum payload
- Pattern matching

### Option and Result

- `Some`
- `None`
- `unwrap_or`
- `?`
- `Ok`
- `Err`
- `match`

### Ownership and Borrowing

- Ownership
- Move
- Clone
- Shared reference
- Mutable reference
- Lifetime annotation

### Generics and Traits

- Generic function
- Generic struct
- Trait definition
- Trait implementation
- Trait bound

### Iterators

- `iter`
- `into_iter`
- `map`
- `filter`
- `collect`
- `sum`
- `fold`

### Modules

- `mod`
- `pub`
- `use`
- Nested module
- Re-export

### Cargo and Tooling

- `cargo new`
- `cargo build`
- `cargo run`
- `cargo test`
- `cargo fmt`
- `cargo clippy`
- `rustc --explain`

Keep each example short and syntactically valid.

## Testing Requirements

Data tests must verify:

- Category coverage
- Unique IDs
- Valid category references
- Non-empty code
- Valid glossary slugs

Component tests must verify:

- Page browser markup
- Search UI
- Filter UI
- Copy controls
- Glossary links

Browser tests or manual browser checks must verify:

- Desktop layout
- Mobile layout
- Search
- Filter
- Copy
- Empty state
- Hash links
- Existing navigation links

## Acceptance Criteria

The task is complete when:

- `/cheatsheet` contains structured Quick Reference categories.
- Search filters entries without changing the route.
- Category filters work.
- All code snippets have copy controls.
- Clipboard denial fails safely.
- Existing compiler error links remain valid.
- Existing workspace hash links remain valid.
- Related glossary links use valid slugs.
- Desktop navigation remains sticky and useful.
- Mobile navigation is visible and usable.
- No hidden solution or quiz answer is exposed.
- No database, auth, or Rust runner changes are introduced.
- Focused tests pass.
- Typecheck passes.
- Targeted lint passes.
- Production build passes.

## Implementation Order Summary

1. Inspect existing files.
2. Create typed reference data.
3. Add data tests.
4. Build search/filter/copy component.
5. Add component tests.
6. Refactor the cheatsheet page.
7. Preserve deep links.
8. Add desktop and mobile navigation.
9. Verify compiler error presentation.
10. Run focused checks.
11. Run build and browser verification.
