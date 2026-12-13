import type { ChallengeSpec } from "./types";
import { makeSpec } from "./make-spec";

export const BATCH_D1: ChallengeSpec[] = [
  makeSpec(
    57,
    "rust-fundamentals-lifetimes-57",
    "Lifetimes",
    5,
    "ADVANCED",
    `# Lifetimes

References must outlive the data they point at. Lifetime annotations (\`'a\`) tell the compiler how long borrowed references stay valid — they do not change how long anything lives.

Implement \`pub fn longest<'a>(a: &'a str, b: &'a str) -> &'a str\` returning whichever string is longer. If they are equal length, return \`a\`.`,
    `pub fn longest<'a>(a: &'a str, b: &'a str) -> &'a str {
    // Compare lengths
    todo!()
}`,
    `pub fn longest<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() {
        a
    } else {
        b
    }
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn picks_the_longer_argument() {
        assert_eq!(longest("short", "longer"), "longer");
        assert_eq!(longest("longer", "short"), "longer");
    }

    #[test]
    fn ties_keep_the_first() {
        assert_eq!(longest("same", "same"), "same");
    }
}
`,
    [
      "Both parameters share one lifetime `'a`, so the return can be either of them.",
      "Compare with `.len()` — for `str`, length is byte count, which is fine for ASCII tests.",
    ],
  ),
  makeSpec(
    58,
    "rust-fundamentals-structs-and-references-58",
    "Structs and References",
    5,
    "ADVANCED",
    `# Structs and References

A struct can hold references instead of owned values — but then it needs a lifetime parameter so the compiler can verify the borrow outlives the struct.

Define \`struct Reader<'a> { data: &'a [u8] }\` and implement \`pub fn first_byte(&self) -> Option<&u8>\` returning the first byte of the slice, or \`None\` when empty.`,
    `// Define the struct with a lifetime parameter here

impl<'a> Reader<'a> {
    // first_byte goes here
}`,
    `struct Reader<'a> {
    data: &'a [u8],
}

impl<'a> Reader<'a> {
    fn first_byte(&self) -> Option<&u8> {
        self.data.first()
    }
}
`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn reads_the_first_byte() {
        let reader = Reader { data: &[104, 101] };
        assert_eq!(reader.first_byte(), Some(&104));
    }

    #[test]
    fn empty_slices_have_no_byte() {
        let reader = Reader { data: &[] };
        assert_eq!(reader.first_byte(), None);
    }
}
`,
    [
      "The struct needs `<'a>` and the field is typed `&'a [u8]`.",
      "The impl block repeats the lifetime: `impl<'a> Reader<'a>`.",
    ],
  ),
  makeSpec(
    59,
    "rust-fundamentals-mutable-struct-references-59",
    "Mutable Struct References",
    5,
    "ADVANCED",
    `# Mutable Struct References

A struct can hold a \`&mut\` reference, letting it modify data it does not own. The struct then needs a mutable lifetime parameter.

Define \`struct Accumulator<'a> { total: &'a mut i32 }\` with a method \`pub fn add(&mut self, amount: i32)\` that adds \`amount\` to the referenced total.`,
    `// Define the struct holding a mutable reference here

impl<'a> Accumulator<'a> {
    // add goes here
}`,
    `struct Accumulator<'a> {
    total: &'a mut i32,
}

impl<'a> Accumulator<'a> {
    fn add(&mut self, amount: i32) {
        *self.total += amount;
    }
}
`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn accumulates_through_the_reference() {
        let mut total = 0;
        {
            let mut accumulator = Accumulator { total: &mut total };
            accumulator.add(5);
            accumulator.add(7);
        }
        assert_eq!(total, 12);
    }
}
`,
    [
      "The field type is `&'a mut i32`.",
      "`*self.total += amount;` writes through the mutable reference.",
    ],
  ),
  makeSpec(
    60,
    "rust-fundamentals-closures-60",
    "Closures",
    6,
    "BEGINNER",
    `# Closures

Closures are anonymous functions that **capture** their environment: \`|x| x * factor\`. When a closure outlives the function that creates it, it must \`move\` capture the values it uses.

Implement \`pub fn multiplier(factor: i32) -> impl Fn(i32) -> i32\` returning a closure that multiplies its argument by \`factor\`. The returned closure must keep working after \`multiplier\` returns.`,
    `pub fn multiplier(factor: i32) -> impl Fn(i32) -> i32 {
    // Return a closure that captures factor
    todo!()
}`,
    `pub fn multiplier(factor: i32) -> impl Fn(i32) -> i32 {
    move |x| x * factor
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn multiplies_by_the_captured_factor() {
        let triple = multiplier(3);
        assert_eq!(triple(7), 21);
        assert_eq!(triple(0), 0);
    }

    #[test]
    fn each_multiplier_is_independent() {
        let double = multiplier(2);
        let ten_x = multiplier(10);
        assert_eq!(double(5), 10);
        assert_eq!(ten_x(5), 50);
    }
}
`,
    [
      "\`move |x| x * factor\` takes ownership of `factor` so the closure outlives the function.",
      "Without `move`, the closure would only borrow `factor` and fail to compile.",
    ],
  ),
  makeSpec(
    61,
    "rust-fundamentals-closure-types-61",
    "Closure Types",
    6,
    "ADVANCED",
    `# Closure Types

Closures come in three flavors based on how they capture:

- \`Fn\` — only reads captured values.
- \`FnMut\` — mutates captured values; needs a \`mut\` binding to call.
- \`FnOnce\` — consumes captured values; can only be called once.

Implement three functions:

1. \`pub fn call_once<F: FnOnce() -> u32>(f: F) -> u32\` — calls \`f\` once and returns its result.
2. \`pub fn call_twice<F: FnMut() -> u32>(mut f: F) -> u32\` — calls \`f\` twice and returns the sum.
3. \`pub fn call_any<F: Fn() -> u32>(f: F) -> u32\` — calls \`f\` and returns its result.`,
    `pub fn call_once<F: FnOnce() -> u32>(f: F) -> u32 {
    todo!()
}

pub fn call_twice<F: FnMut() -> u32>(mut f: F) -> u32 {
    todo!()
}

pub fn call_any<F: Fn() -> u32>(f: F) -> u32 {
    todo!()
}`,
    `pub fn call_once<F: FnOnce() -> u32>(f: F) -> u32 {
    f()
}

pub fn call_twice<F: FnMut() -> u32>(mut f: F) -> u32 {
    let first = f();
    let second = f();
    first + second
}

pub fn call_any<F: Fn() -> u32>(f: F) -> u32 {
    f()
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn once_consumes_the_closure() {
        let captured = String::from("value");
        let result = call_once(move || captured.len() as u32);
        assert_eq!(result, 5);
    }

    #[test]
    fn mut_reuses_the_closure() {
        let counter = {
            let mut n = 0;
            move || {
                n += 1;
                n
            }
        };
        assert_eq!(call_twice(counter), 3); // 1 + 2
    }

    #[test]
    fn fn_closures_are_repeatable() {
        assert_eq!(call_any(|| 6 * 7), 42);
    }
}
`,
    [
      "All three bodies are just calls — the differences are in the bounds.",
      "The `FnMut` test relies on calling the same closure twice; `FnOnce` could not do that.",
    ],
  ),
  makeSpec(
    62,
    "rust-fundamentals-iterators-62",
    "Iterators",
    6,
    "BEGINNER",
    `# Iterators

Iterator adaptors are lazy: \`filter\`, \`map\`, and friends build a pipeline that only runs when collected or consumed.

Implement \`pub fn squares_of_evens(numbers: &[i32]) -> Vec<i32>\` returning the squares of all even numbers, in order. Use \`filter\` + \`map\` + \`collect\`.`,
    `pub fn squares_of_evens(numbers: &[i32]) -> Vec<i32> {
    // Build a lazy pipeline, then collect
    todo!()
}`,
    `pub fn squares_of_evens(numbers: &[i32]) -> Vec<i32> {
    numbers
        .iter()
        .copied()
        .filter(|n| n % 2 == 0)
        .map(|n| n * n)
        .collect()
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn squares_the_even_numbers() {
        assert_eq!(squares_of_evens(&[1, 2, 3, 4, 5]), vec![4, 16]);
    }

    #[test]
    fn handles_empty_input() {
        assert!(squares_of_evens(&[]).is_empty());
    }
}
`,
    [
      "\`.filter\` keeps elements, \`.map\` transforms them, \`.collect()\` materializes the `Vec`.",
      "\`.copied()\` first so the closure receives `i32` values, not references.",
    ],
  ),
  makeSpec(
    63,
    "rust-fundamentals-unique-items-63",
    "Unique Items",
    6,
    "INTERMEDIATE",
    `# Unique Items

\`.dedup()\` removes **consecutive** duplicates, and \`.sort()\` groups equal values together — combining them yields the unique set in sorted order.

Implement \`pub fn unique_sorted(items: &[i32]) -> Vec<i32>\` returning the unique values in ascending order.`,
    `pub fn unique_sorted(items: &[i32]) -> Vec<i32> {
    // Copy to a Vec, then sort and dedup
    todo!()
}`,
    `pub fn unique_sorted(items: &[i32]) -> Vec<i32> {
    let mut values = items.to_vec();
    values.sort();
    values.dedup();
    values
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn removes_duplicates_and_sorts() {
        assert_eq!(unique_sorted(&[3, 1, 2, 3, 1, 5]), vec![1, 2, 3, 5]);
    }

    #[test]
    fn already_sorted_input_stays_clean() {
        assert_eq!(unique_sorted(&[2, 2, 2]), vec![2]);
    }
}
`,
    [
      "Slice iterators yield references; `to_vec()` (or `iter().copied().collect()`) gives an owned `Vec`.",
      "Sort **first** — `dedup` only removes neighbors, so unsorted input would keep duplicates.",
    ],
  ),
];
