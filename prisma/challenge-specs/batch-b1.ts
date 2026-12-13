import type { ChallengeSpec } from "./types";
import { makeSpec } from "./make-spec";

export const BATCH_B1: ChallengeSpec[] = [
  makeSpec(
    13,
    "rust-fundamentals-ownership-13",
    "Ownership",
    1,
    "BEGINNER",
    `# Ownership

Every value in Rust has a single **owner**. When the owner goes out of scope, the value is dropped. Passing an owned value to a function *moves* it: the caller can no longer use it.

\`\`\`rust
let s = String::from("hi");
take(s); // s is moved here
// println!("{}", s); // compile error: s was moved
\`\`\`

Implement \`take_ownership(text: String) -> String\` so it returns the text in uppercase. The tests call it twice with fresh strings, which is only legal because ownership moves into the function each time.`,
    `pub fn take_ownership(text: String) -> String {
    // Return the text in uppercase
    todo!()
}`,
    `pub fn take_ownership(text: String) -> String {
    text.to_uppercase()
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn moves_and_transforms() {
        assert_eq!(take_ownership(String::from("hello")), "HELLO");
        assert_eq!(take_ownership(String::from("rust")), "RUST");
    }
}
`,
    [
      "After `take(s)` moves `s` into the function, the caller cannot use `s` again.",
      "`text.to_uppercase()` consumes the `String` and returns a new one.",
    ],
  ),
  makeSpec(
    14,
    "rust-fundamentals-mutable-references-14",
    "Mutable References",
    1,
    "BEGINNER",
    `# Mutable References

A \`&mut T\` lets a function modify a value it does not own. There can only be **one** mutable reference (or any number of immutable ones) to a value at a time.

Implement \`add_exclamation(text: &mut String)\` so it appends \`"!"\` to the string.

\`\`\`rust
let mut greeting = String::from("Hi");
add_exclamation(&mut greeting);
assert_eq!(greeting, "Hi!");
\`\`\``,
    `pub fn add_exclamation(text: &mut String) {
    // Append "!" to the borrowed string
    todo!()
}`,
    `pub fn add_exclamation(text: &mut String) {
    text.push('!');
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn appends_exclamation() {
        let mut greeting = String::from("Hi");
        add_exclamation(&mut greeting);
        assert_eq!(greeting, "Hi!");
    }

    #[test]
    fn can_be_called_repeatedly() {
        let mut text = String::from("rust");
        add_exclamation(&mut text);
        add_exclamation(&mut text);
        assert_eq!(text, "rust!!");
    }
}
`,
    [
      "The caller must pass `&mut value`; the function receives `&mut String`.",
      "`String::push` adds a single character in place.",
    ],
  ),
  makeSpec(
    15,
    "rust-fundamentals-ownership-rules-15",
    "Ownership Rules",
    1,
    "BEGINNER",
    `# Ownership Rules

Rust enforces three ownership rules at compile time:

1. Each value has exactly one owner.
2. You can have either one \`&mut T\` or any number of \`&T\`, not both.
3. References must always be valid.

Borrowing with \`&T\` lets you read a value without taking ownership — the owner stays usable afterwards.

Implement \`word_count(text: &str) -> usize\` (borrow and count words split by whitespace), and \`shout(text: &str) -> String\` (borrow, return an owned uppercase copy). The tests reuse \`text\` after calling both, which is only possible because both borrow.`,
    `pub fn word_count(text: &str) -> usize {
    // Count whitespace-separated words
    todo!()
}

pub fn shout(text: &str) -> String {
    // Return an owned, uppercase copy
    todo!()
}`,
    `pub fn word_count(text: &str) -> usize {
    text.split_whitespace().count()
}

pub fn shout(text: &str) -> String {
    text.to_uppercase()
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn counts_words_without_moving() {
        let text = String::from("hello rich rust world");
        assert_eq!(word_count(&text), 4);
        assert_eq!(text, "hello rich rust world");
    }

    #[test]
    fn shout_borrows_then_returns_owned() {
        let text = String::from("rust");
        assert_eq!(shout(&text), "RUST");
        assert_eq!(word_count(&text), 1);
    }
}
`,
    [
      "`&str` parameters borrow; the caller keeps ownership of the `String`.",
      "`split_whitespace().count()` handles runs of spaces for free.",
    ],
  ),
  makeSpec(
    16,
    "rust-fundamentals-character-counting-string-16",
    "Character Counting String",
    1,
    "BEGINNER",
    `# Character Counting String

\`str\` is UTF-8 encoded. \`text.len()\` returns the number of **bytes**, while \`text.chars().count()\` returns the number of **characters** (user-perceptual graphemes aside). For text with accented characters these differ!

Implement two functions:

1. \`char_count(text: &str) -> usize\` — the number of characters.
2. \`byte_count(text: &str) -> usize\` — the number of bytes (\`text.len()\`).

\`char_count("café")\` is \`4\` but \`byte_count("café")\` is \`5\`.`,
    `pub fn char_count(text: &str) -> usize {
    todo!()
}

pub fn byte_count(text: &str) -> usize {
    todo!()
}`,
    `pub fn char_count(text: &str) -> usize {
    text.chars().count()
}

pub fn byte_count(text: &str) -> usize {
    text.len()
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn ascii_is_the_same_for_both() {
        assert_eq!(char_count("rust"), 4);
        assert_eq!(byte_count("rust"), 4);
    }

    #[test]
    fn unicode_differs_between_chars_and_bytes() {
        assert_eq!(char_count("café"), 4);
        assert_eq!(byte_count("café"), 5);
    }
}
`,
    [
      "`'é'` is encoded as two bytes in UTF-8, so `len()` sees 5 for `\"café\"`.",
      "`chars()` yields one `char` per Unicode scalar value.",
    ],
  ),
  makeSpec(
    17,
    "rust-fundamentals-slices-17",
    "Slices",
    1,
    "BEGINNER",
    `# Slices

A slice is a borrowed view into a contiguous run of values: \`&str\` slices a string, \`&[i32]\` slices an array or vector.

Implement two functions:

1. \`after_first_space(text: &str) -> &str\` — return the part of the string after the first space. If there is no space, return the whole string.
2. \`tail(numbers: &[i32]) -> &[i32]\` — return everything after the first element. An empty or single-element slice should return an empty slice, not panic.`,
    `pub fn after_first_space(text: &str) -> &str {
    todo!()
}

pub fn tail(numbers: &[i32]) -> &[i32] {
    // Careful: numbers may be empty
    todo!()
}`,
    `pub fn after_first_space(text: &str) -> &str {
    match text.find(' ') {
        Some(index) => &text[index + 1..],
        None => text,
    }
}

pub fn tail(numbers: &[i32]) -> &[i32] {
    if numbers.is_empty() {
        &[]
    } else {
        &numbers[1..]
    }
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn slices_after_first_space() {
        assert_eq!(after_first_space("hello rust"), "rust");
        assert_eq!(after_first_space("nosearch"), "nosearch");
    }

    #[test]
    fn tail_skips_first_element() {
        assert_eq!(tail(&[1, 2, 3]), &[2, 3]);
        assert_eq!(tail(&[9]), &[]);
        assert_eq!(tail(&[]), &[]);
    }
}
`,
    [
      "`text.find(' ')` returns `Option<usize>`; combine it with a `match`.",
      "Slicing out of range panics — guard the empty case before indexing.",
    ],
  ),
  makeSpec(
    18,
    "rust-fundamentals-slice-manipulation-18",
    "Slice Manipulation",
    1,
    "INTERMEDIATE",
    `# Slice Manipulation

Slices can be split at any index with the \`split_at\` method, and strings support \`find\`.

Implement \`split_at_word(text: &str) -> (&str, &str)\` so it splits a sentence at the first space and returns \`(first_word, rest)\`. If there is no space, return the whole text and an empty string.

\`split_at_word("rust is great")\` should return \`("rust", "is great")\`.`,
    `pub fn split_at_word(text: &str) -> (&str, &str) {
    todo!()
}`,
    `pub fn split_at_word(text: &str) -> (&str, &str) {
    match text.find(' ') {
        Some(index) => (&text[..index], &text[index + 1..]),
        None => (text, ""),
    }
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn splits_at_first_space() {
        assert_eq!(split_at_word("rust is great"), ("rust", "is great"));
    }

    #[test]
    fn no_space_returns_whole_and_empty() {
        assert_eq!(split_at_word("solo"), ("solo", ""));
    }

    #[test]
    fn splits_on_later_spaces_too() {
        assert_eq!(split_at_word("a b c"), ("a", "b c"));
    }
}
`,
    [
      "`split_at(index)` returns `(&str, &str)` — left part includes the slice end at `index`.",
      "`find` gives the byte index of the first space; splitting there keeps the remainder intact.",
    ],
  ),
  makeSpec(
    19,
    "rust-fundamentals-structs-19",
    "Structs",
    2,
    "BEGINNER",
    `# Structs

Structs group related values into a custom type:

\`\`\`rust
struct Point {
    x: i32,
    y: i32,
}
let p = Point { x: 3, y: 4 };
\`\`\`

Define a struct \`Point\` with fields \`x: i32\` and \`y: i32\`, then implement \`distance_squared(point: Point) -> i32\` returning \`x*x + y*y\`.

\`distance_squared(Point { x: 3, y: 4 })\` should return \`25\`.`,
    `// Define the Point struct here

pub fn distance_squared(point: Point) -> i32 {
    todo!()
}`,
    `struct Point {
    x: i32,
    y: i32,
}

pub fn distance_squared(point: Point) -> i32 {
    point.x * point.x + point.y * point.y
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn computes_distance_squared() {
        assert_eq!(distance_squared(Point { x: 3, y: 4 }), 25);
        assert_eq!(distance_squared(Point { x: 0, y: 0 }), 0);
        assert_eq!(distance_squared(Point { x: -2, y: 5 }), 29);
    }
}
`,
    [
      "Field access uses dot notation: `point.x`.",
      "The struct definition goes at the top level of the file, before the function.",
    ],
  ),
  makeSpec(
    20,
    "rust-fundamentals-tuple-structs-20",
    "Tuple Structs",
    2,
    "BEGINNER",
    `# Tuple Structs

A tuple struct is a struct with a type name but no field names:

\`\`\`rust
struct Color(u8, u8, u8);
let red = Color(255, 0, 0);
\`\`\`

Define a tuple struct \`Color(u8, u8, u8)\` representing RGB values, then implement \`brightness(color: Color) -> u8\` returning the average of the three channels, rounded toward zero.

\`brightness(Color(255, 0, 0))\` should return \`85\` (255 / 3 = 85).`,
    `// Define the tuple struct here

pub fn brightness(color: Color) -> u8 {
    todo!()
}`,
    `struct Color(u8, u8, u8);

pub fn brightness(color: Color) -> u8 {
    ((color.0 as u32 + color.1 as u32 + color.2 as u32) / 3) as u8
}
`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn averages_channels() {
        assert_eq!(brightness(Color(255, 0, 0)), 85);
        assert_eq!(brightness(Color(90, 90, 90)), 90);
        assert_eq!(brightness(Color(0, 0, 0)), 0);
    }
}
`,
    [
      "Tuple struct fields are accessed with `.0`, `.1`, `.2`.",
      "Cast each channel to `u32` before adding so the sum cannot overflow `u8`.",
    ],
  ),
  makeSpec(
    21,
    "rust-fundamentals-constructors-21",
    "Constructors",
    2,
    "BEGINNER",
    `# Constructors

Rust has no constructor syntax — instead you write **associated functions** (functions inside an \`impl\` block without \`self\`). By convention the main one is called \`new\`.

Define a struct \`Rectangle { width: f64, height: f64 }\` with an associated function:

1. \`Rectangle::new(width: f64, height: f64) -> Rectangle\`
2. \`Rectangle::square(side: f64) -> Rectangle\` — a rectangle with equal sides.`,
    `// Define the struct and its impl block here

impl Rectangle {
    // new and square go here
}`,
    `struct Rectangle {
    width: f64,
    height: f64,
}

impl Rectangle {
    fn new(width: f64, height: f64) -> Rectangle {
        Rectangle { width, height }
    }

    fn square(side: f64) -> Rectangle {
        Rectangle::new(side, side)
    }
}
`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn new_stores_both_fields() {
        let rect = Rectangle::new(2.0, 3.0);
        assert_eq!(rect.width, 2.0);
        assert_eq!(rect.height, 3.0);
    }

    #[test]
    fn square_has_equal_sides() {
        let rect = Rectangle::square(5.0);
        assert_eq!(rect.width, 5.0);
        assert_eq!(rect.height, 5.0);
    }
}
`,
    [
      "Associated functions are called with `::`, not `.`: `Rectangle::new(2.0, 3.0)`.",
      "Field shorthand `{ width, height }` works when the variable names match the field names.",
    ],
  ),
];
