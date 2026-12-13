import type { ChallengeSpec } from "./types";
import { makeSpec } from "./make-spec";

export const BATCH_C2B: ChallengeSpec[] = [
  makeSpec(
    50,
    "rust-fundamentals-returning-impl-trait-50",
    "Returning impl Trait",
    4,
    "INTERMEDIATE",
    `# Returning impl Trait

A function can return \`impl Trait\` to hide the concrete type while keeping static dispatch. The returned type must be consistent across all return paths.

Implement \`pub fn evens(values: &[i32]) -> impl Iterator<Item = i32> + '_\` returning an iterator over the even values, in order. The \`+ '_\` ties the iterator's lifetime to the input slice.`,
    `pub fn evens(values: &[i32]) -> impl Iterator<Item = i32> + '_ {
    // filter, then copied() to yield i32 instead of &i32
    todo!()
}`,
    `pub fn evens(values: &[i32]) -> impl Iterator<Item = i32> + '_ {
    values.iter().copied().filter(|n| n % 2 == 0)
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn yields_even_values() {
        assert_eq!(evens(&[1, 2, 3, 4, 5, 6]).collect::<Vec<i32>>(), vec![2, 4, 6]);
    }

    #[test]
    fn empty_input_yields_nothing() {
        assert!(evens(&[]).collect::<Vec<i32>>().is_empty());
    }
}
`,
    [
      "`.copied()` turns `&i32` items into `i32` so the item type matches the bound.",
      "Filter first, copy after — or copy first, then filter; both work here.",
    ],
  ),
  makeSpec(
    51,
    "rust-fundamentals-return-trait-objects-51",
    "Return Trait Objects",
    4,
    "ADVANCED",
    `# Return Trait Objects

When the concrete type must stay hidden (or is a closure), box it behind a trait object: \`Box<dyn Trait>\`. This switches to dynamic dispatch.

Implement \`pub fn greeter(prefix: String) -> Box<dyn Fn(&str) -> String>\` returning a closure that produces \`"{prefix} {name}"\` for any name given to it. The closure must \`move\` capture the prefix.`,
    `pub fn greeter(prefix: String) -> Box<dyn Fn(&str) -> String> {
    // Return a move closure that captures prefix
    todo!()
}`,
    `pub fn greeter(prefix: String) -> Box<dyn Fn(&str) -> String> {
    Box::new(move |name: &str| format!("{prefix} {name}"))
}`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn greets_with_the_prefix() {
        let greet = greeter(String::from("hello"));
        assert_eq!(greet("ada"), "hello ada");
        assert_eq!(greet("rust"), "hello rust");
    }

    #[test]
    fn reusable_across_calls() {
        let greet = greeter(String::from("hi"));
        assert_eq!(greet("a"), "hi a");
        assert_eq!(greet("b"), "hi b");
    }
}
`,
    [
      "The closure must be `move` — it outlives `greeter`, so it has to own the prefix.",
      "Annotate the parameter type inside the closure: `move |name: &str|`.",
    ],
  ),
  makeSpec(
    52,
    "rust-fundamentals-trait-objects-52",
    "Trait Objects",
    4,
    "ADVANCED",
    `# Trait Objects

\`Box<dyn Trait>\` lets you store different concrete types behind one interface and call methods on them at runtime.

Define a trait \`Shape\` with \`fn area(&self) -> f64\` and \`fn name(&self) -> String\`. Define structs \`Circle(f64)\` and \`Rectangle(f64, f64)\` implementing it (circle area: \`PI * r^2\`). Then implement \`pub fn describe_all(shapes: &[Box<dyn Shape>]) -> String\` returning each shape's name and area joined with ", " (for example, one entry looks like \`"circle (3.14)"\`).`,
    `// Define the trait and structs here

pub fn describe_all(shapes: &[Box<dyn Shape>]) -> String {
    // Iterate and join
    todo!()
}`,
    `use std::f64::consts::PI;

trait Shape {
    fn area(&self) -> f64;
    fn name(&self) -> String;
}

struct Circle(f64);
struct Rectangle(f64, f64);

impl Shape for Circle {
    fn area(&self) -> f64 {
        PI * self.0 * self.0
    }

    fn name(&self) -> String {
        String::from("circle")
    }
}

impl Shape for Rectangle {
    fn area(&self) -> f64 {
        self.0 * self.1
    }

    fn name(&self) -> String {
        String::from("rectangle")
    }
}

pub fn describe_all(shapes: &[Box<dyn Shape>]) -> String {
    shapes
        .iter()
        .map(|shape| format!("{} ({:.2})", shape.name(), shape.area()))
        .collect::<Vec<String>>()
        .join(", ")
}
`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn describes_mixed_shapes() {
        let shapes: Vec<Box<dyn Shape>> = vec![
            Box::new(Circle(1.0)),
            Box::new(Rectangle(2.0, 3.0)),
        ];
        assert_eq!(describe_all(&shapes), "circle (3.14), rectangle (6.00)");
    }

    #[test]
    fn empty_collections_describe_nothing() {
        assert_eq!(describe_all(&[]), "");
    }
}
`,
    [
      "\`{:.2}\` formats the area to two decimal places.",
      "Each \`Box<dyn Shape>\` in the slice can be a different concrete type.",
    ],
  ),
  makeSpec(
    53,
    "rust-fundamentals-associated-types-53",
    "Associated Types",
    4,
    "ADVANCED",
    `# Associated Types

A trait can declare placeholder types that each implementer fills in with \`type Item = ...\`.

Define a trait \`Collection\` with an associated type \`Item\` and a method \`fn sample(&self) -> Option<Self::Item>\`. Implement it for \`Vec<i32>\` so \`Item\` is \`i32\` and \`sample\` returns the first element (or \`None\` when empty).`,
    `// Define the trait here

impl Collection for Vec<i32> {
    // type Item and sample go here
}`,
    `trait Collection {
    type Item;

    fn sample(&self) -> Option<Self::Item>;
}

impl Collection for Vec<i32> {
    type Item = i32;

    fn sample(&self) -> Option<i32> {
        self.first().copied()
    }
}
`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn samples_the_first_element() {
        assert_eq!(vec![5, 6, 7].sample(), Some(5));
    }

    #[test]
    fn empty_vecs_have_no_sample() {
        assert_eq!(Vec::<i32>::new().sample(), None);
    }
}
`,
    [
      "Inside the impl, write `type Item = i32;` to fill in the placeholder.",
      "`.first()` gives `Option<&i32>`; `.copied()` makes it `Option<i32>`.",
    ],
  ),
];
