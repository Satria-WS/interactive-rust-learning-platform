export type RustGlossaryEntry = {
  term: string;
  slug: string;
  definition: string;
  code?: string;
};

function entry(
  term: string,
  definition: string,
  code?: string,
): RustGlossaryEntry {
  return {
    term,
    slug: term.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    definition,
    code,
  };
}

export const rustGlossary: RustGlossaryEntry[] = [
  entry(
    "Borrow checker",
    "The compiler pass that enforces ownership, borrowing, and lifetime rules before your program runs.",
  ),
  entry(
    "Borrowing",
    "Using a reference to access a value without taking ownership. Shared borrows use &T and mutable borrows use &mut T.",
    "let len = name.len(); // borrows name",
  ),
  entry(
    "Cargo",
    "Rust's package manager and build tool. It resolves dependencies from crates.io and runs cargo build, cargo test, and cargo run.",
  ),
  entry(
    "Closure",
    "An anonymous function value that can capture variables from its surrounding scope.",
    "let add_one = |x: i32| x + 1;",
  ),
  entry(
    "Clone",
    "An explicit deep copy of a value, usually through .clone(). Cloning can be expensive, so Rust never does it implicitly.",
    "let copy = name.clone();",
  ),
  entry(
    "Copy",
    "A marker trait for types that are copied bit-for-bit instead of moved, such as integers, booleans, and char.",
  ),
  entry(
    "Crate",
    "A compilation unit and package. A binary crate has a main function; a library crate exposes items to other crates.",
  ),
  entry(
    "Enum",
    "A type with a fixed set of variants, each of which can carry data. Enums are useful for modelling states and results.",
    "enum Status { Active, Paused, Closed }",
  ),
  entry(
    "Function",
    "A named block of code declared with fn. Parameter types and the return type are explicit.",
    "fn add(a: i32, b: i32) -> i32 { a + b }",
  ),
  entry(
    "Generics",
    "Type parameters let functions, structs, enums, and traits work with multiple concrete types.",
    "fn identity<T>(value: T) -> T { value }",
  ),
  entry(
    "Heap",
    "Dynamically allocated memory for values whose size is not known at compile time, such as String and Vec.",
  ),
  entry(
    "HashMap",
    "A standard-library collection that stores values associated with unique keys.",
    'let mut scores = std::collections::HashMap::new();\nscores.insert("blue", 10);',
  ),
  entry(
    "Iterator",
    "A lazy sequence of values. The Iterator trait provides adapters such as map, filter, and collect.",
    "let doubled: Vec<i32> = values.iter().map(|n| n * 2).collect();",
  ),
  entry(
    "Lifetime",
    "A compile-time annotation that describes how long a reference is valid. Lifetime parameters use names such as 'a.",
    "fn longest<'a>(a: &'a str, b: &'a str) -> &'a str { a }",
  ),
  entry(
    "Macro",
    "Code that expands into other code at compile time. println! and vec! are macros; custom macros use macro_rules!.",
  ),
  entry(
    "Module",
    "A named namespace declared with mod that groups items and controls visibility with pub.",
    "mod math { pub fn double(n: i32) -> i32 { n * 2 } }",
  ),
  entry(
    "Move",
    "Transferring ownership of a value to a new binding, function argument, or return value. The original binding becomes invalid.",
    "let a = String::from(\"hi\");\nlet b = a; // a is moved into b",
  ),
  entry(
    "Mutable reference",
    "An exclusive borrow (&mut T) that allows changing a value while no other borrows exist.",
    "fn push_one(values: &mut Vec<i32>) { values.push(1); }",
  ),
  entry(
    "Option",
    "The Option<T> enum represents a value that may be absent: Some(value) or None.",
    "let maybe: Option<i32> = Some(3);",
  ),
  entry(
    "Ownership",
    "Rust's memory model: every value has exactly one owner, and the value is dropped when the owner goes out of scope.",
    "let name = String::from(\"Ferris\"); // name owns the heap data",
  ),
  entry(
    "Pattern matching",
    "Destructuring and testing values with match, if let, or while let.",
    "match maybe { Some(n) => println!(\"{n}\"), None => println!(\"missing\") }",
  ),
  entry(
    "Reference",
    "A value that points to another value without taking ownership of it. Shared references use &T; mutable references use &mut T.",
    "let borrowed = &value;",
  ),
  entry(
    "Result",
    "The Result<T, E> enum for operations that can fail: Ok(T) carries success and Err(E) carries an error.",
    "fn parse(text: &str) -> Result<i32, std::num::ParseIntError> { text.parse() }",
  ),
  entry(
    "Shadowing",
    "Declaring a new binding with the same name as an existing one, hiding the previous binding in that scope.",
    "let value = \"42\";\nlet value: i32 = value.parse().unwrap();",
  ),
  entry(
    "Slice",
    "A view into a contiguous part of a collection without owning the elements.",
    "let middle = &values[1..3];",
  ),
  entry(
    "Stack",
    "Fast, automatic memory for fixed-size values and function frames. Stack values are dropped when their frame ends.",
  ),
  entry(
    "String",
    "An owned, growable UTF-8 string stored on the heap.",
    'let greeting = String::from("hello");',
  ),
  entry(
    "Struct",
    "A named product type with fields, declared with struct.",
    "struct Point { x: i32, y: i32 }",
  ),
  entry(
    "Trait",
    "A shared interface or set of methods that types can implement.",
    "trait Summary { fn summarize(&self) -> String; }",
  ),
  entry(
    "Unsafe",
    "A block or function that allows operations the compiler cannot verify, such as dereferencing raw pointers.",
  ),
  entry(
    "Vec",
    "A growable collection of values of the same type, stored contiguously on the heap.",
    "let numbers = vec![1, 2, 3];",
  ),
  entry(
    "Zero-cost abstraction",
    "An abstraction that compiles down to code as efficient as the equivalent lower-level implementation.",
  ),
].sort((a, b) => a.term.localeCompare(b.term));
