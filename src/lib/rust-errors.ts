export type RustErrorCategoryId =
  | "ownership"
  | "borrow-checker"
  | "lifetime"
  | "type-errors"
  | "crates";

export type RustErrorCategory = {
  id: RustErrorCategoryId;
  title: string;
  description: string;
};

export type RustErrorEntry = {
  code: string;
  title: string;
  category: RustErrorCategoryId;
  summary: string;
  example: string;
  fix: string;
};

export const rustErrorCategories: RustErrorCategory[] = [
  {
    id: "ownership",
    title: "Ownership & moves",
    description:
      "Every value has one owner. Moving or dropping a value while it is still in use produces these errors.",
  },
  {
    id: "borrow-checker",
    title: "Borrow checker",
    description:
      "Shared and mutable references cannot overlap in ways that break Rust's aliasing rules.",
  },
  {
    id: "lifetime",
    title: "Lifetimes",
    description:
      "A reference must never outlive the value it points to. The compiler needs enough lifetime information to prove that.",
  },
  {
    id: "type-errors",
    title: "Type mismatches",
    description:
      "The expected and found types differ. Adjust the value, the annotation, or the conversion.",
  },
  {
    id: "crates",
    title: "Crates & module paths",
    description:
      "A crate or module path could not be resolved. Check the crate name and the Rust edition.",
  },
];

export const commonRustErrors: RustErrorEntry[] = [
  {
    code: "E0382",
    title: "Use of moved value",
    category: "ownership",
    summary:
      "The value was moved into another binding or function, so the original binding can no longer be used.",
    example: `let name = String::from("Ferris");
let moved = name;      // name is moved into moved
println!("{name}");    // error[E0382]`,
    fix: "Borrow with &name, clone with name.clone(), or stop using the original binding after the move.",
  },
  {
    code: "E0505",
    title: "Cannot move out because it is borrowed",
    category: "ownership",
    summary:
      "A value cannot be moved (or dropped) while an active reference to it still exists.",
    example: `let text = String::from("hi");
let borrowed = &text;
drop(text);            // error[E0505]
println!("{borrowed}");`,
    fix: "Use the borrow before moving the value, or end the borrow before the move.",
  },
  {
    code: "E0507",
    title: "Cannot move out of borrowed content",
    category: "ownership",
    summary:
      "A borrowed value cannot be moved out of the borrow. Reading a non-Copy field through a reference tries to do exactly that.",
    example: `struct User { name: String }
fn take(user: &User) -> String {
    user.name           // error[E0507]
}`,
    fix: "Clone or borrow the field instead, for example user.name.clone().",
  },
  {
    code: "E0502",
    title: "Cannot borrow as mutable while also borrowed",
    category: "borrow-checker",
    summary:
      "A shared reference is still alive when a mutable reference is requested, which would let both see different versions of the value.",
    example: `let mut values = vec![1, 2, 3];
let first = &values[0];
values.push(4);        // error[E0502]
println!("{first}");`,
    fix: "Finish using first before mutating values, or clone the value you need.",
  },
  {
    code: "E0499",
    title: "Cannot borrow as mutable more than once",
    category: "borrow-checker",
    summary:
      "Two mutable references to the same value would both be usable at the same time, so the second borrow is rejected.",
    example: `let mut text = String::from("hi");
let a = &mut text;
let b = &mut text;     // error[E0499]
a.push('!');
b.push('?');`,
    fix: "Use one mutable borrow at a time by scoping the first borrow before taking the second.",
  },
  {
    code: "E0106",
    title: "Missing lifetime specifier",
    category: "lifetime",
    summary:
      "The compiler cannot tell whether the returned reference borrows from the first argument or the second one.",
    example: `fn longest(a: &str, b: &str) -> &str {
    if a.len() > b.len() { a } else { b }
}`,
    fix: "Tie the input and output lifetimes together: fn longest<'a>(a: &'a str, b: &'a str) -> &'a str.",
  },
  {
    code: "E0597",
    title: "Borrowed value does not live long enough",
    category: "lifetime",
    summary:
      "A reference outlives the value it points to, so using it later would read freed data.",
    example: `let reference;
{
    let value = String::from("short");
    reference = &value;
}
println!("{reference}"); // error[E0597]`,
    fix: "Keep the borrowed value in a scope that lives at least as long as the reference.",
  },
  {
    code: "E0515",
    title: "Returning a reference to a local value",
    category: "lifetime",
    summary:
      "The function returns a reference to a value that is dropped when the function returns.",
    example: `fn greeting() -> &str {
    let text = String::from("hello");
    &text              // error[E0515]
}`,
    fix: "Return an owned String instead, or return a 'static string literal.",
  },
  {
    code: "E0308",
    title: "Mismatched types",
    category: "type-errors",
    summary:
      "The value's type does not match the expected type at that position.",
    example: `let count: u32 = "42"; // error[E0308]`,
    fix: 'Parse the string, for example "42".parse::<u32>()?, or use the expected type.',
  },
  {
    code: "E0433",
    title: "Failed to resolve a crate or module",
    category: "crates",
    summary:
      "Rust could not find the crate or module path you named. The crate may not be available in the Playground, or edition 2015 may need an extern crate declaration.",
    example: `use rand::Rng; // error[E0433] when the crate is unavailable`,
    fix: "Use a crate that the Playground provides. For edition 2015, add the crate in Runner settings so the runner adds extern crate.",
  },
];

const rustErrorsByCode = new Map(
  commonRustErrors.map((error) => [error.code, error]),
);

export function getRustError(code: string): RustErrorEntry | undefined {
  return rustErrorsByCode.get(code);
}

export function extractRustErrorCodes(stderr: string): string[] {
  const codes = new Set<string>();

  for (const match of stderr.matchAll(/error\[(E\d{4})\]/g)) {
    codes.add(match[1]);
    if (codes.size >= 6) break;
  }

  return [...codes];
}
