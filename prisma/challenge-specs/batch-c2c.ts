import type { ChallengeSpec } from "./types";
import { makeSpec } from "./make-spec";

export const BATCH_C2C: ChallengeSpec[] = [
  makeSpec(
    54,
    "rust-fundamentals-supertraits-54",
    "Supertraits",
    4,
    "ADVANCED",
    `# Supertraits

A trait can require another trait: \`trait Animated: Drawable\`. Any implementer of \`Animated\` must also implement \`Drawable\`, and generic code bounded on \`Animated\` automatically gets \`Drawable\` too.

Define a trait \`Drawable\` with \`fn draw(&self) -> String\`, then define \`trait Animated: Drawable\` adding \`fn animate(&self) -> String\`. Implement both for \`struct Sprite { name: String }\` so \`draw\` returns \`"drawing {name}"\` and \`animate\` returns \`"animating {name}"\`.`,
    `// Define both traits here

impl Drawable for Sprite {
    // draw goes here
}

impl Animated for Sprite {
    // animate goes here
}`,
    `trait Drawable {
    fn draw(&self) -> String;
}

trait Animated: Drawable {
    fn animate(&self) -> String;
}

struct Sprite {
    name: String,
}

impl Drawable for Sprite {
    fn draw(&self) -> String {
        format!("drawing {}", self.name)
    }
}

impl Animated for Sprite {
    fn animate(&self) -> String {
        format!("animating {}", self.name)
    }
}
`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    fn animated_summary<T: Animated>(item: &T) -> String {
        format!("{} | {}", item.draw(), item.animate())
    }

    #[test]
    fn supertrait_grants_both_methods() {
        let sprite = Sprite { name: String::from("hero") };
        assert_eq!(
            animated_summary(&sprite),
            "drawing hero | animating hero"
        );
    }
}
`,
    [
      "Write the supertrait requirement as `trait Animated: Drawable { ... }`.",
      "Because `Animated` requires `Drawable`, the test's generic bound can call both methods.",
    ],
  ),
  makeSpec(
    55,
    "rust-fundamentals-plugin-system-55",
    "Plugin System",
    4,
    "ADVANCED",
    `# Plugin System

A classic pattern: a trait for plugins plus a registry of \`Box<dyn Plugin>\` so the host can run heterogeneous plugins through one interface.

Define a trait \`Plugin\` with \`fn name(&self) -> String\` and \`fn run(&self, log: &mut Vec<String>)\`. Then implement \`pub fn run_plugins(plugins: &[Box<dyn Plugin>], log: &mut Vec<String>)\` which, for each plugin, pushes \`"{name}: ran"\` onto the log.`,
    `// Define the trait here

pub fn run_plugins(plugins: &[Box<dyn Plugin>], log: &mut Vec<String>) {
    // Iterate the registry
    todo!()
}`,
    `trait Plugin {
    fn name(&self) -> String;
    fn run(&self, log: &mut Vec<String>);
}

struct Greet;

impl Plugin for Greet {
    fn name(&self) -> String {
        String::from("greet")
    }

    fn run(&self, log: &mut Vec<String>) {
        log.push(format!("{}: ran", self.name()));
    }
}

pub fn run_plugins(plugins: &[Box<dyn Plugin>], log: &mut Vec<String>) {
    for plugin in plugins {
        plugin.run(log);
    }
}
`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn runs_every_plugin_in_order() {
        let plugins: Vec<Box<dyn Plugin>> = vec![Box::new(Greet)];
        let mut log = Vec::new();
        run_plugins(&plugins, &mut log);
        assert_eq!(log, vec![String::from("greet: ran")]);
    }

    #[test]
    fn empty_registry_logs_nothing() {
        let mut log = Vec::new();
        run_plugins(&[], &mut log);
        assert!(log.is_empty());
    }
}
`,
    [
      "The test defines its own plugin type; your job is the trait and the runner.",
      "Each plugin appends \`\"{name}: ran\"\` — the runner just calls \`plugin.run(log)\`.",
    ],
  ),
  makeSpec(
    56,
    "rust-fundamentals-blanket-implementations-56",
    "Blanket Implementations",
    4,
    "ADVANCED",
    `# Blanket Implementations

An implementation can apply to **all** types satisfying a bound:

\`\`\`rust
impl<T: Display> ToString for T { /* ... */ }
\`\`\`

Define a trait \`Describe\` with \`fn describe(&self) -> String\`, then write a blanket implementation for every type that implements \`std::fmt::Debug\`, producing \`format!("{:?}", self)\`. The tests use both a derived struct and an \`i32\`.`,
    `// Define the trait here

impl<T: std::fmt::Debug> Describe for T {
    // describe goes here
}`,
    `#[derive(Debug)]
struct Point {
    x: i32,
    y: i32,
}

trait Describe {
    fn describe(&self) -> String;
}

impl<T: std::fmt::Debug> Describe for T {
    fn describe(&self) -> String {
        format!("{:?}", self)
    }
}
`,
    `
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn works_on_derived_structs() {
        let point = Point { x: 1, y: 2 };
        assert_eq!(point.describe(), "Point { x: 1, y: 2 }");
    }

    #[test]
    fn works_on_primitives() {
        assert_eq!(7.describe(), "7");
    }
}
`,
    [
      "The blanket impl header is `impl<T: std::fmt::Debug> Describe for T`.",
      "One implementation now covers every `Debug` type — that is the point of blanket impls.",
    ],
  ),
];
