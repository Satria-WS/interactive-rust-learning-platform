import type { ChallengeSpec } from "./types";
import { makeSpec } from "./make-spec";

export const BATCH_C2A: ChallengeSpec[] = [
  makeSpec(
    44,
    "rust-fundamentals-unwrap-and-expect-44",
    "unwrap and expect",
    3,
    "INTERMEDIATE",
    `# unwrap and expect

\`.unwrap()\` returns the inner value or panics. \`.expect("message")\` does the same but with a custom panic message. Both are fine in prototypes and tests — just not in code that must survive bad input.

Implement two functions that assume valid input:

1. \`loud_parse(input: &str) -> i32\` — parse an \`i32\`, panicking with the message \`"input should be a number"\` on failure (use \`expect\`).
2. \`first_or_panic(items: Vec<i32>) -> i32\` — return the first element, panicking if empty (use \`unwrap\`).`,
    `pub fn loud_parse(input: &str) -> i32 {
    // Use .expect("input should be a number")
    todo!()
}

pub fn first_or_panic(items: Vec<i32>) -> i32 {
    // Use .unwrap()
    todo!()
}`,
    `pub fn loud_parse(input: &str) -> i32 {
    input
        .parse::<i32>()
        .expect("input should be a number")
}

pub fn first_or_panic(items: Vec<i32>) -> i32 {
    items.into_iter().next().unwrap()
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn parses_valid_input() {
        assert_eq!(loud_parse("42"), 42);
    }

    #[test]
    #[should_panic(expected = "input should be a number")]
    fn panics_with_a_message() {
        loud_parse("nope");
    }

    #[test]
    fn first_element_of_a_populated_vec() {
        assert_eq!(first_or_panic(vec![9, 3]), 9);
    }

    #[test]
    #[should_panic]
    fn panics_on_an_empty_vec() {
        first_or_panic(vec![]);
    }
}
`,
    [
      "\`.expect(msg)\` panics with your message; \`.unwrap()\` panics with a generic one.",
      "\`.next()\` on an iterator returns \`Option\`, so \`unwrap\` panics when the vec is empty.",
    ],
  ),
  makeSpec(
    45,
    "rust-fundamentals-traits-45",
    "Traits",
    4,
    "BEGINNER",
    `# Traits

A trait declares shared behavior; types \`impl\` it to opt in.

\`\`\`rust
trait Summary {
    fn summarize(&self) -> String;
}
\`\`\`

Define a trait \`Summary\` with a method \`summarize(&self) -> String\`. Define a struct \`Post { title: String, author: String }\` and implement \`Summary\` for it so \`summarize\` returns \`"{title} by {author}"\`.`,
    `// Define the trait and struct here

impl Summary for Post {
    // summarize goes here
}`,
    `trait Summary {
    fn summarize(&self) -> String;
}

struct Post {
    title: String,
    author: String,
}

impl Summary for Post {
    fn summarize(&self) -> String {
        format!("{} by {}", self.title, self.author)
    }
}
`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn summarizes_posts() {
        let post = Post {
            title: String::from("Rust Basics"),
            author: String::from("ada"),
        };
        assert_eq!(post.summarize(), "Rust Basics by ada");
    }
}
`,
    [
      "Trait method signatures end with `;` — the body lives in the `impl` block.",
      "`format!(\"{} by {}\", self.title, self.author)` builds the string.",
    ],
  ),
  makeSpec(
    46,
    "rust-fundamentals-generics-46",
    "Generics",
    4,
    "BEGINNER",
    `# Generics

Generic functions and structs work with any type, decided at compile time (monomorphization).

\`\`\`rust
fn pair<T>(first: T, second: T) -> Pair<T> { Pair { first, second } }
\`\`\`

Define a generic struct \`Pair<T> { first: T, second: T }\`, then implement \`swap_pair<T>(pair: Pair<T>) -> Pair<T>\` returning the pair with its values exchanged. The tests use it with both \`i32\` and \`String\`.`,
    `// Define the generic struct here

pub fn swap_pair<T>(pair: Pair<T>) -> Pair<T> {
    todo!()
}`,
    `#[derive(Debug, PartialEq)]
struct Pair<T> {
    first: T,
    second: T,
}

pub fn swap_pair<T>(pair: Pair<T>) -> Pair<T> {
    Pair {
        first: pair.second,
        second: pair.first,
    }
}
`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn swaps_integers() {
        assert_eq!(swap_pair(Pair { first: 1, second: 2 }), Pair { first: 2, second: 1 });
    }

    #[test]
    fn swaps_strings() {
        assert_eq!(
            swap_pair(Pair { first: String::from("a"), second: String::from("b") }),
            Pair { first: String::from("b"), second: String::from("a") }
        );
    }
}
`,
    [
      "The `<T>` after `struct Pair` makes the struct generic; methods repeat it. The tests compare pairs, so derive `Debug` and `PartialEq`.",
      "One implementation serves every type — the compiler generates a version per use.",
    ],
  ),
  makeSpec(
    47,
    "rust-fundamentals-trait-bounds-47",
    "Trait Bounds",
    4,
    "BEGINNER",
    `# Trait Bounds

Generic types can be **bounded** to only support certain operations: \`T: PartialOrd\` allows comparison.

Implement \`largest<T: PartialOrd + Copy>(list: &[T]) -> T\` returning the largest element. The list is guaranteed non-empty by the tests. (This is the classic example from the Rust book.)`,
    `pub fn largest<T: PartialOrd + Copy>(list: &[T]) -> T {
    // Track the current largest and compare
    todo!()
}`,
    `pub fn largest<T: PartialOrd + Copy>(list: &[T]) -> T {
    let mut largest = list[0];
    for &item in list {
        if item > largest {
            largest = item;
        }
    }
    largest
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn finds_largest_integers() {
        assert_eq!(largest(&[4, 2, 9, 1]), 9);
        assert_eq!(largest(&[-7, -1]), -1);
    }

    #[test]
    fn works_with_strings_too() {
        assert_eq!(largest(&["rust", "go", "zig"]), "zig");
    }
}
`,
    [
      "`Copy` lets you read values out of the slice without moving them.",
      "`for &item in list` destructures each `&T` into a `T` thanks to the `Copy` bound.",
    ],
  ),
  makeSpec(
    48,
    "rust-fundamentals-the-asref-trait-48",
    "The AsRef Trait",
    4,
    "INTERMEDIATE",
    `# The AsRef Trait

\`AsRef<T>\` is a cheap reference conversion: \`String\` and \`&str\` both implement \`AsRef<str>\`. Bounding on it lets one function accept many string-like types.

Implement \`text_length(value: &impl AsRef<str>) -> usize\` returning the length of the borrowed string. The tests call it with both a \`String\` and a \`&str\`.`,
    `pub fn text_length(value: &impl AsRef<str>) -> usize {
    // Convert with as_ref(), then measure
    todo!()
}`,
    `pub fn text_length(value: &impl AsRef<str>) -> usize {
    value.as_ref().len()
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn accepts_strings() {
        assert_eq!(text_length(&String::from("rust")), 4);
    }

    #[test]
    fn accepts_str_references() {
        assert_eq!(text_length(&"go"), 2);
    }
}
`,
    [
      "\`.as_ref()\` borrows a \`&str\` out of whatever type you were given.",
      "This avoids forcing callers to convert types before calling your function.",
    ],
  ),
  makeSpec(
    49,
    "rust-fundamentals-the-from-trait-49",
    "The From Trait",
    4,
    "INTERMEDIATE",
    `# The From Trait

Implementing \`From<Other>\` for your type gives you a standard conversion (and \`Into\` for free, via the blanket impl).

Define a struct \`Bytes(u16)\`, then implement \`From<u8> for Bytes\` so any \`u8\` can widen into it.`,
    `// Define the struct here

impl From<u8> for Bytes {
    // from goes here
}`,
    `#[derive(Debug, PartialEq)]
struct Bytes(u16);

impl From<u8> for Bytes {
    fn from(value: u8) -> Self {
        Bytes(value as u16)
    }
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn widens_u8_into_bytes() {
        assert_eq!(Bytes::from(200u8), Bytes(200));
        assert_eq!(Bytes::from(0u8), Bytes(0));
    }
}
`,
    [
      "The method signature is `fn from(value: u8) -> Self`.",
      "`assert_eq!` needs `Debug` and `PartialEq` on `Bytes`, so add `#[derive(Debug, PartialEq)]` above the struct.",
    ],
  ),
];
