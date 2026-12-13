import type { ChallengeSpec } from "./types";
import { makeSpec } from "./make-spec";

export const BATCH_D2: ChallengeSpec[] = [
  makeSpec(
    64,
    "rust-fundamentals-box-t-64",
    "Box<T>",
    7,
    "BEGINNER",
    `# Box<T>

\`Box<T>\` moves a value to the heap and owns it there. Dereferencing a box reads through the pointer automatically.

Implement two functions:

1. \`pub fn heap_value(value: i32) -> Box<i32>\` — put the value on the heap.
2. \`pub fn sum_boxed(boxes: &[Box<i32>]) -> i32\` — sum the values behind the pointers.`,
    `pub fn heap_value(value: i32) -> Box<i32> {
    todo!()
}

pub fn sum_boxed(boxes: &[Box<i32>]) -> i32 {
    // Deref each box while summing
    todo!()
}`,
    `pub fn heap_value(value: i32) -> Box<i32> {
    Box::new(value)
}

pub fn sum_boxed(boxes: &[Box<i32>]) -> i32 {
    boxes.iter().map(|b| **b).sum()
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn boxes_hold_values() {
        let boxed = heap_value(5);
        assert_eq!(*boxed, 5);
    }

    #[test]
    fn sums_through_pointers() {
        let boxes = vec![heap_value(1), heap_value(2), heap_value(3)];
        assert_eq!(sum_boxed(&boxes), 6);
    }
}
`,
    [
      "`Box::new(value)` allocates on the heap.",
      "`**b` dereferences twice: once for the `&Box<i32>` item, once for the box itself.",
    ],
  ),
  makeSpec(
    65,
    "rust-fundamentals-the-drop-trait-65",
    "The Drop Trait",
    7,
    "ADVANCED",
    `# The Drop Trait

Implementing \`Drop\` lets a type run cleanup code when its owner goes out of scope. \`drop(&mut self)\` is called exactly once, automatically.

Use \`Rc<Cell<usize>>\` to count how many \`Watcher\` values have been dropped. Implement:

- \`struct Watcher { drops: Rc<Cell<usize>> }\` with a \`Drop\` impl that increments the counter.
- \`pub fn watched_drops() -> usize\` — create one watcher inside a block, let it go out of scope, and return the drop count.`,
    `use std::cell::Cell;
use std::rc::Rc;

// Define the struct and its Drop impl here

pub fn watched_drops() -> usize {
    // Create a counter, create a Watcher in a nested block, then read the counter
    todo!()
}`,
    `use std::cell::Cell;
use std::rc::Rc;

struct Watcher {
    drops: Rc<Cell<usize>>,
}

impl Drop for Watcher {
    fn drop(&mut self) {
        self.drops.set(self.drops.get() + 1);
    }
}

pub fn watched_drops() -> usize {
    let counter = Rc::new(Cell::new(0));
    {
        let _watcher = Watcher { drops: counter.clone() };
    }
    counter.get()
}
`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn drop_runs_when_the_watcher_leaves_scope() {
        assert_eq!(watched_drops(), 1);
    }
}
`,
    [
      "\`Cell<usize>\` allows interior mutability without \`RefCell\` — perfect for a simple counter.",
      "The nested block \`{ ... }\` forces the watcher to be dropped before the counter is read.",
    ],
  ),
  makeSpec(
    66,
    "rust-fundamentals-rc-t-66",
    "Rc<T>",
    7,
    "INTERMEDIATE",
    `# Rc<T>

\`Rc<T>\` is a reference counter: several owners can share one heap value, and the value is freed when the last handle drops. \`Rc::strong_count\` reports how many handles exist.

Implement \`pub fn shared_info(text: String) -> (usize, usize)\`:

1. Create an \`Rc<String>\` from \`text\`.
2. Clone the handle into \`alias\`.
3. Return \`(Rc::strong_count(&shared), alias.len())\` — while both handles are alive.`,
    `use std::rc::Rc;

pub fn shared_info(text: String) -> (usize, usize) {
    // One Rc, one clone — then report
    todo!()
}`,
    `use std::rc::Rc;

pub fn shared_info(text: String) -> (usize, usize) {
    let shared = Rc::new(text);
    let alias = Rc::clone(&shared);
    (Rc::strong_count(&shared), alias.len())
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn two_handles_share_one_value() {
        assert_eq!(shared_info(String::from("rust")), (2, 4));
    }

    #[test]
    fn works_for_other_text() {
        assert_eq!(shared_info(String::from("a")), (2, 1));
    }
}
`,
    [
      "\`Rc::clone\` bumps the counter — it does not copy the string.",
      "\`alias.len()\` derefs through the \`Rc\` to reach the `String`.",
    ],
  ),
  makeSpec(
    67,
    "rust-fundamentals-interior-mutability-67",
    "Interior Mutability",
    7,
    "ADVANCED",
    `# Interior Mutability

\`RefCell<T>\` enforces borrow rules **at runtime**: you can mutate through a \`&self\` method, as long as no other borrow is active at that moment.

Define a struct \`Cache\` with fields \`value: usize\` and \`hits: RefCell<usize>\`, plus:

- \`pub fn new(value: usize) -> Cache\`
- \`pub fn record_hit(&self)\` — increments \`hits\`.
- \`pub fn hits(&self) -> usize\` — reads the hit count.`,
    `use std::cell::RefCell;

// Define the struct and impl here`,
    `use std::cell::RefCell;

struct Cache {
    value: usize,
    hits: RefCell<usize>,
}

impl Cache {
    fn new(value: usize) -> Cache {
        Cache { value, hits: RefCell::new(0) }
    }

    fn record_hit(&self) {
        *self.hits.borrow_mut() += 1;
    }

    fn hits(&self) -> usize {
        *self.hits.borrow()
    }
}
`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn records_hits_through_shared_references() {
        let cache = Cache::new(42);
        cache.record_hit();
        cache.record_hit();
        assert_eq!(cache.hits(), 2);
    }

    #[test]
    fn keeps_the_cached_value() {
        let cache = Cache::new(7);
        assert!(cache.hits() == 0);
    }
}
`,
    [
      "Note the tests only use `&Cache` — the mutation must work through shared references.",
      "`borrow_mut()` gives a temporary mutable guard; `borrow()` gives a shared one.",
    ],
  ),
  makeSpec(
    68,
    "rust-fundamentals-concurrency-68",
    "Concurrency",
    8,
    "INTERMEDIATE",
    `# Concurrency

\`thread::spawn\` starts a new thread; the returned handle's \`join()\` waits for it and yields its return value.

Implement \`pub fn sum_halves(numbers: &[i32]) -> i32\`:

1. Split the slice in two at the midpoint (own the halves with \`to_vec()\`).
2. Spawn a thread that sums the left half.
3. Sum the right half on the main thread.
4. Join the spawned thread and add its result.`,
    `use std::thread;

pub fn sum_halves(numbers: &[i32]) -> i32 {
    // Split, spawn, join, add
    todo!()
}`,
    `use std::thread;

pub fn sum_halves(numbers: &[i32]) -> i32 {
    let mid = numbers.len() / 2;
    let left = numbers[..mid].to_vec();
    let right = numbers[mid..].to_vec();
    let handle = thread::spawn(move || {
        let sum: i32 = left.iter().sum();
        sum
    });
    let left_sum = handle.join().expect("worker thread panicked");
    let right_sum: i32 = right.iter().sum();
    left_sum + right_sum
}
`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn sums_all_values() {
        assert_eq!(sum_halves(&[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]), 55);
    }

    #[test]
    fn handles_odd_lengths() {
        assert_eq!(sum_halves(&[1, 2, 3]), 6);
    }

    #[test]
    fn handles_empty_input() {
        assert_eq!(sum_halves(&[]), 0);
    }
}
`,
    [
      "The closure must be `move` — the thread outlives the function, so it needs owned data.",
      "Annotate the worker's sum (`let sum: i32 = ...`) so the spawned closure's return type is known, then `join()` + `expect` unwrap the answer.",
    ],
  ),
  makeSpec(
    69,
    "rust-fundamentals-channels-69",
    "Channels",
    8,
    "INTERMEDIATE",
    `# Channels

\`mpsc::channel()\` gives a sender/receiver pair. Messages arrive **in order**, and the receiver's \`iter()\` yields values until every sender is dropped.

Implement \`pub fn double_send(values: Vec<i32>) -> Vec<i32>\`:

1. Create a channel.
2. Spawn a thread that sends \`value * 2\` for each input value, then exits (dropping its sender).
3. Collect everything the receiver gets, in order.`,
    `use std::sync::mpsc;
use std::thread;

pub fn double_send(values: Vec<i32>) -> Vec<i32> {
    // Channel + worker thread + receiver iteration
    todo!()
}`,
    `use std::sync::mpsc;
use std::thread;

pub fn double_send(values: Vec<i32>) -> Vec<i32> {
    let (tx, rx) = mpsc::channel();
    thread::spawn(move || {
        for value in values {
            tx.send(value * 2).expect("receiver dropped");
        }
    });
    rx.iter().collect()
}
`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn doubles_every_value_in_order() {
        assert_eq!(double_send(vec![1, 2, 3]), vec![2, 4, 6]);
    }

    #[test]
    fn empty_input_sends_nothing() {
        assert!(double_send(vec![]).is_empty());
    }
}
`,
    [
      "When the worker thread ends, its sender is dropped — that is what tells `rx.iter()` to stop.",
      "The channel guarantees the order your worker sent the values.",
    ],
  ),
  makeSpec(
    70,
    "rust-fundamentals-shared-state-concurrency-70",
    "Shared State Concurrency",
    8,
    "ADVANCED",
    `# Shared State Concurrency

To share mutable state between threads, wrap it in \`Mutex<T>\` and put the mutex inside an \`Arc\` so every thread can own a handle.

Implement \`pub fn concurrent_increments(increments: usize) -> usize\`:

1. Create an \`Arc<Mutex<usize>>\` starting at \`0\`.
2. Spawn \`increments\` threads, each locking the mutex and adding \`1\`.
3. Join every thread.
4. Return the final count (it must equal \`increments\`).`,
    `use std::sync::{Arc, Mutex};
use std::thread;

pub fn concurrent_increments(increments: usize) -> usize {
    // Arc + Mutex + spawned threads + joins
    todo!()
}`,
    `use std::sync::{Arc, Mutex};
use std::thread;

pub fn concurrent_increments(increments: usize) -> usize {
    let counter = Arc::new(Mutex::new(0usize));
    let mut handles = Vec::new();
    for _ in 0..increments {
        let counter = Arc::clone(&counter);
        handles.push(thread::spawn(move || {
            let mut num = counter.lock().expect("mutex poisoned");
            *num += 1;
        }));
    }
    for handle in handles {
        handle.join().expect("worker thread panicked");
    }
    let total = *counter.lock().expect("mutex poisoned");
    total
}
`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn every_increment_lands() {
        assert_eq!(concurrent_increments(10), 10);
    }

    #[test]
    fn zero_threads_change_nothing() {
        assert_eq!(concurrent_increments(0), 0);
    }
}
`,
    [
      "Each thread needs its own `Arc::clone` — the closure takes ownership of the handle.",
      "`lock()` returns a guard that unlocks automatically when dropped; `*num += 1` mutates through it.",
    ],
  ),
];
