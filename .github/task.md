# Task: Make Rust Fundamentals Accessible to Complete Beginners

## Confirmed direction

- Audience: people who are completely new to coding and Rust.
- Scope: publish 12 core beginner exercises in Rust Fundamentals and make the remaining 64 lessons visible in the published Rust Beyond Basics follow-up course.
- Coding format: learners write a complete `fn main()` program and see its real output.
- UI redesign is not part of this task; prioritize lesson clarity and the learning loop.

## Why this change is needed

The current first lesson asks a learner to implement `greeting() -> String`, which introduces function signatures, return types, owned strings, and test-oriented indirection before the learner has printed anything. A first Rust lesson should ask for the tangible action the title promises:

```rust
fn main() {
    // Print "Hello, world!" with println!
}
```

The workspace already executes complete programs, but the submission path currently verifies test harnesses. The plan must add a reliable expected-output check for beginner `main()` exercises instead of using a test that merely calls a function and passes without checking what it printed.

## Curriculum boundary

The first course focuses on the basic concepts needed to write small Rust programs:

- Hello World printing
- Variables and mutability
- Basic numbers and constants
- Addition and basic conversion
- Calling a simple function
- `if`/`else` and a simple `for` loop
- Arrays and tuples

Keep ownership, borrowing, slices, structs/enums, collections, error handling, traits, lifetimes, closures/iterators, smart pointers, concurrency, advanced patterns, and macros out of the beginner course; show them in the published follow-up course. This preserves existing lesson and learner-progress records rather than deleting them.

## Technical plan

### 1. Audit and scope the beginner sequence

1. Keep the first 12 specs for the beginner course and audit them for audience fit, prerequisites, wording, code interface, solution, and assessment.
2. Move specs 13-76 to the published Rust Beyond Basics course, keeping their lesson IDs and progress.
3. Group beginner exercises into a short ordered module.
4. Ensure each challenge introduces at most one main new concept and reuses previously taught concepts.

### 2. Establish the exercise contract

For the beginner track:

- Starter code is a complete Rust program with `fn main()`.
- Instructions use plain Indonesian (or the application's chosen learner language) and explain exactly what to change.
- Include a tiny before/after or expected-output example.
- Avoid unexplained terms such as ownership, shadowing, UTF-8, trait bounds, or lifetimes before the relevant lesson.
- Provide progressive hints that point to the relevant line or concept without giving away the full answer.
- Solution code is the same complete program the learner could write.

Challenge 1 specifically asks the learner to use `println!` to print `Hello, world!`, matching the expected answer:

```rust
fn main() {
    println!("Hello, world!");
}
```

### 3. Add expected-output validation

1. Inspect the existing lesson schema and `submitLessonSolution` flow.
2. Add a lesson-level expected-output field (or an equivalent typed challenge metadata field) for output-based beginner tasks.
3. For lessons with expected output, run the submitted complete program with tests disabled and compare normalized stdout to the expected output.
4. Return a clear pass/fail response and preserve submission logging/progress/XP behavior.
5. Keep hidden expected output server-side; student queries must not select it.
6. Preserve test-harness verification for existing function-based lessons that remain outside the beginner sequence or are explicitly designed around a tested function.

### 4. Rewrite beginner curriculum content

1. Replace challenge 1 with a complete `fn main()` printing task.
2. Rewrite each retained lesson in progressive order with consistent:
   - title and learning objective
   - plain-language instructions
   - full starter program
   - known-good full solution
   - expected stdout or focused hidden tests
   - short, progressive hints
3. Re-seed idempotently and move out-of-scope advanced lessons to the follow-up course without deleting their existing records or progress.
4. Keep advanced material out of the beginner course while making it visible in Rust Beyond Basics.

### 5. Add verification and tests

Add focused coverage for:

- Exact stdout matching, including newline and multiple-line behavior.
- Incorrect or extra output failing clearly.
- Correct `hello_world` starter/solution/output alignment.
- Every retained beginner solution compiling and producing its expected output through the configured Rust runner.
- Existing hidden solution/harness/expected-output fields not leaking from student-facing queries.
- Beginner sequence order and scope (no advanced topics in this track).

### 6. Run validation

1. `npx prisma generate`
2. `npx prisma db push`
3. `npx tsx prisma/seed.ts`
4. Run the beginner curriculum verifier through `RUST_RUNNER_URL`.
5. Run focused Vitest tests.
6. `npx tsc --noEmit`
7. Targeted ESLint on changed files.
8. `npm run build`

Update the roadmap only after all 12 beginner outputs match, all 64 later lessons still pass their tests, and the build gates succeed.

## Definition of done

- A complete beginner can follow the first exercise without prior Rust or programming knowledge.
- Challenge 1 asks for `fn main()` plus `println!` and visibly produces `Hello, world!`.
- The published Rust Fundamentals course contains 12 foundational exercises with gradual progression.
- The other 64 topics are visible in the published Rust Beyond Basics course, not mixed into the beginner sequence.
- Submitted programs are judged by their actual stdout when the task is output-based.
- No solutions, harnesses, or expected answers leak to student queries.
- Seed, tests, typecheck, lint, and production build pass.
