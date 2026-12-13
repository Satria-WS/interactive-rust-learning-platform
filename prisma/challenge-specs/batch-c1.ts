import type { ChallengeSpec } from "./types";
import { makeSpec } from "./make-spec";

export const BATCH_C1: ChallengeSpec[] = [
  makeSpec(
    31,
    "rust-fundamentals-vectors-31",
    "Vectors",
    3,
    "BEGINNER",
    `# Vectors

\`Vec<T>\` is a growable array. Push with \`push\`, read with indexing or iteration, and transform with iterators.

Implement two functions:

1. \`sum_vector(values: Vec<i32>) -> i32\` — return the sum, consuming the vector.
2. \`double_all(values: &mut Vec<i32>)\` — double every element in place.`,
    `pub fn sum_vector(values: Vec<i32>) -> i32 {
    // Consume the vector with an iterator
    todo!()
}

pub fn double_all(values: &mut Vec<i32>) {
    todo!()
}`,
    `pub fn sum_vector(values: Vec<i32>) -> i32 {
    values.iter().sum()
}

pub fn double_all(values: &mut Vec<i32>) {
    for value in values.iter_mut() {
        *value *= 2;
    }
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn sums_all_elements() {
        assert_eq!(sum_vector(vec![1, 2, 3]), 6);
        assert_eq!(sum_vector(vec![]), 0);
    }

    #[test]
    fn doubles_in_place() {
        let mut values = vec![1, 2, 3];
        double_all(&mut values);
        assert_eq!(values, vec![2, 4, 6]);
    }
}
`,
    [
      "`values.iter().sum()` consumes the iterator and adds everything up.",
      "`iter_mut()` yields `&mut i32`; dereference with `*value *= 2`.",
    ],
  ),
  makeSpec(
    32,
    "rust-fundamentals-hashmaps-32",
    "Hashmaps",
    3,
    "BEGINNER",
    `# Hashmaps

\`HashMap<K, V>\` stores key-value pairs with fast lookups. The standard library's map is \`std::collections::HashMap\`.

Implement \`word_counts(text: &str) -> HashMap<String, usize>\` returning how many times each word appears. Words are separated by whitespace.

\`word_counts("a b a")\` should contain \`"a" -> 2\` and \`"b" -> 1\`.`,
    `use std::collections::HashMap;

pub fn word_counts(text: &str) -> HashMap<String, usize> {
    // Insert or increment counts for each word
    todo!()
}`,
    `use std::collections::HashMap;

pub fn word_counts(text: &str) -> HashMap<String, usize> {
    let mut counts: HashMap<String, usize> = HashMap::new();
    for word in text.split_whitespace() {
        *counts.entry(String::from(word)).or_insert(0) += 1;
    }
    counts
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn counts_repeated_words() {
        let counts = word_counts("a b a c b a");
        assert_eq!(counts.get("a"), Some(&3));
        assert_eq!(counts.get("b"), Some(&2));
        assert_eq!(counts.get("c"), Some(&1));
        assert_eq!(counts.len(), 3);
    }

    #[test]
    fn empty_text_has_no_words() {
        assert!(word_counts("").is_empty());
    }
}
`,
    [
      "`entry(word).or_insert(0)` gives you a mutable slot: new keys start at 0, existing keys keep their count.",
      "Map keys must be owned here, so convert each `&str` with `String::from`.",
    ],
  ),
  makeSpec(
    33,
    "rust-fundamentals-animal-sanctuary-registry-33",
    "Animal Sanctuary Registry",
    3,
    "INTERMEDIATE",
    `# Animal Sanctuary Registry

Combine a struct with a collection to model a small registry.

Define a struct \`Animal { name: String, species: String }\`, then implement \`find_species<'a>(animals: &'a [Animal], name: &str) -> Option<&'a str>\` returning the species of the animal whose name matches. Return \`None\` when no animal has that name.`,
    `// Define the Animal struct here

pub fn find_species<'a>(animals: &'a [Animal], name: &str) -> Option<&'a str> {
    // Iterate and find the matching animal
    todo!()
}`,
    `struct Animal {
    name: String,
    species: String,
}

pub fn find_species<'a>(animals: &'a [Animal], name: &str) -> Option<&'a str> {
    animals
        .iter()
        .find(|animal| animal.name == name)
        .map(|animal| animal.species.as_str())
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    fn sample() -> Vec<Animal> {
        vec![
            Animal { name: String::from("rex"), species: String::from("dog") },
            Animal { name: String::from("mia"), species: String::from("cat") },
        ]
    }

    #[test]
    fn finds_species_of_known_animal() {
        assert_eq!(find_species(&sample(), "mia"), Some("cat"));
    }

    #[test]
    fn unknown_animal_is_none() {
        assert_eq!(find_species(&sample(), "ziggy"), None);
    }
}
`,
    [
      "\`.find(|animal| animal.name == name)\` returns `Option<&Animal>`.",
      "Chain `.map(|animal| animal.species.as_str())` to project to the species.",
    ],
  ),
  makeSpec(
    34,
    "rust-fundamentals-student-grades-tracker-34",
    "Student Grades Tracker",
    3,
    "INTERMEDIATE",
    `# Student Grades Tracker

Model a grade book with a map: \`HashMap<String, Vec<f64>>\` mapping student names to their list of grades.

Implement \`average_grade(grades: &HashMap<String, Vec<f64>>, student: &str) -> Option<f64>\` returning the student's average grade, or \`None\` if the student has no grades recorded.`,
    `use std::collections::HashMap;

pub fn average_grade(grades: &HashMap<String, Vec<f64>>, student: &str) -> Option<f64> {
    todo!()
}`,
    `use std::collections::HashMap;

pub fn average_grade(grades: &HashMap<String, Vec<f64>>, student: &str) -> Option<f64> {
    grades
        .get(student)
        .filter(|scores| !scores.is_empty())
        .map(|scores| scores.iter().sum::<f64>() / scores.len() as f64)
}`,
    `
#[cfg(test)]
mod tests {
    use std::collections::HashMap;

    use super::*;

    #[test]
    fn averages_known_student() {
        let mut grades: HashMap<String, Vec<f64>> = HashMap::new();
        grades.insert(String::from("ada"), vec![80.0, 90.0, 100.0]);
        assert_eq!(average_grade(&grades, "ada"), Some(90.0));
    }

    #[test]
    fn unknown_student_is_none() {
        let grades: HashMap<String, Vec<f64>> = HashMap::new();
        assert_eq!(average_grade(&grades, "ghost"), None);
    }
}
`,
    [
      "\`.get(student)\` already returns `Option<&Vec<f64>>`.",
      "\`.filter(|scores| !scores.is_empty())\` guards against dividing by zero, then \`.map\` computes the mean.",
    ],
  ),
  makeSpec(
    35,
    "rust-fundamentals-grade-statistics-35",
    "Grade Statistics",
    3,
    "INTERMEDIATE",
    `# Grade Statistics

Working with a plain slice, compute summary statistics. (This is different from the tracker lesson, which stores grades per student in a map.)

Implement \`grade_summary(grades: &[f64]) -> (f64, f64, f64)\` returning \`(minimum, maximum, mean)\`. The slice is guaranteed non-empty by the tests.`,
    `pub fn grade_summary(grades: &[f64]) -> (f64, f64, f64) {
    // Use iterators: fold/min/max, then average
    todo!()
}`,
    `pub fn grade_summary(grades: &[f64]) -> (f64, f64, f64) {
    let min = grades.iter().cloned().fold(f64::INFINITY, f64::min);
    let max = grades.iter().cloned().fold(f64::NEG_INFINITY, f64::max);
    let mean = grades.iter().sum::<f64>() / grades.len() as f64;
    (min, max, mean)
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn summarizes_grades() {
        assert_eq!(grade_summary(&[70.0, 90.0, 80.0]), (70.0, 90.0, 80.0));
    }

    #[test]
    fn handles_negative_grades() {
        assert_eq!(grade_summary(&[-10.0, 0.0, 10.0]), (-10.0, 10.0, 0.0));
    }
}
`,
    [
      "`fold(f64::INFINITY, f64::min)` starts from the largest possible value so any grade wins.",
      "Mean is `sum / len` — cast `len` to `f64` first.",
    ],
  ),
  makeSpec(
    36,
    "rust-fundamentals-using-option-t-36",
    "Using Option<T>",
    3,
    "BEGINNER",
    `# Using Option<T>

\`Option<T>\` replaces null: \`Some(value)\` or \`None\`. Iterator adaptors like \`find\` already return \`Option\`.

Implement \`first_even(numbers: &[i32]) -> Option<i32>\` returning the first even number, or \`None\` when there is none.`,
    `pub fn first_even(numbers: &[i32]) -> Option<i32> {
    // find returns an Option already
    todo!()
}`,
    `pub fn first_even(numbers: &[i32]) -> Option<i32> {
    numbers.iter().copied().find(|n| n % 2 == 0)
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn finds_first_even() {
        assert_eq!(first_even(&[1, 3, 6, 8]), Some(6));
    }

    #[test]
    fn all_odd_is_none() {
        assert_eq!(first_even(&[1, 3, 5]), None);
    }

    #[test]
    fn handles_negative_evens() {
        assert_eq!(first_even(&[-3, -2]), Some(-2));
    }
}
`,
    [
      "\`.find(|n| ...)\` returns `Option<&i32>`; `.copied()` turns it into `Option<i32>`.",
      "Note: for negative odd numbers, `n % 2 == 0` still correctly identifies evens.",
    ],
  ),
  makeSpec(
    37,
    "rust-fundamentals-graceful-error-handling-37",
    "Graceful Error Handling",
    3,
    "BEGINNER",
    `# Graceful Error Handling

Parsing can fail. Instead of panicking with \`unwrap\`, convert failures into \`None\` and let the caller decide.

Implement \`parse_age(input: &str) -> Option<u8>\` returning the parsed age only when the input is a valid \`u8\` between \`0\` and \`120\`; otherwise return \`None\`. Never panic.`,
    `pub fn parse_age(input: &str) -> Option<u8> {
    // Parse, then check the range — return None on any problem
    todo!()
}`,
    `pub fn parse_age(input: &str) -> Option<u8> {
    let age = input.parse::<u8>().ok()?;
    if (0..=120).contains(&age) {
        Some(age)
    } else {
        None
    }
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn parses_valid_ages() {
        assert_eq!(parse_age("36"), Some(36));
        assert_eq!(parse_age("0"), Some(0));
        assert_eq!(parse_age("120"), Some(120));
    }

    #[test]
    fn rejects_invalid_input() {
        assert_eq!(parse_age("abc"), None);
        assert_eq!(parse_age("121"), None);
        assert_eq!(parse_age("-5"), None);
        assert_eq!(parse_age(""), None);
    }
}
`,
    [
      "`input.parse::<u8>().ok()` turns a `Result` into an `Option`.",
      "The `?` operator inside an `Option`-returning function early-returns `None`.",
    ],
  ),
  makeSpec(
    38,
    "rust-fundamentals-working-with-results-38",
    "Working with Results",
    3,
    "BEGINNER",
    `# Working with Results

\`Result<T, E>\` is \`Ok(value)\` or \`Err(error)\`. When the error type does not matter, replace it with your own, e.g. \`Result<u32, String>\`.

Implement \`parse_positive(input: &str) -> Result<u32, String>\`:

- On success, return \`Ok(parsed)\`.
- On any failure (not a number, negative, or above \`u32::MAX\`), return \`Err\` with the message \`"not a valid positive number"\`.`,
    `pub fn parse_positive(input: &str) -> Result<u32, String> {
    // Use map_err to replace the error type
    todo!()
}`,
    `pub fn parse_positive(input: &str) -> Result<u32, String> {
    input
        .parse::<u32>()
        .map_err(|_| String::from("not a valid positive number"))
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn parses_positive_numbers() {
        assert_eq!(parse_positive("42"), Ok(42));
        assert_eq!(parse_positive("0"), Ok(0));
    }

    #[test]
    fn failures_carry_the_message() {
        assert_eq!(
            parse_positive("abc"),
            Err(String::from("not a valid positive number"))
        );
        assert_eq!(
            parse_positive("-1"),
            Err(String::from("not a valid positive number"))
        );
    }
}
`,
    [
      "Parsing into `u32` already rejects negative numbers.",
      "`map_err(|_| ...)` replaces the parse error with your own message.",
    ],
  ),
  makeSpec(
    39,
    "rust-fundamentals-error-propagation-39",
    "Error Propagation",
    3,
    "INTERMEDIATE",
    `# Error Propagation

The \`?\` operator forwards errors: if a \`Result\` is \`Err\`, the function returns that error immediately; if it is \`Ok\`, the value is unwrapped.

Implement \`double_parse(input: &str) -> Result<i32, std::num::ParseIntError>\` that parses the input as an \`i32\` and doubles it, propagating parse errors with \`?\`.`,
    `pub fn double_parse(input: &str) -> Result<i32, std::num::ParseIntError> {
    // Parse with ?, then double
    todo!()
}`,
    `pub fn double_parse(input: &str) -> Result<i32, std::num::ParseIntError> {
    let value = input.parse::<i32>()?;
    Ok(value * 2)
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn doubles_parsed_values() {
        assert_eq!(double_parse("21"), Ok(42));
        assert_eq!(double_parse("-3"), Ok(-6));
    }

    #[test]
    fn propagates_parse_errors() {
        assert!(double_parse("oops").is_err());
    }
}
`,
    [
      "`input.parse::<i32>()?` unwraps the `Ok` or returns the `Err` from this function.",
      "Wrap the final value back in `Ok(...)`.",
    ],
  ),
  makeSpec(
    40,
    "rust-fundamentals-option-propagation-40",
    "Option Propagation",
    3,
    "INTERMEDIATE",
    `# Option Propagation

\`?\` works with \`Option\` too: inside an \`Option\`-returning function, \`None\` short-circuits the whole function.

Implement \`squared_if_even(input: Option<&str>) -> Option<i32>\`:

1. If \`input\` is \`None\`, return \`None\`.
2. Otherwise parse it as an \`i32\`; if parsing fails, return \`None\`.
3. If the number is even, return its square; if odd, return \`None\`.

Use \`?\` for both fallible steps.`,
    `pub fn squared_if_even(input: Option<&str>) -> Option<i32> {
    // Chain two ? operators
    todo!()
}`,
    `pub fn squared_if_even(input: Option<&str>) -> Option<i32> {
    let text = input?;
    let value = text.parse::<i32>().ok()?;
    if value % 2 == 0 {
        Some(value * value)
    } else {
        None
    }
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn squares_even_numbers() {
        assert_eq!(squared_if_even(Some("6")), Some(36));
    }

    #[test]
    fn odd_numbers_return_none() {
        assert_eq!(squared_if_even(Some("7")), None);
    }

    #[test]
    fn missing_or_unparseable_return_none() {
        assert_eq!(squared_if_even(None), None);
        assert_eq!(squared_if_even(Some("abc")), None);
    }
}
`,
    [
      "`input?` extracts the `&str` or returns `None` from the function.",
      "`text.parse::<i32>().ok()?` combines the Result-to-Option conversion with propagation.",
    ],
  ),
  makeSpec(
    41,
    "rust-fundamentals-result-to-option-41",
    "Result to Option",
    3,
    "BEGINNER",
    `# Result to Option

When you do not care *why* something failed, convert a \`Result<T, E>\` into an \`Option<T>\` with \`.ok()\`: \`Ok(v)\` becomes \`Some(v)\`, \`Err(_)\` becomes \`None\`.

Implement \`load_config(input: Result<String, std::io::Error>) -> Option<String>\` returning the string when the result is \`Ok\`, and \`None\` otherwise.`,
    `pub fn load_config(input: Result<String, std::io::Error>) -> Option<String> {
    // Use .ok()
    todo!()
}`,
    `pub fn load_config(input: Result<String, std::io::Error>) -> Option<String> {
    input.ok()
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn ok_becomes_some() {
        assert_eq!(
            load_config(Ok(String::from("debug = true"))),
            Some(String::from("debug = true"))
        );
    }

    #[test]
    fn err_becomes_none() {
        let err = std::io::Error::new(std::io::ErrorKind::NotFound, "missing");
        assert_eq!(load_config(Err(err)), None);
    }
}
`,
    [
      "\`.ok()\` discards the error value and keeps only success.",
      "Use the mirror method \`.err()\` when you want the opposite.",
    ],
  ),
  makeSpec(
    42,
    "rust-fundamentals-option-to-result-42",
    "Option to Result",
    3,
    "BEGINNER",
    `# Option to Result

The reverse conversion: \`Option<T>\` becomes \`Result<T, E>\`. Use \`ok_or\` (eager) or \`ok_or_else\` (lazy — the error is only built when needed).

Implement \`require_name(name: Option<String>) -> Result<String, String>\` returning the name when present, or \`Err("name is required")\` when it is \`None\`.`,
    `pub fn require_name(name: Option<String>) -> Result<String, String> {
    // Use ok_or_else to build the error lazily
    todo!()
}`,
    `pub fn require_name(name: Option<String>) -> Result<String, String> {
    name.ok_or_else(|| String::from("name is required"))
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn present_values_pass_through() {
        assert_eq!(require_name(Some(String::from("ada"))), Ok(String::from("ada")));
    }

    #[test]
    fn missing_values_become_errors() {
        assert_eq!(
            require_name(None),
            Err(String::from("name is required"))
        );
    }
}
`,
    [
      "`ok_or_else(|| ...)` takes a closure so the error is only constructed on `None`.",
      "The eager variant `ok_or(value)` is fine when building the error is cheap.",
    ],
  ),
  makeSpec(
    43,
    "rust-fundamentals-panic-43",
    "Panic",
    3,
    "INTERMEDIATE",
    `# Panic

\`panic!\` stops execution immediately. It is appropriate for programmer errors — situations that should be impossible if your invariants hold. \`assert!\` panics when its condition is false.

Implement \`divide(a: i32, b: i32) -> i32\` that divides \`a\` by \`b\`, but panics with the message \`"division by zero"\` when \`b\` is zero. Use \`assert!\` for the check.`,
    `pub fn divide(a: i32, b: i32) -> i32 {
    // Assert b != 0 with a message, then divide
    todo!()
}`,
    `pub fn divide(a: i32, b: i32) -> i32 {
    assert!(b != 0, "division by zero");
    a / b
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn divides_cleanly() {
        assert_eq!(divide(10, 2), 5);
        assert_eq!(divide(7, 2), 3);
    }

    #[test]
    #[should_panic(expected = "division by zero")]
    fn panics_on_zero_divisor() {
        divide(1, 0);
    }
}
`,
    [
      "`assert!(condition, \"message\")` panics with your message when the condition is false.",
      "The `#[should_panic(expected = \"...\")]` test attribute verifies both the panic and its message.",
    ],
  ),
];
