export type RustCheatSheetCategory = {
  id: string;
  title: string;
  description: string;
};

export type RustCheatSheetEntry = {
  id: string;
  categoryId: string;
  title: string;
  description: string;
  code: string;
  relatedGlossarySlug?: string;
};

export const rustCheatSheetCategories: RustCheatSheetCategory[] = [
  {
    id: "basics",
    title: "Basics",
    description:
      "Bindings, constants, primitives, and printing — the building blocks of every Rust program.",
  },
  {
    id: "control-flow",
    title: "Control flow",
    description:
      "Branches and loops, including the pattern-aware forms `if let` and `match`.",
  },
  {
    id: "functions",
    title: "Functions",
    description:
      "Parameters, return types, expressions, closures, and methods.",
  },
  {
    id: "collections",
    title: "Strings & collections",
    description:
      "`&str`, `String`, vectors, slices, and the hash-based collections.",
  },
  {
    id: "custom-types",
    title: "Structs & enums",
    description:
      "Define your own data shapes and give them behavior with `impl` blocks.",
  },
  {
    id: "option-result",
    title: "Option & Result",
    description:
      "Explicit handling of missing values and operations that can fail.",
  },
  {
    id: "ownership",
    title: "Ownership & borrowing",
    description:
      "Moves, clones, references, and the lifetime annotations the compiler asks for.",
  },
  {
    id: "generics",
    title: "Generics & traits",
    description:
      "Write one implementation for many types and share behavior through traits.",
  },
  {
    id: "iterators",
    title: "Iterators",
    description:
      "Lazy, composable pipelines over collections with no hidden allocation surprises.",
  },
  {
    id: "modules",
    title: "Modules",
    description:
      "Namespaces, visibility, imports, and re-exports.",
  },
  {
    id: "tooling",
    title: "Cargo & tooling",
    description:
      "The commands you reach for every day when building and checking Rust code.",
  },
];

export const rustCheatSheetEntries: RustCheatSheetEntry[] = [
  // Basics
  {
    id: "bindings",
    categoryId: "basics",
    title: "Immutable and mutable bindings",
    description:
      "`let` binds a value immutably by default; add `mut` to reassign it.",
    code: `let name = "Ferris"; // immutable binding
let mut count = 0;   // mutable binding
count += 1;`,
  },
  {
    id: "shadowing",
    categoryId: "basics",
    title: "Shadowing",
    description:
      "Declare a new binding with the same name to replace the value or change its type.",
    code: `let value = "42";
let value: i32 = value.parse().unwrap();`,
    relatedGlossarySlug: "shadowing",
  },
  {
    id: "constants",
    categoryId: "basics",
    title: "Constants",
    description:
      "`const` values need an explicit type and are inlined everywhere they are used.",
    code: `const MAX_POINTS: u32 = 100_000;`,
  },
  {
    id: "integers-and-floats",
    categoryId: "basics",
    title: "Primitive integers and floats",
    description:
      "Signed (`i32`) and unsigned (`u8`) integers; floats default to `f64`.",
    code: `let age: i32 = 30;
let stars: u8 = 5;
let ratio: f64 = 1.5;`,
  },
  {
    id: "boolean",
    categoryId: "basics",
    title: "Boolean",
    description: "`bool` is either `true` or `false`.",
    code: `let is_ready: bool = true;`,
  },
  {
    id: "character",
    categoryId: "basics",
    title: "Character",
    description: "`char` is a single Unicode scalar value, 4 bytes wide.",
    code: `let letter = 'f';`,
  },
  {
    id: "tuple",
    categoryId: "basics",
    title: "Tuple",
    description:
      "A fixed-size group of possibly different types; destructure with `let (a, b) = …`.",
    code: `let point = (3, 7.5);
let (x, y) = point;`,
  },
  {
    id: "array",
    categoryId: "basics",
    title: "Array",
    description:
      "A fixed-size sequence of one type, allocated on the stack.",
    code: `let board = [1, 2, 3, 4, 5];`,
    relatedGlossarySlug: "stack",
  },
  {
    id: "printing",
    categoryId: "basics",
    title: "Printing",
    description:
      "`println!` writes to stdout with inline captures; `print!` omits the newline.",
    code: `let name = "Ferris";
println!("Hello, {name}!");`,
    relatedGlossarySlug: "macro",
  },

  // Control flow
  {
    id: "if",
    categoryId: "control-flow",
    title: "if",
    description: "Standard branching; both arms must have the same type.",
    code: `let n = 7;
if n > 10 {
    println!("big");
} else {
    println!("small");
}`,
  },
  {
    id: "if-let",
    categoryId: "control-flow",
    title: "if let",
    description: "Match a single pattern and run the branch only when it fits.",
    code: `let maybe = Some(3);
if let Some(n) = maybe {
    println!("got {n}");
}`,
    relatedGlossarySlug: "pattern-matching",
  },
  {
    id: "match",
    categoryId: "control-flow",
    title: "match",
    description:
      "Exhaustive pattern matching; the compiler checks that every case is covered.",
    code: `match value {
    1 => println!("one"),
    2 => println!("two"),
    other => println!("many: {other}"),
}`,
    relatedGlossarySlug: "pattern-matching",
  },
  {
    id: "loop",
    categoryId: "control-flow",
    title: "loop",
    description: "Run a block forever (or until you `break`) with optional return value.",
    code: `let mut counter = 0;
loop {
    counter += 1;
    if counter == 3 {
        break counter;
    }
}`,
  },
  {
    id: "while",
    categoryId: "control-flow",
    title: "while",
    description: "Repeat as long as the condition holds.",
    code: `let mut n = 3;
while n > 0 {
    n -= 1;
}`,
  },
  {
    id: "for",
    categoryId: "control-flow",
    title: "for",
    description: "Iterate over anything that implements `IntoIterator`.",
    code: `for i in 0..3 {
    println!("{i}");
}`,
  },
  {
    id: "range",
    categoryId: "control-flow",
    title: "Range",
    description:
      "`a..b` is exclusive of `b`; `a..=b` includes it. Ranges are iterators.",
    code: `for i in 1..=5 {
    print!("{i} ");
}`,
  },

  // Functions
  {
    id: "function-parameters",
    categoryId: "functions",
    title: "Function parameters",
    description: "Every parameter needs a type annotation.",
    code: `fn add(a: i32, b: i32) -> i32 {
    a + b
}`,
    relatedGlossarySlug: "function",
  },
  {
    id: "explicit-return-type",
    categoryId: "functions",
    title: "Explicit return types",
    description:
      "State the return type after `->`; omitting it only allows `()`.",
    code: `fn greet(name: &str) -> String {
    format!("Hello, {name}!")
}`,
    relatedGlossarySlug: "string",
  },
  {
    id: "return-expression",
    categoryId: "functions",
    title: "Return expression",
    description:
      "The last expression without a semicolon is the return value.",
    code: `fn double(n: i32) -> i32 {
    n * 2 // no semicolon: this is returned
}`,
  },
  {
    id: "closure",
    categoryId: "functions",
    title: "Closure",
    description:
      "Anonymous functions that capture their environment; used with iterators.",
    code: `let square = |n: i32| n * n;
let result = square(4);`,
        relatedGlossarySlug: "closure",
  },
  {
    id: "method-call",
    categoryId: "functions",
    title: "Method call",
    description:
      "Methods take `self` and are called with dot syntax on a value.",
    code: `let text = String::from("hey");
let shout = text.to_uppercase();`,
  },

  // Strings and collections
  {
    id: "str",
    categoryId: "collections",
    title: "&str",
    description:
      "A borrowed string slice, often a string literal; cheap and fixed-size.",
    code: `let greeting = "hello"; // &str pointing at a literal`,
    relatedGlossarySlug: "borrowing",
  },
  {
    id: "string",
    categoryId: "collections",
    title: "String",
    description:
      "A growable, heap-allocated, owned string.",
    code: `let mut text = String::from("hey");
text.push('!');`,
    relatedGlossarySlug: "heap",
  },
  {
    id: "vector",
    categoryId: "collections",
    title: "Vector",
    description:
      "`Vec<T>` is a resizable list on the heap; `vec!` builds one from a list.",
    code: `let mut scores = vec![5, 10];
scores.push(15);`,
        relatedGlossarySlug: "vec",
  },
  {
    id: "slice",
    categoryId: "collections",
    title: "Slice",
    description:
      "A borrowed view into a contiguous range of elements.",
    code: `let numbers = [1, 2, 3, 4];
let middle = &numbers[1..3]; // &[2, 3]`,
        relatedGlossarySlug: "slice",
  },
  {
    id: "array-iteration",
    categoryId: "collections",
    title: "Array iteration",
    description:
      "Use `.iter()` to walk an array by reference without moving it.",
    code: `let board = [1, 2, 3];
for value in board.iter() {
    println!("{value}");
}`,
  },
  {
    id: "hashmap",
    categoryId: "collections",
    title: "HashMap",
    description: "Key-value lookup table with average O(1) access.",
    code: `use std::collections::HashMap;
let mut scores = HashMap::new();
scores.insert("team", 10);`,
    relatedGlossarySlug: "hashmap",
  },
  {
    id: "hashset",
    categoryId: "collections",
    title: "HashSet",
    description: "A collection of unique values with fast membership checks.",
    code: `use std::collections::HashSet;
let mut seen = HashSet::new();
seen.insert("rust");`,
  },

  // Structs and enums
  {
    id: "struct",
    categoryId: "custom-types",
    title: "Struct",
    description: "A named product type with fields.",
    code: `struct Point {
    x: i32,
    y: i32,
}`,
    relatedGlossarySlug: "struct",
  },
  {
    id: "tuple-struct",
    categoryId: "custom-types",
    title: "Tuple struct",
    description: "A struct without named fields, useful for small wrappers.",
    code: `struct Color(i32, i32, i32);
let black = Color(0, 0, 0);`,
  },
  {
    id: "impl-block",
    categoryId: "custom-types",
    title: "Impl block",
    description: "Attach methods and associated functions to a type.",
    code: `struct Point { x: i32, y: i32 }
impl Point {
    fn x(&self) -> i32 {
        self.x
    }
}`,
  },
  {
    id: "constructor",
    categoryId: "custom-types",
    title: "Constructor",
    description: "A common `new` associated function builds values.",
    code: `struct Point { x: i32, y: i32 }
impl Point {
    fn new(x: i32, y: i32) -> Self {
        Point { x, y }
    }
}`,
  },
  {
    id: "enum",
    categoryId: "custom-types",
    title: "Enum",
    description: "A type with a fixed set of variants.",
    code: `enum Status {
    Active,
    Paused,
    Closed,
}`,
    relatedGlossarySlug: "enum",
  },
  {
    id: "enum-payload",
    categoryId: "custom-types",
    title: "Enum payload",
    description:
      "Variants can carry data — tuple style or named fields.",
    code: `enum Shape {
    Circle(f64),
    Rectangle { width: f64, height: f64 },
}`,
  },
  {
    id: "pattern-matching",
    categoryId: "custom-types",
    title: "Pattern matching",
    description:
      "`match` destructures enums and can guard arms with conditions.",
    code: `let shape = Shape::Circle(2.0);
match shape {
    Shape::Circle(r) => println!("radius {r}"),
    Shape::Rectangle { width, height } => {
        println!("{width}x{height}");
    }
}`,
    relatedGlossarySlug: "pattern-matching",
  },

  // Option and Result
  {
    id: "some",
    categoryId: "option-result",
    title: "Some",
    description: "`Some(value)` means the value is present.",
    code: `let maybe: Option<i32> = Some(3);`,
    relatedGlossarySlug: "option",
  },
  {
    id: "none",
    categoryId: "option-result",
    title: "None",
    description: "`None` means the value is absent.",
    code: `let missing: Option<i32> = None;`,
    relatedGlossarySlug: "option",
  },
  {
    id: "unwrap-or",
    categoryId: "option-result",
    title: "unwrap_or",
    description: "Provide a fallback instead of panicking on `None`.",
    code: `let maybe = None;
let value = maybe.unwrap_or(0);`,
  },
  {
    id: "question-mark",
    categoryId: "option-result",
    title: "The ? operator",
    description:
      "Early-return on `Err`/`None`, propagating the error to the caller.",
    code: `fn parse(text: &str) -> Result<i32, std::num::ParseIntError> {
    text.parse()
}`,
    relatedGlossarySlug: "result",
  },
  {
    id: "ok",
    categoryId: "option-result",
    title: "Ok",
    description: "`Ok(value)` carries a successful result.",
    code: `let parsed: Result<i32, _> = "42".parse();`,
    relatedGlossarySlug: "result",
  },
  {
    id: "err",
    categoryId: "option-result",
    title: "Err",
    description: "`Err(error)` carries a failure value.",
    code: `let parsed = "not-a-number".parse::<i32>(); // Err(...)`,
  },
  {
    id: "match-on-result",
    categoryId: "option-result",
    title: "Matching on Result",
    description: "Handle both outcomes explicitly with `match`.",
    code: `match parse_number("42") {
    Ok(n) => println!("{n}"),
    Err(error) => eprintln!("{error}"),
}`,
    relatedGlossarySlug: "result",
  },

  // Ownership and borrowing
  {
    id: "ownership",
    categoryId: "ownership",
    title: "Ownership",
    description:
      "Every value has one owner; it is dropped when that owner goes out of scope.",
    code: `let name = String::from("Ferris"); // name owns the data`,
    relatedGlossarySlug: "ownership",
  },
  {
    id: "move",
    categoryId: "ownership",
    title: "Move",
    description:
      "Assigning a non-`Copy` value transfers ownership; the original binding is invalid.",
    code: `let a = String::from("hi");
let b = a; // a moved into b; a is no longer usable`,
    relatedGlossarySlug: "move",
  },
      {
        id: "copy",
        categoryId: "ownership",
        title: "Copy types",
        description:
          "Copy types are duplicated on assignment instead of moving, so the original binding remains usable.",
        code: `let first = 5;
    let second = first;
    println!("{first}, {second}");`,
        relatedGlossarySlug: "copy",
      },
  {
    id: "clone",
    categoryId: "ownership",
    title: "Clone",
    description: "An explicit deep copy when you need to keep the original.",
    code: `let name = String::from("Ferris");
let copy = name.clone();`,
    relatedGlossarySlug: "clone",
  },
  {
    id: "unsafe-block",
    categoryId: "ownership",
    title: "Unsafe block",
    description:
      "Use an unsafe block for operations the compiler cannot verify, such as dereferencing a raw pointer.",
    code: `let value = 5;
let pointer = &value as *const i32;
let copied = unsafe { *pointer };
println!("{copied}");`,
    relatedGlossarySlug: "unsafe",
  },
  {
    id: "shared-reference",
    categoryId: "ownership",
    title: "Shared reference",
    description: "`&T` borrows a value for reading without taking ownership.",
    code: `fn greet(name: &str) {
    println!("Hello, {name}!");
}
let name = String::from("Ferris");
greet(&name);`,
    relatedGlossarySlug: "reference",
  },
  {
    id: "borrow-checker",
    categoryId: "ownership",
    title: "Borrow checker",
    description:
      "The compiler checks that references do not outlive their data or conflict with other borrows.",
    code: `let mut value = 1;
let reference = &value;
println!("{reference}");
let mutable = &mut value;
*mutable += 1;`,
    relatedGlossarySlug: "borrow-checker",
  },
  {
    id: "mutable-reference",
    categoryId: "ownership",
    title: "Mutable reference",
    description:
      "`&mut T` allows changing the value while no other borrows exist.",
    code: `fn push_one(values: &mut Vec<i32>) {
    values.push(1);
}`,
    relatedGlossarySlug: "mutable-reference",
  },
  {
    id: "lifetime-annotation",
    categoryId: "ownership",
    title: "Lifetime annotation",
    description:
      "Tell the compiler which input a returned reference borrows from.",
    code: `fn longest<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() > b.len() { a } else { b }
}`,
    relatedGlossarySlug: "lifetime",
  },

  // Generics and traits
  {
    id: "generic-function",
    categoryId: "generics",
    title: "Generic function",
    description: "One function that works for any type you name as a parameter.",
    code: `fn largest<T: PartialOrd>(list: &[T]) -> &T {
    &list[0]
}`,
        relatedGlossarySlug: "generics",
  },
  {
    id: "generic-struct",
    categoryId: "generics",
    title: "Generic struct",
    description: "Put type parameters on the struct, not the fields.",
    code: `struct Wrapper<T> {
    value: T,
}`,
  },
  {
    id: "trait-definition",
    categoryId: "generics",
    title: "Trait definition",
    description: "Declare a shared interface types can implement.",
    code: `trait Summary {
    fn summarize(&self) -> String;
}`,
    relatedGlossarySlug: "trait",
  },
  {
    id: "trait-implementation",
    categoryId: "generics",
    title: "Trait implementation",
    description: "Provide the trait's behavior for a concrete type.",
    code: `struct Article { title: String }
impl Summary for Article {
    fn summarize(&self) -> String {
        self.title.clone()
    }
}`,
  },
  {
    id: "trait-bound",
    categoryId: "generics",
    title: "Trait bound",
    description: "Require a type to implement a trait before using its methods.",
    code: `fn notify<T: Summary>(item: &T) {
    println!("{}", item.summarize());
}`,
    relatedGlossarySlug: "trait",
  },

  // Iterators
  {
    id: "iter",
    categoryId: "iterators",
    title: "iter",
    description: "Borrow each element while iterating, leaving the collection intact.",
    code: `let values = vec![1, 2, 3];
for n in values.iter() {
    println!("{n}");
}`,
    relatedGlossarySlug: "iterator",
  },
  {
    id: "into-iter",
    categoryId: "iterators",
    title: "into_iter",
    description: "Consume the collection, taking ownership of each element.",
    code: `let words = vec!["a", "b"];
let owned: Vec<String> = words.into_iter().map(String::from).collect();`,
    relatedGlossarySlug: "iterator",
  },
  {
    id: "map",
    categoryId: "iterators",
    title: "map",
    description: "Apply a closure to every element, producing a new lazy stream.",
    code: `let doubled: Vec<i32> = values.iter().map(|n| n * 2).collect();`,
    relatedGlossarySlug: "zero-cost-abstraction",
  },
  {
    id: "filter",
    categoryId: "iterators",
    title: "filter",
    description: "Keep only the elements that satisfy the predicate.",
    code: `let evens: Vec<i32> = values.iter().copied().filter(|n| n % 2 == 0).collect();`,
    relatedGlossarySlug: "iterator",
  },
  {
    id: "collect",
    categoryId: "iterators",
    title: "collect",
    description: "Materialize an iterator into a collection like `Vec` or `HashMap`.",
    code: `let letters: String = chars.collect();`,
    relatedGlossarySlug: "iterator",
  },
  {
    id: "sum",
    categoryId: "iterators",
    title: "sum",
    description: "Add up the items of an iterator of numbers.",
    code: `let total: i32 = values.iter().sum();`,
    relatedGlossarySlug: "iterator",
  },
  {
    id: "fold",
    categoryId: "iterators",
    title: "fold",
    description: "Reduce an iterator to a single value with an accumulator.",
    code: `let product = values.iter().fold(1, |acc, n| acc * n);`,
    relatedGlossarySlug: "iterator",
  },

  // Modules
  {
    id: "mod",
    categoryId: "modules",
    title: "mod",
    description: "Declare a namespace that groups related items.",
    code: `mod math {
    pub fn double(n: i32) -> i32 {
        n * 2
    }
}`,
    relatedGlossarySlug: "module",
  },
  {
    id: "pub",
    categoryId: "modules",
    title: "pub",
    description: "Mark items as visible outside their module.",
    code: `pub struct User {
    pub name: String,
    email: String, // private field
}`,
    relatedGlossarySlug: "module",
  },
  {
    id: "use",
    categoryId: "modules",
    title: "use",
    description: "Import items so you can refer to them by short name.",
    code: `use std::collections::HashMap;`,
    relatedGlossarySlug: "module",
  },
  {
    id: "nested-module",
    categoryId: "modules",
    title: "Nested module",
    description: "Modules can contain modules; paths separate them with `::`.",
    code: `mod app {
    mod config {
        pub const VERSION: &str = "1.0";
    }
}`,
    relatedGlossarySlug: "module",
  },
  {
    id: "re-export",
    categoryId: "modules",
    title: "Re-export",
    description: "`pub use` re-exports an item from another module.",
    code: `mod inner { pub fn helper() {} }
pub use inner::helper;`,
    relatedGlossarySlug: "module",
  },

  // Cargo and tooling
  {
    id: "cargo-new",
    categoryId: "tooling",
    title: "cargo new",
    description: "Scaffold a new binary crate in a fresh directory.",
    code: `cargo new my_app`,
    relatedGlossarySlug: "cargo",
  },
  {
    id: "cargo-build",
    categoryId: "tooling",
    title: "cargo build",
    description: "Compile the crate, producing a debug build in `target/`.",
    code: `cargo build`,
    relatedGlossarySlug: "cargo",
  },
  {
    id: "cargo-run",
    categoryId: "tooling",
    title: "cargo run",
    description: "Build and immediately run the current binary.",
    code: `cargo run`,
    relatedGlossarySlug: "cargo",
  },
  {
    id: "cargo-test",
    categoryId: "tooling",
    title: "cargo test",
    description: "Run unit tests, integration tests, and doc tests.",
    code: `cargo test`,
    relatedGlossarySlug: "cargo",
  },
  {
    id: "cargo-fmt",
    categoryId: "tooling",
    title: "cargo fmt",
    description: "Format the codebase with the standard rustfmt style.",
    code: `cargo fmt`,
  },
  {
    id: "cargo-clippy",
    categoryId: "tooling",
    title: "cargo clippy",
    description: "Lint the code and surface common mistakes and lints.",
    code: `cargo clippy`,
  },
  {
    id: "rustc-explain",
    categoryId: "tooling",
    title: "rustc --explain",
    description:
      "Print the official explanation for a compiler error code.",
    code: `rustc --explain E0502`,
    relatedGlossarySlug: "crate",
  },
];