import type { ChallengeSpec } from "./types";
import { makeSpec } from "./make-spec";

export const BATCH_D3: ChallengeSpec[] = [
  makeSpec(
    71,
    "rust-fundamentals-advanced-match-patterns-71",
    "Advanced Match Patterns",
    9,
    "ADVANCED",
    `# Advanced Match Patterns

Beyond simple variants, \`match\` supports **guards** (\`if\` conditions), **or-patterns** (\`|\`), and destructuring tuples. Arms are tried in order, so ordering matters.

Implement \`pub fn describe_pair(a: i32, b: i32) -> &'static str\` matching on \`(a, b)\` with these arms, **in this order**:

1. both values equal → \`"equal"\`
2. either value is zero → \`"has zero"\`
3. first value is even → \`"first even"\`
4. second value is even → \`"second even"\`
5. anything else → \`"mixed"\``,
    `pub fn describe_pair(a: i32, b: i32) -> &'static str {
    match (a, b) {
        // Use guards and or-patterns
        _ => todo!()
    }
}`,
    `pub fn describe_pair(a: i32, b: i32) -> &'static str {
    match (a, b) {
        (x, y) if x == y => "equal",
        (0, _) | (_, 0) => "has zero",
        (x, _) if x % 2 == 0 => "first even",
        (_, y) if y % 2 == 0 => "second even",
        _ => "mixed",
    }
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn equal_values_win() {
        assert_eq!(describe_pair(2, 2), "equal");
    }

    #[test]
    fn zeros_are_reported() {
        assert_eq!(describe_pair(0, 5), "has zero");
        assert_eq!(describe_pair(5, 0), "has zero");
    }

    #[test]
    fn evens_are_classified_by_position() {
        assert_eq!(describe_pair(4, 7), "first even");
        assert_eq!(describe_pair(3, 6), "second even");
    }

    #[test]
    fn odd_pairs_are_mixed() {
        assert_eq!(describe_pair(3, 7), "mixed");
    }
}
`,
    [
      "Guards attach to a pattern with `if`: `(x, _) if x % 2 == 0 => ...`.",
      "Or-patterns group alternatives: `(0, _) | (_, 0)`.",
      "Order is the logic — later arms only see values the earlier arms rejected.",
    ],
  ),
  makeSpec(
    72,
    "rust-fundamentals-advanced-traits-72",
    "Advanced Traits",
    9,
    "ADVANCED",
    `# Advanced Traits

Generic functions can require **several bounds** at once, written either inline (\`T: Clone + Debug\`) or in a \`where\` clause.

Implement a trait \`Described\` with \`fn description(&self) -> String\`, a \`#[derive(Clone)] struct Widget { label: String }\` implementing it (description: \`"widget {label}"\`), and \`pub fn report<T>(item: &T) -> String where T: Described + Clone\` returning \`"{description} | {clone's description}"\` — the second half proves the clone works independently.`,
    `// Define the trait, the struct, and its impls here

pub fn report<T>(item: &T) -> String
where
    T: Described + Clone,
{
    // Clone the item, then use both
    todo!()
}`,
    `trait Described {
    fn description(&self) -> String;
}

#[derive(Clone)]
struct Widget {
    label: String,
}

impl Described for Widget {
    fn description(&self) -> String {
        format!("widget {}", self.label)
    }
}

pub fn report<T>(item: &T) -> String
where
    T: Described + Clone,
{
    let copy = item.clone();
    format!("{} | {}", item.description(), copy.description())
}
`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn reports_with_multiple_bounds() {
        let widget = Widget { label: String::from("alpha") };
        assert_eq!(report(&widget), "widget alpha | widget alpha");
    }
}
`,
    [
      "The `where` clause lists every bound the function needs.",
      "`report` only uses the bounds — `Widget` just proves the generic works on a real type.",
    ],
  ),
  makeSpec(
    73,
    "rust-fundamentals-macros-73",
    "Macros",
    9,
    "INTERMEDIATE",
    `# Macros

\`macro_rules!\` defines **declarative macros**: pattern-match on token trees and substitute. They look like functions but expand like text — note the trailing \`!\`.

Implement a macro \`triple!\` that takes one expression and multiplies it by three: \`triple!(2 + 3)\` should expand to something equal to \`15\`.`,
    `// Define the macro here

#[allow(dead_code)]
fn unused() {}
`,
    `macro_rules! triple {
    ($x:expr) => {
        (($x) * 3)
    };
}

#[allow(dead_code)]
fn unused() {}
`,
    `
#[cfg(test)]
mod tests {
    // The macro is defined above, so it is already in scope here.

    #[test]
    fn triples_simple_expressions() {
        assert_eq!(triple!(2), 6);
    }

    #[test]
    fn parentheses_make_it_expression_safe() {
        assert_eq!(triple!(2 + 3), 15);
    }
}
`,
    [
      "The pattern is `($x:expr) => { ... };` — `:expr` matches any expression.",
      "Nest the parentheses: `(($x) * 3)` — without the inner parens, `triple!(2 + 3)` would expand to `2 + 3 * 3`, which is 11, not 15.",
    ],
  ),
  makeSpec(
    74,
    "rust-fundamentals-macros-2-74",
    "Macros 2",
    9,
    "ADVANCED",
    `# Macros 2

Macro patterns support **repetition**: \`$(...),+\` matches one or more comma-separated items, and \`$elem:expr\` reuses captured fragments inside the expansion.

Implement a macro \`vector_of!\` with two rules:

1. \`vector_of!(elem; n)\` — builds \`vec![elem; n]\` (repeated value).
2. \`vector_of!(a, b, c)\` — builds \`vec![a, b, c]\`, and tolerates an optional trailing comma.`,
    `// Define the macro with two rules here

#[allow(dead_code)]
fn unused() {}
`,
    `macro_rules! vector_of {
    ($elem:expr; $n:expr) => {
        vec![$elem; $n]
    };
    ($($x:expr),+ $(,)?) => {
        vec![$($x),+]
    };
}

#[allow(dead_code)]
fn unused() {}
`,
    `
#[cfg(test)]
mod tests {
    // The macro is defined above, so it is already in scope here.

    #[test]
    fn builds_repeated_vectors() {
        assert_eq!(vector_of!(7; 3), vec![7, 7, 7]);
    }

    #[test]
    fn builds_listed_vectors() {
        assert_eq!(vector_of!(1, 2, 3), vec![1, 2, 3]);
    }

    #[test]
    fn tolerates_a_trailing_comma() {
        assert_eq!(vector_of!(1,), vec![1]);
    }
}
`,
    [
      "Rules are tried top to bottom — put the `;` form first so it wins over the list form.",
      "`$(,)?` makes the trailing comma optional; `$($x),+` repeats the fragment.",
    ],
  ),
  makeSpec(
    75,
    "rust-fundamentals-the-default-trait-75",
    "The Default Trait",
    9,
    "BEGINNER",
    `# The Default Trait

\`Default\` provides a sensible zero-value constructor: \`T::default()\`, and \`#[derive(Default)]\` implements it field-by-field (each field must itself be \`Default\`).

Define a struct \`Settings { debug: bool, retries: u8, name: String }\` deriving \`Default\` and \`Debug\`, then implement \`pub fn default_settings() -> Settings\` using \`Settings::default()\` and \`pub fn is_ready(settings: &Settings) -> bool\` returning true when \`debug\` is false and \`retries\` is zero.`,
    `// Define the struct with derives here

pub fn default_settings() -> Settings {
    todo!()
}

pub fn is_ready(settings: &Settings) -> bool {
    todo!()
}`,
    `#[derive(Default, Debug)]
struct Settings {
    debug: bool,
    retries: u8,
    name: String,
}

pub fn default_settings() -> Settings {
    Settings::default()
}

pub fn is_ready(settings: &Settings) -> bool {
    !settings.debug && settings.retries == 0
}
`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn defaults_are_zero_values() {
        let settings = default_settings();
        assert!(!settings.debug);
        assert_eq!(settings.retries, 0);
        assert!(settings.name.is_empty());
        assert!(is_ready(&settings));
    }

    #[test]
    fn non_default_settings_are_not_ready() {
        let settings = Settings { debug: true, retries: 0, name: String::from("x") };
        assert!(!is_ready(&settings));
    }
}
`,
    [
      "\`Default\` for \`bool\` is \`false\`, for numbers \`0\`, and for \`String\` the empty string.",
      "You can also implement \`Default\` manually with \`fn default() -> Self\` when zero-values do not fit.",
    ],
  ),
  makeSpec(
    76,
    "rust-fundamentals-macro-applications-76",
    "Macro Applications",
    9,
    "INTERMEDIATE",
    `# Macro Applications

The standard library ships ready-made macros. Two of the most useful:

- \`matches!\` — checks a pattern and returns a bool, without writing a full \`match\`.
- \`assert!\` — panics with your message when an invariant breaks.

Implement two functions:

1. \`pub fn classify(n: i32) -> &'static str\` — return \`"zero"\` for \`0\`, \`"negative"\` for values below zero, \`"even"\` for other even values, and \`"odd"\` otherwise. Use \`matches!\` for the checks instead of writing a \`match\`.
2. \`pub fn checked_average(total: i32, count: usize) -> f64\` — return \`total / count\` as \`f64\`, but first \`assert!\` that \`count\` is positive, with the message \`"count must be positive"\`.`,
    `pub fn classify(n: i32) -> &'static str {
    // Use matches! for each branch
    todo!()
}

pub fn checked_average(total: i32, count: usize) -> f64 {
    // Guard the invariant first
    todo!()
}`,
    `pub fn classify(n: i32) -> &'static str {
    if matches!(n, 0) {
        "zero"
    } else if matches!(n, x if x < 0) {
        "negative"
    } else if matches!(n % 2, 0) {
        "even"
    } else {
        "odd"
    }
}

pub fn checked_average(total: i32, count: usize) -> f64 {
    assert!(count > 0, "count must be positive");
    total as f64 / count as f64
}
`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn classifies_special_cases() {
        assert_eq!(classify(0), "zero");
        assert_eq!(classify(-3), "negative");
    }

    #[test]
    fn classifies_parity() {
        assert_eq!(classify(8), "even");
        assert_eq!(classify(7), "odd");
    }

    #[test]
    fn averages_when_count_is_positive() {
        assert_eq!(checked_average(10, 2), 5.0);
    }

    #[test]
    #[should_panic(expected = "count must be positive")]
    fn asserts_the_invariant() {
        checked_average(10, 0);
    }
}
`,
    [
      "`matches!(n, 0)` checks a pattern without a full `match`; `matches!(n, x if x < 0)` combines a binding with a guard.",
      "`matches!(n % 2, 0)` tests an expression against a literal pattern — handy for parity checks.",
      "`assert!(cond, \"message\")` panics with your message; `debug_assert!` is the release-build-free variant.",
    ],
  ),
];
