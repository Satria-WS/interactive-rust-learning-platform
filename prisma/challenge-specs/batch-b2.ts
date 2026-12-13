import type { ChallengeSpec } from "./types";
import { makeSpec } from "./make-spec";

export const BATCH_B2: ChallengeSpec[] = [
  makeSpec(
    22,
    "rust-fundamentals-unit-structs-22",
    "Unit Structs",
    2,
    "BEGINNER",
    `# Unit Structs

A struct with no fields is a **unit struct**. It gives a named type without storing any data — useful for markers, traits, or type-state patterns.

\`\`\`rust
struct Marker;
let m = Marker;
\`\`\`

Define a unit struct \`Ping\`, then implement \`ping() -> Ping\` which constructs one, and \`is_ping(value: Ping) -> bool\` which uses pattern matching to confirm the value is a \`Ping\`.`,
    `// Define the unit struct here

pub fn ping() -> Ping {
    todo!()
}

pub fn is_ping(value: Ping) -> bool {
    // Use pattern matching
    todo!()
}`,
    `struct Ping;

pub fn ping() -> Ping {
    Ping
}

pub fn is_ping(value: Ping) -> bool {
    match value {
        Ping => true,
    }
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn constructs_and_matches() {
        let marker = ping();
        assert!(is_ping(marker));
    }
}
`,
    [
      "A unit struct is written `struct Ping;` and constructed as just `Ping`.",
      "The `match` has a single pattern, so it always returns `true` — the point is that the type is matchable.",
    ],
  ),
  makeSpec(
    23,
    "rust-fundamentals-methods-on-structs-23",
    "Methods on Structs",
    2,
    "BEGINNER",
    `# Methods on Structs

Methods live in an \`impl\` block and take \`self\`. Use \`&self\` to read, \`&mut self\` to modify, and \`self\` to consume.

Define a struct \`Counter { count: i32 }\` and implement:

1. \`Counter::new() -> Counter\` — starts at \`0\`.
2. \`increment(&mut self)\` — adds \`1\`.
3. \`value(&self) -> i32\` — returns the current count.`,
    `// Define the struct and impl block here`,
    `struct Counter {
    count: i32,
}

impl Counter {
    fn new() -> Counter {
        Counter { count: 0 }
    }

    fn increment(&mut self) {
        self.count += 1;
    }

    fn value(&self) -> i32 {
        self.count
    }
}
`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn starts_at_zero() {
        assert_eq!(Counter::new().value(), 0);
    }

    #[test]
    fn increments_accumulate() {
        let mut counter = Counter::new();
        counter.increment();
        counter.increment();
        counter.increment();
        assert_eq!(counter.value(), 3);
    }
}
`,
    [
      "`&mut self` is required for any method that changes the struct.",
      "Inside methods, fields are accessed through `self.count`.",
    ],
  ),
  makeSpec(
    24,
    "rust-fundamentals-deriving-debug-traits-24",
    "Deriving Debug Traits",
    2,
    "BEGINNER",
    `# Deriving Debug Traits

\`#[derive(Debug)]\` automatically implements the \`Debug\` trait, which powers the \`{:?}\` formatting. Without it, printing a struct with \`{:?}\` is a compile error.

Define a struct \`User { name: String, age: u8 }\` marked \`#[derive(Debug)]\`, then implement \`describe(user: &User) -> String\` returning \`format!("{:?}", user)\`.

For \`User { name: "ada", age: 36 }\` the Debug output is exactly \`User { name: "ada", age: 36 }\`.`,
    `// Define the derived struct here

pub fn describe(user: &User) -> String {
    todo!()
}`,
    `#[derive(Debug)]
struct User {
    name: String,
    age: u8,
}

pub fn describe(user: &User) -> String {
    format!("{:?}", user)
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn debug_output_is_stable() {
        assert_eq!(
            describe(&User { name: String::from("ada"), age: 36 }),
            "User { name: \\\"ada\\\", age: 36 }"
        );
    }
}
`,
    [
      "The derive attribute goes directly above the struct definition.",
      "`format!(\"{:?}\", user)` uses the derived Debug implementation.",
    ],
  ),
  makeSpec(
    25,
    "rust-fundamentals-enums-25",
    "Enums",
    3,
    "BEGINNER",
    `# Enums

An enum defines a type that can be one of several variants:

\`\`\`rust
enum Direction {
    Up,
    Down,
    Left,
    Right,
}
\`\`\`

Define an enum \`Direction\` with variants \`Up\`, \`Down\`, \`Left\`, and \`Right\`, then implement \`opposite(direction: Direction) -> Direction\` returning the opposing direction (Up ↔ Down, Left ↔ Right).`,
    `// Define the enum here

pub fn opposite(direction: Direction) -> Direction {
    // Use match
    todo!()
}`,
    `#[derive(Debug, PartialEq)]
enum Direction {
    Up,
    Down,
    Left,
    Right,
}

pub fn opposite(direction: Direction) -> Direction {
    match direction {
        Direction::Up => Direction::Down,
        Direction::Down => Direction::Up,
        Direction::Left => Direction::Right,
        Direction::Right => Direction::Left,
    }
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn opposites_pair_up() {
        assert_eq!(opposite(Direction::Up), Direction::Down);
        assert_eq!(opposite(Direction::Down), Direction::Up);
        assert_eq!(opposite(Direction::Left), Direction::Right);
        assert_eq!(opposite(Direction::Right), Direction::Left);
    }

    #[test]
    fn oppositing_twice_is_identity() {
        assert_eq!(opposite(opposite(Direction::Up)), Direction::Up);
    }
}
`,
    [
      "Variants are referenced with the enum name: `Direction::Up`.",
      "A `match` over all variants is exhaustive — no default case needed.",
    ],
  ),
  makeSpec(
    26,
    "rust-fundamentals-playing-cards-26",
    "Playing Cards",
    3,
    "BEGINNER",
    `# Playing Cards

Enums can carry data. Each variant may hold its own values:

\`\`\`rust
enum Shape {
    Circle(f64),
    Square(f64),
}
\`\`\`

Define an enum \`Card\` with three variants:

- \`Number(u8)\` — cards 2 through 10
- \`Face(char)\` — \`'J'\`, \`'Q'\`, or \`'K'\`
- \`Ace\`

Then implement \`card_value(card: &Card) -> u8\`: \`Ace\` is worth \`1\`, \`Face\` is worth \`10\`, and \`Number(n)\` is worth \`n\`.`,
    `// Define the enum here

pub fn card_value(card: &Card) -> u8 {
    todo!()
}`,
    `enum Card {
    Number(u8),
    Face(char),
    Ace,
}

pub fn card_value(card: &Card) -> u8 {
    match card {
        Card::Number(n) => *n,
        Card::Face(_) => 10,
        Card::Ace => 1,
    }
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn numbers_keep_their_value() {
        assert_eq!(card_value(&Card::Number(7)), 7);
    }

    #[test]
    fn faces_are_worth_ten() {
        assert_eq!(card_value(&Card::Face('K')), 10);
        assert_eq!(card_value(&Card::Face('Q')), 10);
    }

    #[test]
    fn ace_is_worth_one() {
        assert_eq!(card_value(&Card::Ace), 1);
    }
}
`,
    [
      "In the match arms, `Card::Number(n)` binds `n` as `&u8` — use `*n` to copy the value.",
      "`Card::Face(_)` ignores the character because every face is worth 10.",
    ],
  ),
  makeSpec(
    27,
    "rust-fundamentals-complex-enums-27",
    "Complex Enums",
    3,
    "INTERMEDIATE",
    `# Complex Enums

Variants can hold tuples or named fields, and an enum can mix all of these:

\`\`\`rust
enum Message {
    Quit,
    Move { x: i32, y: i32 },
    Write(String),
}
\`\`\`

Define an enum \`Message\` with variants:

- \`Quit\`
- \`Move { x: i32, y: i32 }\`
- \`Write(String)\`

Then implement \`describe(message: &Message) -> String\` returning \`"quit"\`, \`"move"\`, or \`"write"\` for the corresponding variant.`,
    `// Define the enum here

pub fn describe(message: &Message) -> String {
    todo!()
}`,
    `enum Message {
    Quit,
    Move { x: i32, y: i32 },
    Write(String),
}

pub fn describe(message: &Message) -> String {
    match message {
        Message::Quit => String::from("quit"),
        Message::Move { x: _, y: _ } => String::from("move"),
        Message::Write(_) => String::from("write"),
    }
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn describes_each_variant() {
        assert_eq!(describe(&Message::Quit), "quit");
        assert_eq!(describe(&Message::Move { x: 1, y: 2 }), "move");
        assert_eq!(
            describe(&Message::Write(String::from("hi"))),
            "write"
        );
    }
}
`,
    [
      "Named-field variants match with `Message::Move { x: _, y: _ }` (or by name).",
      "Tuple variants match with `Message::Write(_)` when the data is irrelevant.",
    ],
  ),
  makeSpec(
    28,
    "rust-fundamentals-methods-on-enums-28",
    "Methods on Enums",
    3,
    "INTERMEDIATE",
    `# Methods on Enums

Enums support \`impl\` blocks just like structs.

Define an enum \`Status\` with variants \`Idle\`, \`Running\`, and \`Failed\`, then implement:

1. \`label(&self) -> &'static str\` — returns \`"idle"\`, \`"running"\`, or \`"failed"\`.
2. \`is_finished(&self) -> bool\` — true only for \`Failed\`.`,
    `// Define the enum and impl block here`,
    `enum Status {
    Idle,
    Running,
    Failed,
}

impl Status {
    fn label(&self) -> &'static str {
        match self {
            Status::Idle => "idle",
            Status::Running => "running",
            Status::Failed => "failed",
        }
    }

    fn is_finished(&self) -> bool {
        matches!(self, Status::Failed)
    }
}
`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn labels_match_variants() {
        assert_eq!(Status::Idle.label(), "idle");
        assert_eq!(Status::Running.label(), "running");
        assert_eq!(Status::Failed.label(), "failed");
    }

    #[test]
    fn only_failed_is_finished() {
        assert!(!Status::Idle.is_finished());
        assert!(!Status::Running.is_finished());
        assert!(Status::Failed.is_finished());
    }
}
`,
    [
      "`matches!(self, Status::Failed)` is shorthand for a boolean match.",
      "The `match self` arms must cover all three variants.",
    ],
  ),
  makeSpec(
    29,
    "rust-fundamentals-deriving-partialeq-29",
    "Deriving PartialEq",
    3,
    "BEGINNER",
    `# Deriving PartialEq

\`#[derive(PartialEq)]\` implements \`==\` and \`!=\` by comparing every field. It is one of the most commonly derived traits, alongside \`Debug\` and \`Clone\`.

Define a struct \`Version { major: u8, minor: u8 }\` deriving \`PartialEq\` and \`Debug\`, then implement \`is_newer(a: &Version, b: &Version) -> bool\` returning true when \`a\` is strictly newer (higher major, or same major with higher minor).`,
    `// Define the struct with derives here

pub fn is_newer(a: &Version, b: &Version) -> bool {
    todo!()
}`,
    `#[derive(PartialEq, Debug)]
struct Version {
    major: u8,
    minor: u8,
}

pub fn is_newer(a: &Version, b: &Version) -> bool {
    if a.major != b.major {
        return a.major > b.major;
    }
    a.minor > b.minor
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn equality_is_derived() {
        assert_eq!(Version { major: 1, minor: 2 }, Version { major: 1, minor: 2 });
        assert_ne!(Version { major: 1, minor: 2 }, Version { major: 2, minor: 1 });
    }

    #[test]
    fn newer_compares_fields() {
        assert!(is_newer(
            &Version { major: 2, minor: 0 },
            &Version { major: 1, minor: 9 }
        ));
        assert!(!is_newer(
            &Version { major: 1, minor: 1 },
            &Version { major: 1, minor: 1 }
        ));
        assert!(is_newer(
            &Version { major: 1, minor: 2 },
            &Version { major: 1, minor: 1 }
        ));
    }
}
`,
    [
      "Derives stack: `#[derive(PartialEq, Debug)]`.",
      "Major version wins first; only compare minor when majors are equal.",
    ],
  ),
  makeSpec(
    30,
    "rust-fundamentals-if-let-enums-30",
    "If Let Enums",
    3,
    "BEGINNER",
    `# If Let Enums

\`if let\` handles **one** variant at a time without writing a full \`match\`:

\`\`\`rust
if let Shape::Circle(radius) = shape {
    // radius is bound here
}
\`\`\`

Define an enum \`Shape\` with variants \`Circle(f64)\` and \`Square(f64)\`, then implement \`area_if_circle(shape: &Shape) -> Option<f64>\` returning the circle's area (\`PI * r * r\`) only for the \`Circle\` variant, and \`None\` for anything else. Use \`if let\`, not \`match\`.`,
    `// Define the enum here

pub fn area_if_circle(shape: &Shape) -> Option<f64> {
    // Use if let
    todo!()
}`,
    `#[derive(Debug, PartialEq)]
enum Shape {
    Circle(f64),
    Square(f64),
}

pub fn area_if_circle(shape: &Shape) -> Option<f64> {
    if let Shape::Circle(radius) = shape {
        Some(std::f64::consts::PI * radius * radius)
    } else {
        None
    }
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn circles_have_area() {
        let area = area_if_circle(&Shape::Circle(1.0)).expect("circle should have area");
        assert!((area - std::f64::consts::PI).abs() < 1e-10);
    }

    #[test]
    fn squares_return_none() {
        assert_eq!(area_if_circle(&Shape::Square(2.0)), None);
    }
}
`,
    [
      "`if let Pattern = value { ... }` binds only when the variant matches.",
      "`std::f64::consts::PI` provides the constant; multiply by `radius * radius`.",
    ],
  ),
];
