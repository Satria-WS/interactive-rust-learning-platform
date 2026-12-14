import type { PracticeExerciseSpec } from "./types";

export const PRACTICE_EXERCISES: PracticeExerciseSpec[] = [
  {
    slug: "rust-practice-hello-rust-01",
    title: "Hello Rust",
    promptMarkdown: `[Exercise 1] Hello Rust

Task: Print \`Hello, Rust!\` to the screen.

Hint: Use the \`println!()\` macro inside the \`main\` function.

Starter Code:

\`\`\`rust
fn main() {
    // Write your code here
}
\`\`\``,
    starterCode: `fn main() {
    // Write your code here
}`,
    solutionCode: `fn main() {
    println!("Hello, Rust!");
}`,
    expectedOutput: "Hello, Rust!\n",
    hintsJson: [
      "Write the `println!` macro inside the braces of `fn main() { ... }`.",
      "The syntax is `println!(\"text\");`.",
    ],
    estimatedMinutes: 3,
  },
  {
    slug: "rust-practice-print-two-lines-02",
    title: "Print Two Lines",
    promptMarkdown: `[Exercise 2] Print Two Lines

Task: Print \`First line\` and \`Second line\` on separate lines.

Hint: Call \`println!\` twice.

Starter Code:

\`\`\`rust
fn main() {
    // Write your code here
}
\`\`\``,
    starterCode: `fn main() {
    // Write your code here
}`,
    solutionCode: `fn main() {
    println!("First line");
    println!("Second line");
}`,
    expectedOutput: "First line\nSecond line\n",
    hintsJson: [
      "Write one `println!` call for each line.",
      "End each macro call with a semicolon.",
    ],
    estimatedMinutes: 4,
  },
  {
    slug: "rust-practice-single-placeholder-03",
    title: "Formatting with a Single Placeholder",
    promptMarkdown: `[Exercise 3] Formatting with a Single Placeholder

Task: Print \`I am 25 years old\` by inserting the number \`25\` with the \`{}\` placeholder.

Hint: For example: \`println!("Number: {}", 10);\`

Starter Code:

\`\`\`rust
fn main() {
    // Write your code here
}
\`\`\``,
    starterCode: `fn main() {
    // Write your code here
}`,
    solutionCode: `fn main() {
    println!("I am {} years old", 25);
}`,
    expectedOutput: "I am 25 years old\n",
    hintsJson: [
      "Put `{}` where the number should appear in the text.",
      "Pass the number `25` after the comma.",
    ],
    estimatedMinutes: 4,
  },
  {
    slug: "rust-practice-multiple-placeholders-04",
    title: "Formatting with Multiple Placeholders",
    promptMarkdown: `[Exercise 4] Formatting with Multiple Placeholders

Task: Print \`Name: Budi, City: Bandung\` using two \`{}\` placeholders in one \`println!\` call.

Hint: The arguments after the comma must follow the order of the \`{}\` placeholders.

Starter Code:

\`\`\`rust
fn main() {
    // Write your code here
}
\`\`\``,
    starterCode: `fn main() {
    // Write your code here
}`,
    solutionCode: `fn main() {
    println!("Name: {}, City: {}", "Budi", "Bandung");
}`,
    expectedOutput: "Name: Budi, City: Bandung\n",
    hintsJson: [
      "Add two `{}` placeholders to the text.",
      'Pass "Budi" first and "Bandung" second to match the placeholder order.',
    ],
    estimatedMinutes: 5,
  },
  {
    slug: "rust-practice-code-comments-05",
    title: "Commenting Out a Line",
    promptMarkdown: `[Exercise 5] Commenting Out a Line

Task: Prevent the second line from running by turning it into a comment.

Hint: Put \`//\` at the beginning of the line.

Starter Code:

\`\`\`rust
fn main() {
    println!("This line will appear");
    println!("This line should be hidden");
}
\`\`\``,
    starterCode: `fn main() {
    println!("This line will appear");
    println!("This line should be hidden");
}`,
    solutionCode: `fn main() {
    println!("This line will appear");
    // println!("This line should be hidden");
}`,
    expectedOutput: "This line will appear\n",
    hintsJson: [
      "A single-line Rust comment starts with `//`.",
      "Add `//` at the beginning of the second `println!` line.",
    ],
    estimatedMinutes: 5,
  },
  {
    slug: "rust-practice-variabel-let-06",
    title: "Immutable Variable Binding",
    promptMarkdown: `[Exercise 6] Immutable Variable Binding

Task: Store the string slice \`"Rust"\` in an immutable variable named \`language\`, then print \`I am learning Rust\`.

Hint: Declare the variable with \`let language = "Rust";\`, then print it with a \`{}\` placeholder.

Starter Code:

\`\`\`rust
fn main() {
    // Write your code here
}
\`\`\``,
    starterCode: `fn main() {
    // Write your code here
}`,
    solutionCode: `fn main() {
    let language = "Rust";
    println!("I am learning {}", language);
}`,
    expectedOutput: "I am learning Rust\n",
    hintsJson: [
      'Write `let language = "Rust";` inside `fn main`.',
      'Print it with `println!("I am learning {}", language);`.',
    ],
    estimatedMinutes: 4,
  },
  {
    slug: "rust-practice-variabel-mut-07",
    title: "Integer Variable Binding",
    promptMarkdown: `[Exercise 7] Integer Variable Binding

Task: Store the integer \`2026\` in a variable named \`year\`, then print its value.

Hint: Declare the variable with \`let year: i32 = 2026;\`, then print it with a \`{}\` placeholder.

Starter Code:

\`\`\`rust
fn main() {
    // Write your code here
}
\`\`\``,
    starterCode: `fn main() {
    // Write your code here
}`,
    solutionCode: `fn main() {
    let year: i32 = 2026;
    println!("{}", year);
}`,
    expectedOutput: "2026\n",
    hintsJson: [
      "Write `let year: i32 = 2026;` inside `fn main`.",
      'Print it with `println!("{}", year);`.',
    ],
    estimatedMinutes: 5,
  },
  {
    slug: "rust-practice-operasi-aritmatika-08",
    title: "Fixing a Mutability Error",
    promptMarkdown: `[Exercise 8] Fixing a Mutability Error

Task: Fix the mutability error so \`score\` can change from \`50\` to \`100\`, then print its value.

Hint: Add the \`mut\` keyword to the variable declaration.

Starter Code:

\`\`\`rust
fn main() {
    let score: i32 = 50;
    score = 100;
    println!("{}", score);
}
\`\`\``,
    starterCode: `fn main() {
    let score: i32 = 50;
    score = 100;
    println!("{}", score);
}`,
    solutionCode: `fn main() {
    let mut score: i32 = 50;
    score = 100;
    println!("{}", score);
}`,
    expectedOutput: "100\n",
    hintsJson: [
      "Write `let mut score: i32 = 50;` so the variable can be reassigned.",
      "Keep `score = 100;` and print the updated value.",
    ],
    estimatedMinutes: 4,
  },
  {
    slug: "rust-practice-percabangan-if-09",
    title: "Mutating a Variable's Value",
    promptMarkdown: `[Exercise 9] Mutating a Variable's Value

Task: Subtract \`15000\` from the mutable balance \`65000\`, then print the remaining balance.

Hint: Use \`balance -= 15000;\` to subtract the amount.

Starter Code:

\`\`\`rust
fn main() {
    let mut balance = 65000;
    // Subtract 15000, then print the balance
}
\`\`\``,
    starterCode: `fn main() {
    let mut balance = 65000;
    // Subtract 15000, then print the balance
}`,
    solutionCode: `fn main() {
    let mut balance = 65000;
    balance -= 15000;
    println!("{}", balance);
}`,
    expectedOutput: "50000\n",
    hintsJson: [
      "Use `let mut balance = 65000;` so the value can be changed.",
      "Subtract `15000` with `balance -= 15000;`, then print `balance`.",
    ],
    estimatedMinutes: 6,
  },
  {
    slug: "rust-practice-perulangan-for-10",
    title: "Basic Variable Shadowing",
    promptMarkdown: `[Exercise 10] Basic Variable Shadowing

Task: Create \`x\` with the value \`5\`, then shadow it with a new \`x\` equal to the old value plus \`10\`. Print the new value.

Hint: Write \`let x = x + 10;\` after the first \`let x = 5;\`.

Starter Code:

\`\`\`rust
fn main() {
    // Write your code here
}
\`\`\``,
    starterCode: `fn main() {
    // Write your code here
}`,
    solutionCode: `fn main() {
    let x = 5;
    let x = x + 10;
    println!("{}", x);
}`,
    expectedOutput: "15\n",
    hintsJson: [
      "Declare the first value with `let x = 5;`.",
      'Shadow it with `let x = x + 10;`, then print it with `println!("{}", x);`.',
    ],
    estimatedMinutes: 6,
  },
  {
    slug: "rust-practice-type-changing-shadowing-11",
    title: "Changing a Variable's Type with Shadowing",
    promptMarkdown: `[Exercise 11] Changing a Variable's Type with Shadowing

Task: Start with \`text: &str = "Rust"\`, shadow \`text\` with its byte length using \`.len()\`, then print the result.

Hint: Use \`let text = text.len();\` to shadow the string slice with its byte length.

Starter Code:

\`\`\`rust
fn main() {
    // Write your code here
}
\`\`\``,
    starterCode: `fn main() {
    // Write your code here
}`,
    solutionCode: `fn main() {
    let text: &str = "Rust";
    let text = text.len();
    println!("{}", text);
}`,
    expectedOutput: "4\n",
    hintsJson: [
      'Write `let text: &str = "Rust";`, then shadow it with `let text = text.len();`.',
      "`.len()` returns the length in bytes as a `usize`.",
    ],
    estimatedMinutes: 6,
  },
  {
    slug: "rust-practice-constants-12",
    title: "Declaring a Constant",
    promptMarkdown: `[Exercise 12] Declaring a Constant

Task: Define the constant \`MAX_POINTS: u32 = 1000\` outside \`main\`, then print its value.

Hint: Constants are declared outside functions. Define \`MAX_POINTS\` after \`main\` and print it inside \`main\`.

Starter Code:

\`\`\`rust
fn main() {
    // Print MAX_POINTS here
}

const MAX_POINTS: u32 = 0;
\`\`\``,
    starterCode: `fn main() {
    // Print MAX_POINTS here
}

const MAX_POINTS: u32 = 0;`,
    solutionCode: `fn main() {
    println!("{}", MAX_POINTS);
}

const MAX_POINTS: u32 = 1000;`,
    expectedOutput: "1000\n",
    hintsJson: [
      "Declare the constant outside `main`.",
      'Print the constant with `println!("{}", MAX_POINTS);`.',
    ],
    estimatedMinutes: 5,
  },
  {
    slug: "rust-practice-numeric-literal-underscores-13",
    title: "Numeric Literals with Underscores",
    promptMarkdown: `[Exercise 13] Numeric Literals with Underscores

Task: Use the \`u64\` literal \`275_000_000\`, then print its value. The printed number should not contain underscores.

Hint: Use the \`println!\` macro inside the \`main\` function.

Starter Code:

\`\`\`rust
fn main() {
    // Write your code here
}
\`\`\``,
    starterCode: `fn main() {
    // Write your code here
}`,
    solutionCode: `fn main() {
    let population: u64 = 275_000_000;
    println!("{}", population);
}`,
    expectedOutput: "275000000\n",
    hintsJson: [
      "Underscores in numeric literals are visual separators; they are not part of the value.",
      'Write `let population: u64 = 275_000_000;`, then print it with `println!("{}", population);`.',
    ],
    estimatedMinutes: 5,
  },
  {
    slug: "rust-practice-string-push-14",
    title: "Appending to a String with push_str",
    promptMarkdown: `[Exercise 14] Appending to a String with push_str

Task: Create a \`String\`, append \`"Hello "\` and \`"World!"\` with \`push_str\`, then print the result.

Hint: Use the \`println!\` macro inside the \`main\` function.

Starter Code:

\`\`\`rust
fn main() {
    // Write your code here
}
\`\`\``,
    starterCode: `fn main() {
    // Write your code here
}`,
    solutionCode: `fn main() {
    let mut out = String::new();
    out.push_str("Hello ");
    out.push_str("World!");
    println!("{}", out);
}`,
    expectedOutput: "Hello World!\n",
    hintsJson: [
      "Create a mutable string with `let mut out = String::new();`.",
      'Call `out.push_str("Hello ");`, then `out.push_str("World!");`, and print `out`.',
    ],
    estimatedMinutes: 6,
  },
  {
    slug: "rust-practice-debug-formatting-15",
    title: "Debug-Formatting a Tuple",
    promptMarkdown: `[Exercise 15] Debug-Formatting a Tuple

Task: Create the tuple \`(1, 2, 3)\` and print it using the debug format \`{:?}\`.

Hint: The \`{:?}\` format displays a value's debug representation.

Starter Code:

\`\`\`rust
fn main() {
    // Write your code here
}
\`\`\``,
    starterCode: `fn main() {
    // Write your code here
}`,
    solutionCode: `fn main() {
    let data: (i32, i32, i32) = (1, 2, 3);
    println!("{:?}", data);
}`,
    expectedOutput: "(1, 2, 3)\n",
    hintsJson: [
      "Write `let data: (i32, i32, i32) = (1, 2, 3);`.",
      'Print it with `println!("{:?}", data);`.',
    ],
    estimatedMinutes: 5,
  },
  {
    slug: "rust-practice-signed-integer-16",
    title: "Signed Integer (i32)",
    promptMarkdown: `[Exercise 16] Signed Integer (i32)

Task: Declare an \`i32\` named \`temperature\` with the value \`-15\`, then print it.

Hint: Signed integers can store negative numbers.

Starter Code:

\`\`\`rust
fn main() {
    // Write your code here
}
\`\`\``,
    starterCode: `fn main() {
    // Write your code here
}`,
    solutionCode: `fn main() {
    let temperature: i32 = -15;
    println!("{}", temperature);
}`,
    expectedOutput: "-15\n",
    hintsJson: [
      "Write `let temperature: i32 = -15;` inside `fn main`.",
      'Print the value with `println!("{}", temperature);`.',
    ],
    estimatedMinutes: 3,
  },
  {
    slug: "rust-practice-unsigned-integer-17",
    title: "Unsigned Integer (u32)",
    promptMarkdown: `[Exercise 17] Unsigned Integer (u32)

Task: Declare a \`u32\` named \`age\` with the value \`30\`, then print it.

Hint: Unsigned integers only store non-negative numbers.

Starter Code:

\`\`\`rust
fn main() {
    // Write your code here
}
\`\`\``,
    starterCode: `fn main() {
    // Write your code here
}`,
    solutionCode: `fn main() {
    let age: u32 = 30;
    println!("{}", age);
}`,
    expectedOutput: "30\n",
    hintsJson: [
      "Write `let age: u32 = 30;` inside `fn main`.",
      'Print the value with `println!("{}", age);`.',
    ],
    estimatedMinutes: 3,
  },
  {
    slug: "rust-practice-floating-point-18",
    title: "Floating Point Number (f64)",
    promptMarkdown: `[Exercise 18] Floating Point Number (f64)

Task: Declare an \`f64\` named \`pi\` with the value \`3.14159\`, then print it.

Hint: Numbers with a decimal point are floating point values.

Starter Code:

\`\`\`rust
fn main() {
    // Write your code here
}
\`\`\``,
    starterCode: `fn main() {
    // Write your code here
}`,
    solutionCode: `fn main() {
    let pi: f64 = 3.14159;
    println!("{}", pi);
}`,
    expectedOutput: "3.14159\n",
    hintsJson: [
      "Write `let pi: f64 = 3.14159;` inside `fn main`.",
      'Print the value with `println!("{}", pi);`.',
    ],
    estimatedMinutes: 3,
  },
  {
    slug: "rust-practice-boolean-values-19",
    title: "Boolean Values (bool)",
    promptMarkdown: `[Exercise 19] Boolean Values (bool)

Task: Create \`is_active = true\` and \`is_passed = false\`, then print them as a tuple using \`{:?}\`.

Hint: Build a tuple like \`(a, b)\` and print it with the debug format \`{:?}\`.

Starter Code:

\`\`\`rust
fn main() {
    // Write your code here
}
\`\`\``,
    starterCode: `fn main() {
    // Write your code here
}`,
    solutionCode: `fn main() {
    let is_active = true;
    let is_passed = false;
    println!("{:?}", (is_active, is_passed));
}`,
    expectedOutput: "(true, false)\n",
    hintsJson: [
      "Write `let is_active = true;` and `let is_passed = false;` inside `fn main`.",
      'Print both values at once with `println!("{:?}", (is_active, is_passed));`.',
    ],
    estimatedMinutes: 4,
  },
  {
    slug: "rust-practice-character-values-20",
    title: "Character Values (char)",
    promptMarkdown: `[Exercise 20] Character Values (char)

Task: Create the characters \`'A'\` and \`'🦀'\`, then print them as a tuple using \`{:?}\`.

Hint: A character literal uses single quotes, even for emojis.

Starter Code:

\`\`\`rust
fn main() {
    // Write your code here
}
\`\`\``,
    starterCode: `fn main() {
    // Write your code here
}`,
    solutionCode: `fn main() {
    let letter = 'A';
    let emoji = '🦀';
    println!("{:?}", (letter, emoji));
}`,
    expectedOutput: "('A', '🦀')\n",
    hintsJson: [
      "Write `let letter = 'A';` and `let emoji = '🦀';` inside `fn main`.",
      'Print both values at once with `println!("{:?}", (letter, emoji));`.',
    ],
    estimatedMinutes: 4,
  },
  {
    slug: "rust-practice-addition-subtraction-21",
    title: "Addition and Subtraction",
    promptMarkdown: `[Exercise 21] Addition and Subtraction

Task: Create \`a = 25\` and \`b = 10\`, then print the tuple \`(a + b, a - b)\` using \`{:?}\`.

Hint: Use the \`+\` and \`-\` operators inside the tuple.

Starter Code:

\`\`\`rust
fn main() {
    // Write your code here
}
\`\`\``,
    starterCode: `fn main() {
    // Write your code here
}`,
    solutionCode: `fn main() {
    let a = 25;
    let b = 10;
    println!("{:?}", (a + b, a - b));
}`,
    expectedOutput: "(35, 15)\n",
    hintsJson: [
      "Write `let a = 25;` and `let b = 10;` inside `fn main`.",
      'Print both results at once with `println!("{:?}", (a + b, a - b));`.',
    ],
    estimatedMinutes: 3,
  },
  {
    slug: "rust-practice-multiplication-division-22",
    title: "Multiplication and Integer Division",
    promptMarkdown: `[Exercise 22] Multiplication and Integer Division

Task: Calculate \`20 * 3\` and \`20 / 3\` as integers, then print the tuple using \`{:?}\`.

Hint: Integer division drops the remainder, so \`20 / 3\` is \`6\`.

Starter Code:

\`\`\`rust
fn main() {
    // Write your code here
}
\`\`\``,
    starterCode: `fn main() {
    // Write your code here
}`,
    solutionCode: `fn main() {
    let product = 20 * 3;
    let quotient = 20 / 3;
    println!("{:?}", (product, quotient));
}`,
    expectedOutput: "(60, 6)\n",
    hintsJson: [
      "Use `*` for multiplication and `/` for division: `let product = 20 * 3;` and `let quotient = 20 / 3;`.",
      'Print both results at once with `println!("{:?}", (product, quotient));`.',
    ],
    estimatedMinutes: 3,
  },
  {
    slug: "rust-practice-remainder-23",
    title: "Remainder (Modulo)",
    promptMarkdown: `[Exercise 23] Remainder (Modulo)

Task: Calculate \`17 % 5\` and print the result.

Hint: The \`%\` operator gives the remainder of a division.

Starter Code:

\`\`\`rust
fn main() {
    // Write your code here
}
\`\`\``,
    starterCode: `fn main() {
    // Write your code here
}`,
    solutionCode: `fn main() {
    let remainder = 17 % 5;
    println!("{}", remainder);
}`,
    expectedOutput: "2\n",
    hintsJson: [
      "Write `let remainder = 17 % 5;` inside `fn main`.",
      'Print the value with `println!("{}", remainder);`.',
    ],
    estimatedMinutes: 3,
  },
  {
    slug: "rust-practice-type-casting-24",
    title: "Type Casting",
    promptMarkdown: `[Exercise 24] Type Casting

Task: Convert \`10_i32\` to \`f64\`, add \`2.5_f64\`, and print the result.

Hint: Use the \`as\` keyword to convert between types: \`10_i32 as f64\`.

Starter Code:

\`\`\`rust
fn main() {
    // Write your code here
}
\`\`\``,
    starterCode: `fn main() {
    // Write your code here
}`,
    solutionCode: `fn main() {
    let result = 10_i32 as f64 + 2.5_f64;
    println!("{}", result);
}`,
    expectedOutput: "12.5\n",
    hintsJson: [
      "Convert the integer with `10_i32 as f64`.",
      "Store the sum and print it: `let result = 10_i32 as f64 + 2.5_f64;`.",
    ],
    estimatedMinutes: 4,
  },
  {
    slug: "rust-practice-greater-than-25",
    title: "Greater-Than Comparison",
    promptMarkdown: `[Exercise 25] Greater-Than Comparison

Task: Check whether \`10 > 5\` and print the boolean result.

Hint: The \`>\` operator produces a \`bool\` value.

Starter Code:

\`\`\`rust
fn main() {
    // Write your code here
}
\`\`\``,
    starterCode: `fn main() {
    // Write your code here
}`,
    solutionCode: `fn main() {
    let is_greater = 10 > 5;
    println!("{}", is_greater);
}`,
    expectedOutput: "true\n",
    hintsJson: [
      "Write `let is_greater = 10 > 5;` inside `fn main`.",
      'Print the value with `println!("{}", is_greater);`.',
    ],
    estimatedMinutes: 3,
  },
  {
    slug: "rust-practice-not-equal-26",
    title: "Not-Equal Comparison",
    promptMarkdown: `[Exercise 26] Not-Equal Comparison

Task: Check whether \`7 != 8\` and print the boolean result.

Hint: The \`!=\` operator is \`true\` when the two values are different.

Starter Code:

\`\`\`rust
fn main() {
    // Write your code here
}
\`\`\``,
    starterCode: `fn main() {
    // Write your code here
}`,
    solutionCode: `fn main() {
    let is_not_equal = 7 != 8;
    println!("{}", is_not_equal);
}`,
    expectedOutput: "true\n",
    hintsJson: [
      "Write `let is_not_equal = 7 != 8;` inside `fn main`.",
      'Print the value with `println!("{}", is_not_equal);`.',
    ],
    estimatedMinutes: 3,
  },
  {
    slug: "rust-practice-logical-and-27",
    title: "Logical AND",
    promptMarkdown: `[Exercise 27] Logical AND

Task: Set \`has_ticket = true\` and \`has_id = false\`, then print \`has_ticket && has_id\`.

Hint: The \`&&\` operator is \`true\` only when both sides are \`true\`.

Starter Code:

\`\`\`rust
fn main() {
    // Write your code here
}
\`\`\``,
    starterCode: `fn main() {
    // Write your code here
}`,
    solutionCode: `fn main() {
    let has_ticket = true;
    let has_id = false;
    println!("{}", has_ticket && has_id);
}`,
    expectedOutput: "false\n",
    hintsJson: [
      "Write `let has_ticket = true;` and `let has_id = false;` inside `fn main`.",
      'Print the combined value with `println!("{}", has_ticket && has_id);`.',
    ],
    estimatedMinutes: 3,
  },
  {
    slug: "rust-practice-logical-or-28",
    title: "Logical OR",
    promptMarkdown: `[Exercise 28] Logical OR

Task: Set \`pay_cash = false\` and \`pay_by_qr = true\`, then print \`pay_cash || pay_by_qr\`.

Hint: The \`||\` operator is \`true\` when at least one side is \`true\`.

Starter Code:

\`\`\`rust
fn main() {
    // Write your code here
}
\`\`\``,
    starterCode: `fn main() {
    // Write your code here
}`,
    solutionCode: `fn main() {
    let pay_cash = false;
    let pay_by_qr = true;
    println!("{}", pay_cash || pay_by_qr);
}`,
    expectedOutput: "true\n",
    hintsJson: [
      "Write `let pay_cash = false;` and `let pay_by_qr = true;` inside `fn main`.",
      'Print the combined value with `println!("{}", pay_cash || pay_by_qr);`.',
    ],
    estimatedMinutes: 3,
  },
  {
    slug: "rust-practice-logical-not-29",
    title: "Logical NOT",
    promptMarkdown: `[Exercise 29] Logical NOT

Task: Set \`is_raining = true\`, then print \`!is_raining\`.

Hint: The \`!\` operator flips a boolean value.

Starter Code:

\`\`\`rust
fn main() {
    // Write your code here
}
\`\`\``,
    starterCode: `fn main() {
    // Write your code here
}`,
    solutionCode: `fn main() {
    let is_raining = true;
    println!("{}", !is_raining);
}`,
    expectedOutput: "false\n",
    hintsJson: [
      "Write `let is_raining = true;` inside `fn main`.",
      'Print the flipped value with `println!("{}", !is_raining);`.',
    ],
    estimatedMinutes: 3,
  },
  {
    slug: "rust-practice-parse-string-30",
    title: "Parse a String to a Number",
    promptMarkdown: `[Exercise 30] Parse a String to a Number

Task: Parse \`"42"\` as an \`i32\`, add \`8\`, and print the result.

Hint: Use \`.parse::<i32>().unwrap()\` to turn the text into a number.

Starter Code:

\`\`\`rust
fn main() {
    // Write your code here
}
\`\`\``,
    starterCode: `fn main() {
    // Write your code here
}`,
    solutionCode: `fn main() {
    let number = "42".parse::<i32>().unwrap();
    println!("{}", number + 8);
}`,
    expectedOutput: "50\n",
    hintsJson: [
      "Convert the string with `\"42\".parse::<i32>().unwrap()`.",
      "Store the number, then print it plus 8: `println!(\"{}\", number + 8);`.",
    ],
    estimatedMinutes: 5,
  },
  {
    slug: "rust-practice-basic-if-31",
    title: "Basic if Statement",
    promptMarkdown: `[Exercise 31] Basic if Statement

Task: For each number below, print \`Positive number\` when it is greater than zero, and \`Not positive\` otherwise. Check \`12\` and \`-3\`.

Hint: Use \`if n > 0 { ... } else { ... }\`.

Starter Code:

\`\`\`rust
fn main() {
    let first = 12;
    let second = -3;
    // Write your code here
}
\`\`\``,
    starterCode: `fn main() {
    let first = 12;
    let second = -3;
    // Write your code here
}`,
    solutionCode: `fn main() {
    let first = 12;
    let second = -3;
    if first > 0 {
        println!("Positive number");
    } else {
        println!("Not positive");
    }
    if second > 0 {
        println!("Positive number");
    } else {
        println!("Not positive");
    }
}`,
    expectedOutput: "Positive number\nNot positive\n",
    hintsJson: [
      "Write \`if first > 0 { ... } else { ... }\` and repeat the same check for \`second\`.",
      'Put \`println!("Positive number");\` in the if block and \`println!("Not positive");\` in the else block.',
    ],
    estimatedMinutes: 4,
  },
  {
    slug: "rust-practice-even-or-odd-32",
    title: "Even or Odd with if/else",
    promptMarkdown: `[Exercise 32] Even or Odd with if/else

Task: Print \`Even\` when a number is divisible by \`2\`, and \`Odd\` otherwise. Check \`9\` and \`4\`.

Hint: The remainder operator is \`%\`, so \`n % 2 == 0\` means the number is even.

Starter Code:

\`\`\`rust
fn main() {
    let first = 9;
    let second = 4;
    // Write your code here
}
\`\`\``,
    starterCode: `fn main() {
    let first = 9;
    let second = 4;
    // Write your code here
}`,
    solutionCode: `fn main() {
    let first = 9;
    let second = 4;
    if first % 2 == 0 {
        println!("Even");
    } else {
        println!("Odd");
    }
    if second % 2 == 0 {
        println!("Even");
    } else {
        println!("Odd");
    }
}`,
    expectedOutput: "Odd\nEven\n",
    hintsJson: [
      "Check \`n % 2 == 0\` inside the \`if\` condition.",
      'Print \`"Even"\` when the condition is true and \`"Odd"\` in the else block.',
    ],
    estimatedMinutes: 4,
  },
  {
    slug: "rust-practice-chained-else-if-33",
    title: "Chained else if Grading",
    promptMarkdown: `[Exercise 33] Chained else if Grading

Task: Grade each score: print \`A\` for \`85\` or more, \`B\` for \`70\` or more, and \`C\` otherwise. Check the scores \`90\`, \`78\`, and \`55\`.

Hint: Chain the checks with \`else if\`: \`if score >= 85 { ... } else if score >= 70 { ... } else { ... }\`.

Starter Code:

\`\`\`rust
fn main() {
    let a = 90;
    let b = 78;
    let c = 55;
    // Write your grading logic here
}
\`\`\``,
    starterCode: `fn main() {
    let a = 90;
    let b = 78;
    let c = 55;
    // Write your grading logic here
}`,
    solutionCode: `fn main() {
    let a = 90;
    let b = 78;
    let c = 55;
    if a >= 85 {
        println!("A");
    } else if a >= 70 {
        println!("B");
    } else {
        println!("C");
    }
    if b >= 85 {
        println!("A");
    } else if b >= 70 {
        println!("B");
    } else {
        println!("C");
    }
    if c >= 85 {
        println!("A");
    } else if c >= 70 {
        println!("B");
    } else {
        println!("C");
    }
}`,
    expectedOutput: "A\nB\nC\n",
    hintsJson: [
      "Start the chain with \`if score >= 85\` and add \`else if score >= 70\` before the final \`else\`.",
      "Repeat the same chain for each of the three scores.",
    ],
    estimatedMinutes: 5,
  },
  {
    slug: "rust-practice-if-expression-34",
    title: "if as an Expression",
    promptMarkdown: `[Exercise 34] if as an Expression

Task: Assign a status directly from an \`if\` expression: \`Adult\` when the age is \`17\` or more, otherwise \`Child\`. Check ages \`16\` and \`17\` and print each status.

Hint: \`let status = if age >= 17 { "Adult" } else { "Child" };\` works because \`if\` returns a value.

Starter Code:

\`\`\`rust
fn main() {
    let first_age = 16;
    let second_age = 17;
    // Write your code here
}
\`\`\``,
    starterCode: `fn main() {
    let first_age = 16;
    let second_age = 17;
    // Write your code here
}`,
    solutionCode: `fn main() {
    let first_age = 16;
    let second_age = 17;
    let first_status = if first_age >= 17 { "Adult" } else { "Child" };
    println!("{}", first_status);
    let second_status = if second_age >= 17 { "Adult" } else { "Child" };
    println!("{}", second_status);
}`,
    expectedOutput: "Child\nAdult\n",
    hintsJson: [
      "Write the \`if\` expression without a trailing semicolon inside each branch's braces.",
      "Assign the whole expression to a variable, then print it with \`{}\`.",
    ],
    estimatedMinutes: 4,
  },
  {
    slug: "rust-practice-loop-break-35",
    title: "loop with break",
    promptMarkdown: `[Exercise 35] loop with break

Task: Start a counter at \`0\`, increase it inside a \`loop\`, and stop the loop with \`break\` when the counter reaches \`3\`. Print the counter after the loop.

Hint: Inside the loop, check \`if i == 3 { break; }\` before increasing the counter.

Starter Code:

\`\`\`rust
fn main() {
    let mut i = 0;
    // Write your loop here
    println!("{}", i);
}
\`\`\``,
    starterCode: `fn main() {
    let mut i = 0;
    // Write your loop here
    println!("{}", i);
}`,
    solutionCode: `fn main() {
    let mut i = 0;
    loop {
        if i == 3 {
            break;
        }
        i += 1;
    }
    println!("{}", i);
}`,
    expectedOutput: "3\n",
    hintsJson: [
      "Declare the counter with \`let mut i = 0;\` so it can be increased.",
      "Inside the loop, use \`if i == 3 { break; }\` and then write \`i += 1;\`.",
    ],
    estimatedMinutes: 5,
  },
  {
    slug: "rust-practice-loop-return-value-36",
    title: "Returning a Value from loop",
    promptMarkdown: `[Exercise 36] Returning a Value from loop

Task: Count up from \`0\`, and when the counter reaches \`5\`, break out of the loop with the value \`count * 2\`. Print the returned value.

Hint: A loop can return a value: \`break count * 2;\` becomes the value of the whole \`loop\`.

Starter Code:

\`\`\`rust
fn main() {
    let mut count = 0;
    let result = loop {
        count += 1;
        if count == 5 {
            // Replace 0 with count * 2
            break 0;
        }
    };
    println!("{}", result);
}
\`\`\``,
    starterCode: `fn main() {
    let mut count = 0;
    let result = loop {
        count += 1;
        if count == 5 {
            // Replace 0 with count * 2
            break 0;
        }
    };
    println!("{}", result);
}`,
    solutionCode: `fn main() {
    let mut count = 0;
    let result = loop {
        count += 1;
        if count == 5 {
            break count * 2;
        }
    };
    println!("{}", result);
}`,
    expectedOutput: "10\n",
    hintsJson: [
      "Inside the loop, add \`if count == 5 { break count * 2; }\`.",
      "The \`break\` value becomes the value of \`result\`, which is printed after the loop.",
    ],
    estimatedMinutes: 5,
  },
  {
    slug: "rust-practice-while-countdown-37",
    title: "while Countdown",
    promptMarkdown: `[Exercise 37] while Countdown

Task: Use a \`while\` loop to collect the numbers from \`5\` down to \`1\` into a vector, then print the vector.

Hint: Start with \`let mut n = 5;\` and keep looping while \`n > 0\`.

Starter Code:

\`\`\`rust
fn main() {
    let mut n = 5;
    let mut numbers: Vec<i32> = Vec::new();
    // Write your while loop here
    println!("{:?}", numbers);
}
\`\`\``,
    starterCode: `fn main() {
    let mut n = 5;
    let mut numbers: Vec<i32> = Vec::new();
    // Write your while loop here
    println!("{:?}", numbers);
}`,
    solutionCode: `fn main() {
    let mut n = 5;
    let mut numbers = Vec::new();
    while n > 0 {
        numbers.push(n);
        n -= 1;
    }
    println!("{:?}", numbers);
}`,
    expectedOutput: "[5, 4, 3, 2, 1]\n",
    hintsJson: [
      "Write \`while n > 0 { ... }\` and inside the loop push \`n\` into the vector.",
      "Decrease the counter with \`n -= 1;\` so the loop eventually stops.",
    ],
    estimatedMinutes: 4,
  },
  {
    slug: "rust-practice-exclusive-range-38",
    title: "Exclusive Range 0..5",
    promptMarkdown: `[Exercise 38] Exclusive Range 0..5

Task: Collect the numbers from the exclusive range \`0..5\` into a vector and print it.

Hint: The range \`0..5\` stops before \`5\`, so it produces \`0\` through \`4\`.

Starter Code:

\`\`\`rust
fn main() {
    let mut numbers: Vec<i32> = Vec::new();
    // Write your for loop here
    println!("{:?}", numbers);
}
\`\`\``,
    starterCode: `fn main() {
    let mut numbers: Vec<i32> = Vec::new();
    // Write your for loop here
    println!("{:?}", numbers);
}`,
    solutionCode: `fn main() {
    let mut numbers = Vec::new();
    for i in 0..5 {
        numbers.push(i);
    }
    println!("{:?}", numbers);
}`,
    expectedOutput: "[0, 1, 2, 3, 4]\n",
    hintsJson: [
      "Write \`for i in 0..5 { numbers.push(i); }\`.",
      "The exclusive range stops at \`4\`; the value \`5\` is never included.",
    ],
    estimatedMinutes: 3,
  },
  {
    slug: "rust-practice-inclusive-range-39",
    title: "Inclusive Range 1..=5",
    promptMarkdown: `[Exercise 39] Inclusive Range 1..=5

Task: Collect the numbers from the inclusive range \`1..=5\` into a vector and print it.

Hint: The range \`1..=5\` includes both endpoints, \`1\` and \`5\`.

Starter Code:

\`\`\`rust
fn main() {
    let mut numbers: Vec<i32> = Vec::new();
    // Write your for loop here
    println!("{:?}", numbers);
}
\`\`\``,
    starterCode: `fn main() {
    let mut numbers: Vec<i32> = Vec::new();
    // Write your for loop here
    println!("{:?}", numbers);
}`,
    solutionCode: `fn main() {
    let mut numbers = Vec::new();
    for i in 1..=5 {
        numbers.push(i);
    }
    println!("{:?}", numbers);
}`,
    expectedOutput: "[1, 2, 3, 4, 5]\n",
    hintsJson: [
      "Write \`for i in 1..=5 { numbers.push(i); }\`.",
      "The \`..\` operator with \`=\` includes the last number, unlike a plain \`..\`.",
    ],
    estimatedMinutes: 3,
  },
  {
    slug: "rust-practice-reversed-range-40",
    title: "Reversed Inclusive Range",
    promptMarkdown: `[Exercise 40] Reversed Inclusive Range

Task: Collect the numbers from \`(1..=5).rev()\` into a vector and print it.

Hint: Call \`rev()\` on the range to walk it backwards.

Starter Code:

\`\`\`rust
fn main() {
    let mut numbers: Vec<i32> = Vec::new();
    // Write your for loop here
    println!("{:?}", numbers);
}
\`\`\``,
    starterCode: `fn main() {
    let mut numbers: Vec<i32> = Vec::new();
    // Write your for loop here
    println!("{:?}", numbers);
}`,
    solutionCode: `fn main() {
    let mut numbers = Vec::new();
    for i in (1..=5).rev() {
        numbers.push(i);
    }
    println!("{:?}", numbers);
}`,
    expectedOutput: "[5, 4, 3, 2, 1]\n",
    hintsJson: [
      "Write \`for i in (1..=5).rev() { numbers.push(i); }\`.",
      "\`rev()\` flips the direction, so the loop starts at \`5\` and ends at \`1\`.",
    ],
    estimatedMinutes: 3,
  },
  {
    slug: "rust-practice-continue-skip-41",
    title: "continue Skips an Item",
    promptMarkdown: `[Exercise 41] continue Skips an Item

Task: Collect the numbers from \`1\` to \`5\` into a vector while skipping \`3\`, then print the vector.

Hint: Use \`continue\` to jump to the next item when the number is \`3\`.

Starter Code:

\`\`\`rust
fn main() {
    let mut numbers: Vec<i32> = Vec::new();
    // Write your for loop here
    println!("{:?}", numbers);
}
\`\`\``,
    starterCode: `fn main() {
    let mut numbers: Vec<i32> = Vec::new();
    // Write your for loop here
    println!("{:?}", numbers);
}`,
    solutionCode: `fn main() {
    let mut numbers = Vec::new();
    for i in 1..=5 {
        if i == 3 {
            continue;
        }
        numbers.push(i);
    }
    println!("{:?}", numbers);
}`,
    expectedOutput: "[1, 2, 4, 5]\n",
    hintsJson: [
      "Loop with \`for i in 1..=5\` and check \`if i == 3\` inside the loop.",
      "Use \`continue;\` to skip the push for the value \`3\`.",
    ],
    estimatedMinutes: 4,
  },
  {
    slug: "rust-practice-loop-sum-42",
    title: "Accumulate a Loop Sum",
    promptMarkdown: `[Exercise 42] Accumulate a Loop Sum

Task: Add up every number from \`1\` to \`10\` and print the total.

Hint: Start with \`let mut sum = 0;\` and add each number with \`sum += i;\`.

Starter Code:

\`\`\`rust
fn main() {
    let mut sum = 0;
    // Write your for loop here
    println!("{}", sum);
}
\`\`\``,
    starterCode: `fn main() {
    let mut sum = 0;
    // Write your for loop here
    println!("{}", sum);
}`,
    solutionCode: `fn main() {
    let mut sum = 0;
    for i in 1..=10 {
        sum += i;
    }
    println!("{}", sum);
}`,
    expectedOutput: "55\n",
    hintsJson: [
      "Write \`for i in 1..=10 { sum += i; }\`.",
      "The inclusive range makes sure \`10\` itself is added too.",
    ],
    estimatedMinutes: 3,
  },
  {
    slug: "rust-practice-collect-even-43",
    title: "Collect Only Even Numbers",
    promptMarkdown: `[Exercise 43] Collect Only Even Numbers

Task: Collect only the even numbers from \`1\` to \`10\` into a vector and print it.

Hint: A number is even when \`n % 2 == 0\`.

Starter Code:

\`\`\`rust
fn main() {
    let mut numbers: Vec<i32> = Vec::new();
    // Write your for loop here
    println!("{:?}", numbers);
}
\`\`\``,
    starterCode: `fn main() {
    let mut numbers: Vec<i32> = Vec::new();
    // Write your for loop here
    println!("{:?}", numbers);
}`,
    solutionCode: `fn main() {
    let mut numbers = Vec::new();
    for i in 1..=10 {
        if i % 2 == 0 {
            numbers.push(i);
        }
    }
    println!("{:?}", numbers);
}`,
    expectedOutput: "[2, 4, 6, 8, 10]\n",
    hintsJson: [
      "Loop with \`for i in 1..=10\` and check \`if i % 2 == 0\` inside the loop.",
      "Only push \`i\` into the vector when the check is true.",
    ],
    estimatedMinutes: 4,
  },
  {
    slug: "rust-practice-nested-loops-44",
    title: "Nested Loops Build Pairs",
    promptMarkdown: `[Exercise 44] Nested Loops Build Pairs

Task: Use two nested loops to create coordinate pairs for both values of \`i\` and \`j\` from \`1\` to \`2\`, and print the pairs in loop order.

Hint: Push the tuple \`(i, j)\` inside the inner loop, and print the vector with \`{:?}\`.

Starter Code:

\`\`\`rust
fn main() {
    let mut pairs: Vec<(i32, i32)> = Vec::new();
    // Write the nested loops here
    println!("{:?}", pairs);
}
\`\`\``,
    starterCode: `fn main() {
    let mut pairs: Vec<(i32, i32)> = Vec::new();
    // Write the nested loops here
    println!("{:?}", pairs);
}`,
    solutionCode: `fn main() {
    let mut pairs = Vec::new();
    for i in 1..=2 {
        for j in 1..=2 {
            pairs.push((i, j));
        }
    }
    println!("{:?}", pairs);
}`,
    expectedOutput: "[(1, 1), (1, 2), (2, 1), (2, 2)]\n",
    hintsJson: [
      "Write an outer \`for i in 1..=2\` and an inner \`for j in 1..=2\`.",
      "Inside the inner loop, push the tuple \`(i, j)\` so the pairs follow loop order.",
    ],
    estimatedMinutes: 5,
  },
  {
    slug: "rust-practice-labeled-loop-break-45",
    title: "Labeled Outer Loop Break",
    promptMarkdown: `[Exercise 45] Labeled Outer Loop Break

Task: Label the outer loop, collect coordinate pairs while both \`i\` and \`j\` run from \`1\` to \`3\`, and stop everything when \`i == 2 && j == 2\`. Print the pairs collected before the break.

Hint: Write the label as \`'outer: for ...\` and stop the outer loop with \`break 'outer;\`.

Starter Code:

\`\`\`rust
fn main() {
    let mut pairs: Vec<(i32, i32)> = Vec::new();
    // Write the labeled loops here
    println!("{:?}", pairs);
}
\`\`\``,
    starterCode: `fn main() {
    let mut pairs: Vec<(i32, i32)> = Vec::new();
    // Write the labeled loops here
    println!("{:?}", pairs);
}`,
    solutionCode: `fn main() {
    let mut pairs = Vec::new();
    'outer: for i in 1..=3 {
        for j in 1..=3 {
            if i == 2 && j == 2 {
                break 'outer;
            }
            pairs.push((i, j));
        }
    }
    println!("{:?}", pairs);
}`,
    expectedOutput: "[(1, 1), (1, 2), (1, 3), (2, 1)]\n",
    hintsJson: [
      "Put the label in front of the outer loop: \`'outer: for i in 1..=3\`.",
      "Inside the inner loop, check \`if i == 2 && j == 2\` and run \`break 'outer;\` before pushing the pair.",
    ],
    estimatedMinutes: 6,
  },
  {
    slug: "rust-practice-basic-function-46",
    title: "A Function with No Parameters",
    promptMarkdown: `[Exercise 46] A Function with No Parameters

Task: Define a function that returns ten hyphens, call it from \`main\`, and print the result.

Hint: Give the function a return type of \`&'static str\` and make its body a single string value.

Starter Code:

\`\`\`rust
fn main() {
    println!("{}", divider());
}

fn divider() -> &'static str {
    // Return ten hyphens
    ""
}
\`\`\``,
    starterCode: `fn main() {
    println!("{}", divider());
}

fn divider() -> &'static str {
    // Return ten hyphens
    ""
}`,
    solutionCode: `fn main() {
    println!("{}", divider());
}

fn divider() -> &'static str {
    "----------"
}`,
    expectedOutput: "----------\n",
    hintsJson: [
      "Replace the empty string in \`divider\` with a string containing exactly ten \`-\` characters.",
      "A function body's last expression without a semicolon is its return value.",
    ],
    estimatedMinutes: 4,
  },
  {
    slug: "rust-practice-square-function-47",
    title: "A Square Function",
    promptMarkdown: `[Exercise 47] A Square Function

Task: Define a function that squares a number, then call it with \`6\` and print the result.

Hint: The body can simply be \`n * n\` without a \`return\` keyword.

Starter Code:

\`\`\`rust
fn main() {
    println!("{}", square(6));
}

fn square(n: i32) -> i32 {
    // Return n * n
    0
}
\`\`\``,
    starterCode: `fn main() {
    println!("{}", square(6));
}

fn square(n: i32) -> i32 {
    // Return n * n
    0
}`,
    solutionCode: `fn main() {
    println!("{}", square(6));
}

fn square(n: i32) -> i32 {
    n * n
}`,
    expectedOutput: "36\n",
    hintsJson: [
      "Replace the placeholder \`0\` with the expression \`n * n\`.",
      "The last expression of a function is returned automatically, so no \`return\` is needed.",
    ],
    estimatedMinutes: 4,
  },
  {
    slug: "rust-practice-two-parameter-function-48",
    title: "A Function with Two Parameters",
    promptMarkdown: `[Exercise 48] A Function with Two Parameters

Task: Define a function that adds two numbers, then call it with \`12\` and \`8\` and print the result.

Hint: Declare both parameters with their types: \`fn add(a: i32, b: i32) -> i32\`.

Starter Code:

\`\`\`rust
fn main() {
    println!("{}", add(12, 8));
}

fn add(a: i32, b: i32) -> i32 {
    // Return a + b
    0
}
\`\`\``,
    starterCode: `fn main() {
    println!("{}", add(12, 8));
}

fn add(a: i32, b: i32) -> i32 {
    // Return a + b
    0
}`,
    solutionCode: `fn main() {
    println!("{}", add(12, 8));
}

fn add(a: i32, b: i32) -> i32 {
    a + b
}`,
    expectedOutput: "20\n",
    hintsJson: [
      "Replace the placeholder with the expression \`a + b\`.",
      "Each parameter needs its own type annotation, like \`a: i32\`.",
    ],
    estimatedMinutes: 4,
  },
  {
    slug: "rust-practice-implicit-return-49",
    title: "Implicit Return Value",
    promptMarkdown: `[Exercise 49] Implicit Return Value

Task: Write a function that returns \`x * 2\` without using the \`return\` keyword or a trailing semicolon, then call it with \`7\` and print the result.

Hint: The last line of the function body is the returned value, so write \`x * 2\` with no semicolon.

Starter Code:

\`\`\`rust
fn main() {
    println!("{}", double(7));
}

fn double(x: i32) -> i32 {
    // Return x * 2 without return or a trailing semicolon
    0
}
\`\`\``,
    starterCode: `fn main() {
    println!("{}", double(7));
}

fn double(x: i32) -> i32 {
    // Return x * 2 without return or a trailing semicolon
    0
}`,
    solutionCode: `fn main() {
    println!("{}", double(7));
}

fn double(x: i32) -> i32 {
    x * 2
}`,
    expectedOutput: "14\n",
    hintsJson: [
      "Replace the placeholder \`0\` with the expression \`x * 2\`.",
      "Do not add a semicolon after \`x * 2\`; a semicolon turns it into a statement instead of the returned value.",
    ],
    estimatedMinutes: 4,
  },
  {
    slug: "rust-practice-early-return-50",
    title: "Early Return",
    promptMarkdown: `[Exercise 50] Early Return

Task: Write a function that returns \`true\` early when a number is negative and \`false\` otherwise, then print the results for \`-5\` and \`5\`.

Hint: Use \`if n < 0 { return true; }\` and then return \`false\` for every other case.

Starter Code:

\`\`\`rust
fn main() {
    println!("{}", check_negative(-5));
    println!("{}", check_negative(5));
}

fn check_negative(n: i32) -> bool {
    // Return true early for negative numbers
    false
}
\`\`\``,
    starterCode: `fn main() {
    println!("{}", check_negative(-5));
    println!("{}", check_negative(5));
}

fn check_negative(n: i32) -> bool {
    // Return true early for negative numbers
    false
}`,
    solutionCode: `fn main() {
    println!("{}", check_negative(-5));
    println!("{}", check_negative(5));
}

fn check_negative(n: i32) -> bool {
    if n < 0 {
        return true;
    }
    false
}`,
    expectedOutput: "true\nfalse\n",
    hintsJson: [
      "Add \`if n < 0 { return true; }\` before the rest of the function body.",
      "Leave \`false\` as the final expression so it is returned when the number is not negative.",
    ],
    estimatedMinutes: 5,
  },  {
    slug: "rust-practice-triangle-area-51",
    title: "Triangle Area Function",
    promptMarkdown: `[Exercise 51] Triangle Area Function

Task: Define a function that returns the area of a triangle as \`0.5 * base * height\`, then call it with base \`10.0\` and height \`5.0\` and print the result.

Hint: Use \`f64\` for both parameters and the return type so the math works with decimals.

Starter Code:

\`\`\`rust
fn main() {
    println!("{}", triangle_area(10.0, 5.0));
}

fn triangle_area(base: f64, height: f64) -> f64 {
    // Return 0.5 * base * height
    0.0
}
\`\`\``,
    starterCode: `fn main() {
    println!("{}", triangle_area(10.0, 5.0));
}

fn triangle_area(base: f64, height: f64) -> f64 {
    // Return 0.5 * base * height
    0.0
}`,
    solutionCode: `fn main() {
    println!("{}", triangle_area(10.0, 5.0));
}

fn triangle_area(base: f64, height: f64) -> f64 {
    0.5 * base * height
}`,
    expectedOutput: "25\n",
    hintsJson: [
      "Replace the placeholder with the expression \`0.5 * base * height\`.",
      "Printing an \`f64\` value of \`25.0\` shows \`25\` because trailing zeros are dropped.",
    ],
    estimatedMinutes: 5,
  },
  {
    slug: "rust-practice-compose-functions-52",
    title: "Composing Functions",
    promptMarkdown: `[Exercise 52] Composing Functions

Task: Call the add-one function twice from inside \`add_two\`, then print the result of \`add_two(10)\`.

Hint: The body of \`add_two\` can simply be \`add_one(add_one(x))\`.

Starter Code:

\`\`\`rust
fn main() {
    println!("{}", add_two(10));
}

fn add_one(x: i32) -> i32 {
    x + 1
}

fn add_two(x: i32) -> i32 {
    // Call add_one twice
    x
}
\`\`\``,
    starterCode: `fn main() {
    println!("{}", add_two(10));
}

fn add_one(x: i32) -> i32 {
    x + 1
}

fn add_two(x: i32) -> i32 {
    // Call add_one twice
    x
}`,
    solutionCode: `fn main() {
    println!("{}", add_two(10));
}

fn add_one(x: i32) -> i32 {
    x + 1
}

fn add_two(x: i32) -> i32 {
    add_one(add_one(x))
}`,
    expectedOutput: "12\n",
    hintsJson: [
      "Replace the placeholder \`x\` with \`add_one(add_one(x))\`.",
      "Functions can be called from inside other functions, so the results compose.",
    ],
    estimatedMinutes: 5,
  },
  {
    slug: "rust-practice-swap-tuple-53",
    title: "Returning a Swapped Tuple",
    promptMarkdown: `[Exercise 53] Returning a Swapped Tuple

Task: Define a function that takes two numbers and returns them as a tuple in reverse order, then print the result of swapping \`1\` and \`2\`.

Hint: Return \`(b, a)\` instead of \`(a, b)\`.

Starter Code:

\`\`\`rust
fn main() {
    let swapped = swap(1, 2);
    println!("{:?}", swapped);
}

fn swap(a: i32, b: i32) -> (i32, i32) {
    // Return the two values in reverse order
    (a, b)
}
\`\`\``,
    starterCode: `fn main() {
    let swapped = swap(1, 2);
    println!("{:?}", swapped);
}

fn swap(a: i32, b: i32) -> (i32, i32) {
    // Return the two values in reverse order
    (a, b)
}`,
    solutionCode: `fn main() {
    let swapped = swap(1, 2);
    println!("{:?}", swapped);
}

fn swap(a: i32, b: i32) -> (i32, i32) {
    (b, a)
}`,
    expectedOutput: "(2, 1)\n",
    hintsJson: [
      "Change the returned tuple from \`(a, b)\` to \`(b, a)\`.",
      "Print the tuple with \`{:?}\` so it shows as \`(2, 1)\`.",
    ],
    estimatedMinutes: 4,
  },
  {
    slug: "rust-practice-even-predicate-54",
    title: "Even-Number Predicate",
    promptMarkdown: `[Exercise 54] Even-Number Predicate

Task: Define a function that returns \`true\` when a number is even and \`false\` otherwise, then print the results for \`4\` and \`3\`.

Hint: A number is even when \`n % 2 == 0\`.

Starter Code:

\`\`\`rust
fn main() {
    println!("{}", is_even(4));
    println!("{}", is_even(3));
}

fn is_even(n: i32) -> bool {
    // Return true when n is even
    false
}
\`\`\``,
    starterCode: `fn main() {
    println!("{}", is_even(4));
    println!("{}", is_even(3));
}

fn is_even(n: i32) -> bool {
    // Return true when n is even
    false
}`,
    solutionCode: `fn main() {
    println!("{}", is_even(4));
    println!("{}", is_even(3));
}

fn is_even(n: i32) -> bool {
    n % 2 == 0
}`,
    expectedOutput: "true\nfalse\n",
    hintsJson: [
      "Replace the placeholder with the expression \`n % 2 == 0\`.",
      "A comparison already produces a \`bool\`, so no \`if\` is needed.",
    ],
    estimatedMinutes: 4,
  },
  {
    slug: "rust-practice-block-expression-55",
    title: "Block Expression",
    promptMarkdown: `[Exercise 55] Block Expression

Task: Inside a block, create a local \`x = 3\`, then make \`x + 4\` the value of the block and print the result.

Hint: The last expression in a block is its value, so write \`x + 4\` with no semicolon.

Starter Code:

\`\`\`rust
fn main() {
    let result = {
        let x = 3;
        // Use x as the value of this block by adding 4
        0
    };
    println!("{}", result);
}
\`\`\``,
    starterCode: `fn main() {
    let result = {
        let x = 3;
        // Use x as the value of this block by adding 4
        0
    };
    println!("{}", result);
}`,
    solutionCode: `fn main() {
    let result = {
        let x = 3;
        x + 4
    };
    println!("{}", result);
}`,
    expectedOutput: "7\n",
    hintsJson: [
      "Replace the placeholder \`0\` with the expression \`x + 4\`.",
      "Do not add a semicolon after \`x + 4\`; the last expression becomes the block's value.",
    ],
    estimatedMinutes: 5,
  },  {
    slug: "rust-practice-tuple-index-56",
    title: "Reading a Tuple Index",
    promptMarkdown: `[Exercise 56] Reading a Tuple Index

Task: Read the value stored at index \`.1\` of the tuple \`("Rust", 200, true)\` and print it.

Hint: Tuple fields are accessed by number: \`item.0\`, \`item.1\`, and so on.

Starter Code:

\`\`\`rust
fn main() {
    let item = ("Rust", 200, true);
    // Print the value stored at index .1
}
\`\`\``,
    starterCode: `fn main() {
    let item = ("Rust", 200, true);
    // Print the value stored at index .1
}`,
    solutionCode: `fn main() {
    let item = ("Rust", 200, true);
    println!("{}", item.1);
}`,
    expectedOutput: "200\n",
    hintsJson: [
      "Use \`item.1\` to read the middle value of the tuple.",
      'Print it with \`println!("{}", item.1);\`.',
    ],
    estimatedMinutes: 3,
  },
  {
    slug: "rust-practice-destructure-tuple-57",
    title: "Destructuring a Tuple",
    promptMarkdown: `[Exercise 57] Destructuring a Tuple

Task: Destructure the tuple \`(15, 30)\` into two variables and print their sum.

Hint: Write \`let (a, b) = (15, 30);\` to pull the values apart.

Starter Code:

\`\`\`rust
fn main() {
    let (a, b) = (15, 30);
    // Print the sum of the two values
}
\`\`\``,
    starterCode: `fn main() {
    let (a, b) = (15, 30);
    // Print the sum of the two values
}`,
    solutionCode: `fn main() {
    let (a, b) = (15, 30);
    println!("{}", a + b);
}`,
    expectedOutput: "45\n",
    hintsJson: [
      "Keep the destructuring line \`let (a, b) = (15, 30);\`.",
      'Print the total with \`println!("{}", a + b);\`.',
    ],
    estimatedMinutes: 3,
  },
  {
    slug: "rust-practice-array-index-58",
    title: "Reading an Array Index",
    promptMarkdown: `[Exercise 58] Reading an Array Index

Task: Read the item at index \`2\` of the array \`[10, 20, 30, 40]\` and print it.

Hint: Arrays are indexed from zero, so index \`2\` holds the third item.

Starter Code:

\`\`\`rust
fn main() {
    let values = [10, 20, 30, 40];
    // Print the item at index 2
}
\`\`\``,
    starterCode: `fn main() {
    let values = [10, 20, 30, 40];
    // Print the item at index 2
}`,
    solutionCode: `fn main() {
    let values = [10, 20, 30, 40];
    println!("{}", values[2]);
}`,
    expectedOutput: "30\n",
    hintsJson: [
      "Access the item with \`values[2]\`.",
      'Print it with \`println!("{}", values[2]);\`.',
    ],
    estimatedMinutes: 3,
  },
  {
    slug: "rust-practice-array-init-59",
    title: "Initializing an Array with Zeros",
    promptMarkdown: `[Exercise 59] Initializing an Array with Zeros

Task: Create an \`[i32; 5]\` filled with zeros and print it.

Hint: The repeat syntax \`[0; 5]\` creates five copies of \`0\`.

Starter Code:

\`\`\`rust
fn main() {
    // Create an [i32; 5] filled with zeros, then print it
}
\`\`\``,
    starterCode: `fn main() {
    // Create an [i32; 5] filled with zeros, then print it
}`,
    solutionCode: `fn main() {
    let numbers = [0; 5];
    println!("{:?}", numbers);
}`,
    expectedOutput: "[0, 0, 0, 0, 0]\n",
    hintsJson: [
      "Write \`let numbers = [0; 5];` inside \`fn main`.",
      'Print the array with \`println!("{:?}", numbers);`.',
    ],
    estimatedMinutes: 3,
  },
  {
    slug: "rust-practice-array-len-60",
    title: "Array Length with len()",
    promptMarkdown: `[Exercise 60] Array Length with len()

Task: Print how many items the array of five characters holds.

Hint: Call \`.len()\` on the array to get its item count.

Starter Code:

\`\`\`rust
fn main() {
    let letters = ['a', 'b', 'c', 'd', 'e'];
    // Print how many items the array holds
}
\`\`\``,
    starterCode: `fn main() {
    let letters = ['a', 'b', 'c', 'd', 'e'];
    // Print how many items the array holds
}`,
    solutionCode: `fn main() {
    let letters = ['a', 'b', 'c', 'd', 'e'];
    println!("{}", letters.len());
}`,
    expectedOutput: "5\n",
    hintsJson: [
      "Use the method call \`letters.len()\`.",
      'Print the result with \`println!("{}", letters.len());`.',
    ],
    estimatedMinutes: 3,
  },  {
    slug: "rust-practice-mutate-array-61",
    title: "Mutating an Array Item",
    promptMarkdown: `[Exercise 61] Mutating an Array Item

Task: Change the first item of the array \`[50, 60, 70]\` to \`100\`, then print the array.

Hint: Declare the array with \`let mut\` before changing an item.

Starter Code:

\`\`\`rust
fn main() {
    let mut values = [50, 60, 70];
    // Change the first item to 100, then print the array
}
\`\`\``,
    starterCode: `fn main() {
    let mut values = [50, 60, 70];
    // Change the first item to 100, then print the array
}`,
    solutionCode: `fn main() {
    let mut values = [50, 60, 70];
    values[0] = 100;
    println!("{:?}", values);
}`,
    expectedOutput: "[100, 60, 70]\n",
    hintsJson: [
      "Write the assignment \`values[0] = 100;\` inside \`fn main`.",
      'Print the array with \`println!("{:?}", values);`.',
    ],
    estimatedMinutes: 3,
  },
  {
    slug: "rust-practice-slice-range-62",
    title: "Taking a Slice",
    promptMarkdown: `[Exercise 62] Taking a Slice

Task: Take the slice \`&values[1..4]\` from the array \`[10, 20, 30, 40, 50]\` and print the slice.

Hint: The range \`1..4\` covers indexes 1, 2, and 3, and stops before index 4.

Starter Code:

\`\`\`rust
fn main() {
    let values = [10, 20, 30, 40, 50];
    // Take the slice &values[1..4] and print it
}
\`\`\``,
    starterCode: `fn main() {
    let values = [10, 20, 30, 40, 50];
    // Take the slice &values[1..4] and print it
}`,
    solutionCode: `fn main() {
    let values = [10, 20, 30, 40, 50];
    let slice = &values[1..4];
    println!("{:?}", slice);
}`,
    expectedOutput: "[20, 30, 40]\n",
    hintsJson: [
      "Bind the slice with \`let slice = &values[1..4];`.",
      'Print the slice with \`println!("{:?}", slice);`.',
    ],
    estimatedMinutes: 4,
  },
  {
    slug: "rust-practice-vec-macro-63",
    title: "Creating a Vector",
    promptMarkdown: `[Exercise 63] Creating a Vector

Task: Create a vector containing the names \`"Mango"\`, \`"Banana"\`, and \`"Pineapple"\`, then print it.

Hint: The \`vec!\` macro builds a vector from a list of values.

Starter Code:

\`\`\`rust
fn main() {
    // Create the vector, then print it
}
\`\`\``,
    starterCode: `fn main() {
    // Create the vector, then print it
}`,
    solutionCode: `fn main() {
    let fruits = vec!["Mango", "Banana", "Pineapple"];
    println!("{:?}", fruits);
}`,
    expectedOutput: "[\"Mango\", \"Banana\", \"Pineapple\"]\n",
    hintsJson: [
      "Write \`let fruits = vec![\"Mango\", \"Banana\", \"Pineapple\"];` inside \`fn main`.",
      'Print the vector with \`println!("{:?}", fruits);`.',
    ],
    estimatedMinutes: 3,
  },
  {
    slug: "rust-practice-vec-push-64",
    title: "Pushing Items onto a Vector",
    promptMarkdown: `[Exercise 64] Pushing Items onto a Vector

Task: Push \`4\` and \`5\` onto the vector \`[1, 2, 3]\`, then print the resulting vector.

Hint: Use \`numbers.push(value);\` once for each new item.

Starter Code:

\`\`\`rust
fn main() {
    let mut numbers = vec![1, 2, 3];
    // Push 4 and 5 onto the vector, then print it
}
\`\`\``,
    starterCode: `fn main() {
    let mut numbers = vec![1, 2, 3];
    // Push 4 and 5 onto the vector, then print it
}`,
    solutionCode: `fn main() {
    let mut numbers = vec![1, 2, 3];
    numbers.push(4);
    numbers.push(5);
    println!("{:?}", numbers);
}`,
    expectedOutput: "[1, 2, 3, 4, 5]\n",
    hintsJson: [
      "Call \`numbers.push(4);\` and then \`numbers.push(5);\`.",
      'Print the result with \`println!("{:?}", numbers);`.',
    ],
    estimatedMinutes: 3,
  },
  {
    slug: "rust-practice-vec-pop-65",
    title: "Removing the Last Item with pop",
    promptMarkdown: `[Exercise 65] Removing the Last Item with pop

Task: Remove the last item from the vector \`["A", "B", "C"]\`, then print both the remaining vector and the removed value.

Hint: \`pop()\` returns an \`Option\`, so print its result with \`{:?}\`.

Starter Code:

\`\`\`rust
fn main() {
    let mut items = vec!["A", "B", "C"];
    // Remove the last item, then print the remaining vector and the removed value
}
\`\`\``,
    starterCode: `fn main() {
    let mut items = vec!["A", "B", "C"];
    // Remove the last item, then print the remaining vector and the removed value
}`,
    solutionCode: `fn main() {
    let mut items = vec!["A", "B", "C"];
    let last = items.pop();
    println!("{:?}", items);
    println!("{:?}", last);
}`,
    expectedOutput: "[\"A\", \"B\"]\nSome(\"C\")\n",
    hintsJson: [
      "Save the result with \`let last = items.pop();`.",
      'Print the vector first, then print \`last\`, which shows as \`Some("C")\`.',
    ],
    estimatedMinutes: 4,
  },  {
    slug: "rust-practice-safe-get-66",
    title: "Safe Lookup with get",
    promptMarkdown: `[Exercise 66] Safe Lookup with get

Task: Read index \`10\` of the array \`[10, 20, 30]\` safely without panicking, then print the result.

Hint: \`.get()\` returns an \`Option\`, and \`.copied()\` turns it into an \`Option<i32>\`.

Starter Code:

\`\`\`rust
fn main() {
    let values = [10, 20, 30];
    // Read index 10 safely without panicking, then print the result
}
\`\`\``,
    starterCode: `fn main() {
    let values = [10, 20, 30];
    // Read index 10 safely without panicking, then print the result
}`,
    solutionCode: `fn main() {
    let values = [10, 20, 30];
    let item = values.get(10).copied();
    println!("{:?}", item);
}`,
    expectedOutput: "None\n",
    hintsJson: [
      "Write \`let item = values.get(10).copied();` inside \`fn main`.",
      'Print the option with \`println!("{:?}", item);`, which shows \`None\` for an out-of-range index.',
    ],
    estimatedMinutes: 4,
  },
  {
    slug: "rust-practice-mutable-iteration-67",
    title: "Mutable Iteration",
    promptMarkdown: `[Exercise 67] Mutable Iteration

Task: Use a mutable loop over the vector \`[1, 2, 3, 4]\` to double each item, then print the vector.

Hint: Iterate with \`for n in &mut numbers\` and change the item through the reference with \`*n *= 2;\`.

Starter Code:

\`\`\`rust
fn main() {
    let mut numbers = vec![1, 2, 3, 4];
    // Double every item using a mutable loop, then print the vector
    println!("{:?}", numbers);
}
\`\`\``,
    starterCode: `fn main() {
    let mut numbers = vec![1, 2, 3, 4];
    // Double every item using a mutable loop, then print the vector
    println!("{:?}", numbers);
}`,
    solutionCode: `fn main() {
    let mut numbers = vec![1, 2, 3, 4];
    for n in &mut numbers {
        *n *= 2;
    }
    println!("{:?}", numbers);
}`,
    expectedOutput: "[2, 4, 6, 8]\n",
    hintsJson: [
      "Write \`for n in &mut numbers { *n *= 2; }\` before the print.",
      "The \`&mut\` pattern lets each \`n\` be a mutable reference, and \`*\` reaches through it to change the item.",
    ],
    estimatedMinutes: 5,
  },
  {
    slug: "rust-practice-empty-vector-68",
    title: "Checking if a Vector is Empty",
    promptMarkdown: `[Exercise 68] Checking if a Vector is Empty

Task: Create an empty vector and print whether it is empty.

Hint: Build the vector with \`Vec::new()\` and check it with \`.is_empty()\`.

Starter Code:

\`\`\`rust
fn main() {
    // Create an empty vector, then print whether it is empty
}
\`\`\``,
    starterCode: `fn main() {
    // Create an empty vector, then print whether it is empty
}`,
    solutionCode: `fn main() {
    let numbers: Vec<i32> = Vec::new();
    println!("{}", numbers.is_empty());
}`,
    expectedOutput: "true\n",
    hintsJson: [
      "Write \`let numbers: Vec<i32> = Vec::new();` inside \`fn main\`.",
      'Print the check with \`println!("{}", numbers.is_empty());`.',
    ],
    estimatedMinutes: 3,
  },
  {
    slug: "rust-practice-vec-contains-69",
    title: "Checking Vector Contents",
    promptMarkdown: `[Exercise 69] Checking Vector Contents

Task: Check whether the vector containing \`"Python"\`, \`"Rust"\`, and \`"Go"\` contains \`"Rust"\`, then print the result.

Hint: Call \`.contains(&"Rust")\` on the vector.

Starter Code:

\`\`\`rust
fn main() {
    let languages = vec!["Python", "Rust", "Go"];
    // Check whether the vector contains "Rust", then print the result
}
\`\`\``,
    starterCode: `fn main() {
    let languages = vec!["Python", "Rust", "Go"];
    // Check whether the vector contains "Rust", then print the result
}`,
    solutionCode: `fn main() {
    let languages = vec!["Python", "Rust", "Go"];
    println!("{}", languages.contains(&"Rust"));
}`,
    expectedOutput: "true\n",
    hintsJson: [
      "Use the method call \`languages.contains(&\"Rust\")\`.",
      'Print the result with \`println!("{}", languages.contains(&"Rust"));`.',
    ],
    estimatedMinutes: 3,
  },
  {
    slug: "rust-practice-vec-extend-70",
    title: "Extending a Vector",
    promptMarkdown: `[Exercise 70] Extending a Vector

Task: Add the items \`3\` and \`4\` to the vector \`[1, 2]\`, then print the result.

Hint: Call \`numbers.extend([3, 4]);\` to add every item of the second list.

Starter Code:

\`\`\`rust
fn main() {
    let mut numbers = vec![1, 2];
    // Add the items 3 and 4 to the vector, then print it
}
\`\`\``,
    starterCode: `fn main() {
    let mut numbers = vec![1, 2];
    // Add the items 3 and 4 to the vector, then print it
}`,
    solutionCode: `fn main() {
    let mut numbers = vec![1, 2];
    numbers.extend([3, 4]);
    println!("{:?}", numbers);
}`,
    expectedOutput: "[1, 2, 3, 4]\n",
    hintsJson: [
      "Write \`numbers.extend([3, 4]);` inside \`fn main`.",
      'Print the result with \`println!("{:?}", numbers);`.',
    ],
    estimatedMinutes: 3,
  },
  {
    slug: "rust-practice-owned-string-71",
    title: "Owned String Allocation",
    promptMarkdown: `[Exercise 71] Owned String Allocation

Task: Convert the string slice \`"Hello"\` into an owned \`String\` using \`String::from\`, then print it.

Hint: Build the owned value with \`let greeting = String::from("Hello");\` and print it with \`println!\`.

Starter Code:

\`\`\`rust
fn main() {
    // TODO: convert the string slice "Hello" into an owned String using String::from, then print it
}
\`\`\``,
    starterCode: `fn main() {
    // TODO: convert the string slice "Hello" into an owned String using String::from, then print it
}`,
    solutionCode: `fn main() {
    let greeting = String::from("Hello");
    println!("{}", greeting);
}`,
    expectedOutput: "Hello\n",
    hintsJson: [
      "Create the owned string with `let greeting = String::from(\"Hello\");`.",
      "Print the owned value with `println!(\"{}\", greeting);`.",
    ],
    estimatedMinutes: 3,
  },
  {
    slug: "rust-practice-push-string-72",
    title: "Appending to a String",
    promptMarkdown: `[Exercise 72] Appending to a String

Task: Append \`" World"\` to the string \`String::from("Hello")\` using \`.push_str()\`, then print the result.

Hint: The string must be declared with \`let mut\` before you can append to it.

Starter Code:

\`\`\`rust
fn main() {
    let mut greeting = String::from("Hello");
    // TODO: append " World" to the string, then print the result
}
\`\`\``,
    starterCode: `fn main() {
    let mut greeting = String::from("Hello");
    // TODO: append " World" to the string, then print the result
}`,
    solutionCode: `fn main() {
    let mut greeting = String::from("Hello");
    greeting.push_str(" World");
    println!("{}", greeting);
}`,
    expectedOutput: "Hello World\n",
    hintsJson: [
      "Write `greeting.push_str(\" World\");` including the leading space.",
      "Print the modified string with `println!(\"{}\", greeting);`.",
    ],
    estimatedMinutes: 3,
  },
  {
    slug: "rust-practice-format-combine-73",
    title: "Combining Strings with format!",
    promptMarkdown: `[Exercise 73] Combining Strings with format!

Task: Combine the two owned strings \`first\` and \`last\` into one full name using \`format!\` without consuming either original, then print the full name and print both originals again.

Hint: \`format!\` borrows its arguments, so both originals stay usable afterwards.

Starter Code:

\`\`\`rust
fn main() {
    let first = String::from("Budi");
    let last = String::from("Santoso");
    // TODO: combine both names with format! without moving either original
    // then print the full name and print both originals again
}
\`\`\``,
    starterCode: `fn main() {
    let first = String::from("Budi");
    let last = String::from("Santoso");
    // TODO: combine both names with format! without moving either original
    // then print the full name and print both originals again
}`,
    solutionCode: `fn main() {
    let first = String::from("Budi");
    let last = String::from("Santoso");
    let full_name = format!("{} {}", first, last);
    println!("{}", full_name);
    println!("{} {}", first, last);
}`,
    expectedOutput: "Budi Santoso\nBudi Santoso\n",
    hintsJson: [
      "Build the combined name with `let full_name = format!(\"{} {}\", first, last);`.",
      "Print the full name first, then print `first` and `last` again to show they are still usable.",
    ],
    estimatedMinutes: 4,
  },
  {
    slug: "rust-practice-clone-string-74",
    title: "Cloning a String",
    promptMarkdown: `[Exercise 74] Cloning a String

Task: Clone the owned string \`"Rust"\` into a second variable so both values remain valid, then print both.

Hint: Calling \`.clone()\` on a \`String\` creates an independent copy instead of moving it.

Starter Code:

\`\`\`rust
fn main() {
    let word = String::from("Rust");
    // TODO: clone the string into a second variable, then print both values
}
\`\`\``,
    starterCode: `fn main() {
    let word = String::from("Rust");
    // TODO: clone the string into a second variable, then print both values
}`,
    solutionCode: `fn main() {
    let word = String::from("Rust");
    let copy = word.clone();
    println!("{}", word);
    println!("{}", copy);
}`,
    expectedOutput: "Rust\nRust\n",
    hintsJson: [
      "Write `let copy = word.clone();` — the original `word` stays valid.",
      "Print both values on separate lines with `println!`.",
    ],
    estimatedMinutes: 3,
  },
  {
    slug: "rust-practice-copy-integer-75",
    title: "Copy Semantics of i32",
    promptMarkdown: `[Exercise 75] Copy Semantics of i32

Task: Show that \`i32\` implements \`Copy\` by assigning \`42\` to a second variable, then print both values.

Hint: Copy types are duplicated on assignment, so the original variable stays usable.

Starter Code:

\`\`\`rust
fn main() {
    let x: i32 = 42;
    // TODO: assign x to another variable to show that i32 is Copy, then print both values
}
\`\`\``,
    starterCode: `fn main() {
    let x: i32 = 42;
    // TODO: assign x to another variable to show that i32 is Copy, then print both values
}`,
    solutionCode: `fn main() {
    let x: i32 = 42;
    let y = x;
    println!("{} {}", x, y);
}`,
    expectedOutput: "42 42\n",
    hintsJson: [
      "Write `let y = x;` — because `i32` is `Copy`, `x` remains usable.",
      "Print both values in one line with `println!(\"{} {}\", x, y);`.",
    ],
    estimatedMinutes: 3,
  },
  {
    slug: "rust-practice-immutable-borrow-76",
    title: "Immutable Borrowing",
    promptMarkdown: `[Exercise 76] Immutable Borrowing

Task: Define a function that takes a \`&String\` and returns its length. Borrow the string \`"Secret"\` with that function, print its length, and then print the original string to prove it is still usable.

Hint: Passing \`&message\` borrows the value, so the function does not take ownership.

Starter Code:

\`\`\`rust
fn main() {
    let message = String::from("Secret");
    // TODO: borrow the message with byte_length and print its length,
    // then print the message itself
    println!("{}", message);
}

fn byte_length(s: &String) -> usize {
    // TODO: return the length of the borrowed string
    0
}
\`\`\``,
    starterCode: `fn main() {
    let message = String::from("Secret");
    // TODO: borrow the message with byte_length and print its length,
    // then print the message itself
    println!("{}", message);
}

fn byte_length(s: &String) -> usize {
    // TODO: return the length of the borrowed string
    0
}`,
    solutionCode: `fn main() {
    let message = String::from("Secret");
    let length = byte_length(&message);
    println!("{}", length);
    println!("{}", message);
}

fn byte_length(s: &String) -> usize {
    s.len()
}`,
    expectedOutput: "6\nSecret\n",
    hintsJson: [
      "Call the function with a borrow: `let length = byte_length(&message);`.",
      "Inside `byte_length`, return `s.len()`; `\"Secret\"` has 6 bytes.",
    ],
    estimatedMinutes: 5,
  },
  {
    slug: "rust-practice-double-borrow-77",
    title: "Multiple Immutable Borrows",
    promptMarkdown: `[Exercise 77] Multiple Immutable Borrows

Task: Create two immutable references to the string \`"Shared"\` at the same time and print both values.

Hint: Rust allows any number of simultaneous immutable references to the same value.

Starter Code:

\`\`\`rust
fn main() {
    let data = String::from("Shared");
    // TODO: create two immutable references to data, then print both
}
\`\`\``,
    starterCode: `fn main() {
    let data = String::from("Shared");
    // TODO: create two immutable references to data, then print both
}`,
    solutionCode: `fn main() {
    let data = String::from("Shared");
    let r1 = &data;
    let r2 = &data;
    println!("{} {}", r1, r2);
}`,
    expectedOutput: "Shared Shared\n",
    hintsJson: [
      "Write `let r1 = &data;` and `let r2 = &data;` — several `&` borrows can coexist.",
      "Print both references with `println!(\"{} {}\", r1, r2);`.",
    ],
    estimatedMinutes: 4,
  },
  {
    slug: "rust-practice-mutable-borrow-78",
    title: "Mutable Borrowing",
    promptMarkdown: `[Exercise 78] Mutable Borrowing

Task: Mutably borrow the string \`"Hello"\` and append \`" Rust"\` through the reference, then print the result.

Hint: Declare the string with \`let mut\`, then create the reference with \`&mut\`.

Starter Code:

\`\`\`rust
fn main() {
    let mut text = String::from("Hello");
    // TODO: borrow the string mutably and append " Rust" through the reference,
    // then print the result
    println!("{}", text);
}
\`\`\``,
    starterCode: `fn main() {
    let mut text = String::from("Hello");
    // TODO: borrow the string mutably and append " Rust" through the reference,
    // then print the result
    println!("{}", text);
}`,
    solutionCode: `fn main() {
    let mut text = String::from("Hello");
    let r = &mut text;
    r.push_str(" Rust");
    println!("{}", text);
}`,
    expectedOutput: "Hello Rust\n",
    hintsJson: [
      "Create the mutable reference with `let r = &mut text;`.",
      "Append through the reference with `r.push_str(\" Rust\");`.",
    ],
    estimatedMinutes: 4,
  },
  {
    slug: "rust-practice-nll-borrows-79",
    title: "Non-Lexical Lifetimes",
    promptMarkdown: `[Exercise 79] Non-Lexical Lifetimes

Task: Append \`"1"\` with one mutable reference, stop using that reference, then create a second mutable reference to append \`"2"\`. Print the final string.

Hint: With non-lexical lifetimes, the first mutable borrow ends after its last use, so the second borrow does not overlap.

Starter Code:

\`\`\`rust
fn main() {
    let mut s = String::from("text");
    // TODO: append "1" with one mutable reference, then append "2"
    // with a second mutable reference, and print the result
    println!("{}", s);
}
\`\`\``,
    starterCode: `fn main() {
    let mut s = String::from("text");
    // TODO: append "1" with one mutable reference, then append "2"
    // with a second mutable reference, and print the result
    println!("{}", s);
}`,
    solutionCode: `fn main() {
    let mut s = String::from("text");
    let r1 = &mut s;
    r1.push_str("1");
    let r2 = &mut s;
    r2.push_str("2");
    println!("{}", s);
}`,
    expectedOutput: "text12\n",
    hintsJson: [
      "Write `let r1 = &mut s;` and use it to append \`\"1\"`.",
      "After the last use of `r1`, create `let r2 = &mut s;` and append \`\"2\"` — the borrows never overlap.",
    ],
    estimatedMinutes: 5,
  },
  {
    slug: "rust-practice-string-slice-80",
    title: "String Slices",
    promptMarkdown: `[Exercise 80] String Slices

Task: Slice the first five characters of \`"Learn Rust"\` using \`[0..5]\` and print the slice.

Hint: String indexing must land on a valid UTF-8 byte boundary; with ASCII text every boundary is valid.

Starter Code:

\`\`\`rust
fn main() {
    let sentence = String::from("Learn Rust");
    // TODO: slice the first five characters with a valid byte range, then print the slice
}
\`\`\``,
    starterCode: `fn main() {
    let sentence = String::from("Learn Rust");
    // TODO: slice the first five characters with a valid byte range, then print the slice
}`,
    solutionCode: `fn main() {
    let sentence = String::from("Learn Rust");
    let slice = &sentence[0..5];
    println!("{}", slice);
}`,
    expectedOutput: "Learn\n",
    hintsJson: [
      "Write `let slice = &sentence[0..5];` — the range ends on an ASCII byte boundary.",
      "Print the slice with `println!(\"{}\", slice);`.",
    ],
    estimatedMinutes: 4,
  },
  {
    slug: "rust-practice-deref-str-81",
    title: "Working with &str Parameters",
    promptMarkdown: `[Exercise 81] Working with &str Parameters

Task: Define a function that takes a \`&str\` parameter and returns its length. Call it once with the owned string \`"Hello"\` and once with the literal \`"World"\`, and print both lengths.

Hint: A \`&str\` parameter accepts both \`&String\` (through deref coercion) and string literals.

Starter Code:

\`\`\`rust
fn main() {
    let greeting = String::from("Hello");
    // TODO: call word_length with the greeting and with the literal "World",
    // then print both lengths
    println!("{}", greeting);
}

fn word_length(s: &str) -> usize {
    // TODO: return the length of the borrowed string
    0
}
\`\`\``,
    starterCode: `fn main() {
    let greeting = String::from("Hello");
    // TODO: call word_length with the greeting and with the literal "World",
    // then print both lengths
    println!("{}", greeting);
}

fn word_length(s: &str) -> usize {
    // TODO: return the length of the borrowed string
    0
}`,
    solutionCode: `fn main() {
    let greeting = String::from("Hello");
    println!("{}", word_length(&greeting));
    println!("{}", word_length("World"));
}

fn word_length(s: &str) -> usize {
    s.len()
}`,
    expectedOutput: "5\n5\n",
    hintsJson: [
      "Pass the owned string as `&greeting`; coercion turns it into a `&str` automatically.",
      "Pass the literal directly with `word_length(\"World\")`.",
    ],
    estimatedMinutes: 5,
  },
  {
    slug: "rust-practice-case-conversion-82",
    title: "Case Conversion",
    promptMarkdown: `[Exercise 82] Case Conversion

Task: Print the uppercase and lowercase versions of the string \`"RustLang"\`.

Hint: Use the \`.to_uppercase()\` and \`.to_lowercase()\` methods; both return new owned strings.

Starter Code:

\`\`\`rust
fn main() {
    let word = "RustLang";
    // TODO: print the uppercase version, then print the lowercase version
}
\`\`\``,
    starterCode: `fn main() {
    let word = "RustLang";
    // TODO: print the uppercase version, then print the lowercase version
}`,
    solutionCode: `fn main() {
    let word = "RustLang";
    println!("{}", word.to_uppercase());
    println!("{}", word.to_lowercase());
}`,
    expectedOutput: "RUSTLANG\nrustlang\n",
    hintsJson: [
      "Write `word.to_uppercase()` inside the first `println!`.",
      "Write `word.to_lowercase()` inside the second `println!`.",
    ],
    estimatedMinutes: 3,
  },
  {
    slug: "rust-practice-user-struct-83",
    title: "Defining a Struct",
    promptMarkdown: `[Exercise 83] Defining a Struct

Task: Define a \`User\` struct with an owned \`name: String\` and an \`age: u32\`. Create a user named \`"Alice"\` with age \`22\`, then print the name.

Hint: Struct fields are initialized with the \`Field { field: value }\` syntax.

Starter Code:

\`\`\`rust
fn main() {
    // TODO: create a User named "Alice" with age 22, then print the name
}

struct User {
    name: String,
    age: u32,
}
\`\`\``,
    starterCode: `fn main() {
    // TODO: create a User named "Alice" with age 22, then print the name
}

struct User {
    name: String,
    age: u32,
}`,
    solutionCode: `fn main() {
    let user = User {
        name: String::from("Alice"),
        age: 22,
    };
    println!("{}", user.name);
}

struct User {
    name: String,
    age: u32,
}`,
    expectedOutput: "Alice\n",
    hintsJson: [
      "Build the instance with `let user = User { name: String::from(\"Alice\"), age: 22 };`.",
      "Print the field with `println!(\"{}\", user.name);`.",
    ],
    estimatedMinutes: 4,
  },
  {
    slug: "rust-practice-mutate-struct-84",
    title: "Mutating Struct Fields",
    promptMarkdown: `[Exercise 84] Mutating Struct Fields

Task: Change Alice's age from \`22\` to \`23\` in a mutable struct instance, then print the new age.

Hint: The variable needs \`let mut\`, and the field is updated with dot assignment.

Starter Code:

\`\`\`rust
fn main() {
    let mut user = User {
        name: String::from("Alice"),
        age: 22,
    };
    // TODO: change the age from 22 to 23, then print the new age
    println!("{}", user.age);
}

struct User {
    name: String,
    age: u32,
}
\`\`\``,
    starterCode: `fn main() {
    let mut user = User {
        name: String::from("Alice"),
        age: 22,
    };
    // TODO: change the age from 22 to 23, then print the new age
    println!("{}", user.age);
}

struct User {
    name: String,
    age: u32,
}`,
    solutionCode: `fn main() {
    let mut user = User {
        name: String::from("Alice"),
        age: 22,
    };
    user.age = 23;
    println!("{}", user.age);
}

struct User {
    name: String,
    age: u32,
}`,
    expectedOutput: "23\n",
    hintsJson: [
      "Assign the new value with `user.age = 23;`.",
      "Print the updated field with `println!(\"{}\", user.age);`.",
    ],
    estimatedMinutes: 4,
  },
  {
    slug: "rust-practice-tuple-struct-85",
    title: "Tuple Structs",
    promptMarkdown: `[Exercise 85] Tuple Structs

Task: Define a tuple struct \`Color(u8, u8, u8)\`, create a red color with \`(255, 0, 0)\`, and print its first field.

Hint: Tuple struct fields are accessed by index, like \`red.0\`.

Starter Code:

\`\`\`rust
fn main() {
    // TODO: create a Color representing red with rgb (255, 0, 0), then print the first field
}

struct Color(u8, u8, u8);
\`\`\``,
    starterCode: `fn main() {
    // TODO: create a Color representing red with rgb (255, 0, 0), then print the first field
}

struct Color(u8, u8, u8);`,
    solutionCode: `fn main() {
    let red = Color(255, 0, 0);
    println!("{}", red.0);
}

struct Color(u8, u8, u8);`,
    expectedOutput: "255\n",
    hintsJson: [
      "Create the instance with `let red = Color(255, 0, 0);`.",
      "Read the first field with `println!(\"{}\", red.0);`.",
    ],
    estimatedMinutes: 4,
  },
  {
    slug: "rust-practice-square-method-86",
    title: "Struct Methods",
    promptMarkdown: `[Exercise 86] Struct Methods

Task: Implement an \`area(&self) -> u32\` method on the \`Square\` struct that returns the side multiplied by itself. Create a square with side \`6\` and print its area.

Hint: A method takes \`&self\` as its first parameter and is defined inside an \`impl\` block.

Starter Code:

\`\`\`rust
fn main() {
    // TODO: create a Square with side 6, then print its area
}

struct Square {
    side: u32,
}

impl Square {
    fn area(&self) -> u32 {
        // TODO: return the side length multiplied by itself
        0
    }
}
\`\`\``,
    starterCode: `fn main() {
    // TODO: create a Square with side 6, then print its area
}

struct Square {
    side: u32,
}

impl Square {
    fn area(&self) -> u32 {
        // TODO: return the side length multiplied by itself
        0
    }
}`,
    solutionCode: `fn main() {
    let square = Square { side: 6 };
    println!("{}", square.area());
}

struct Square {
    side: u32,
}

impl Square {
    fn area(&self) -> u32 {
        self.side * self.side
    }
}`,
    expectedOutput: "36\n",
    hintsJson: [
      "Inside the method, return `self.side * self.side`.",
      "Create the instance with `let square = Square { side: 6 };` and print `square.area()`.",
    ],
    estimatedMinutes: 5,
  },
  {
    slug: "rust-practice-square-constructor-87",
    title: "Associated Constructors",
    promptMarkdown: `[Exercise 87] Associated Constructors

Task: Implement an associated function \`Square::new(side: u32) -> Self\` that constructs a square. Create a square with side \`8\` and print its \`side\` field.

Hint: An associated function has no \`self\` parameter; call it as \`Square::new(8)\`.

Starter Code:

\`\`\`rust
fn main() {
    // TODO: create a Square with side 8 through the new constructor, then print the side field
}

struct Square {
    side: u32,
}

impl Square {
    fn new(side: u32) -> Self {
        // TODO: return a Square that stores the given side
        Square { side: 0 }
    }
}
\`\`\``,
    starterCode: `fn main() {
    // TODO: create a Square with side 8 through the new constructor, then print the side field
}

struct Square {
    side: u32,
}

impl Square {
    fn new(side: u32) -> Self {
        // TODO: return a Square that stores the given side
        Square { side: 0 }
    }
}`,
    solutionCode: `fn main() {
    let square = Square::new(8);
    println!("{}", square.side);
}

struct Square {
    side: u32,
}

impl Square {
    fn new(side: u32) -> Self {
        Square { side }
    }
}`,
    expectedOutput: "8\n",
    hintsJson: [
      "Shorthand the field with `Square { side }` inside the constructor.",
      "Call it in `main` with `let square = Square::new(8);`.",
    ],
    estimatedMinutes: 5,
  },
  {
    slug: "rust-practice-traffic-light-88",
    title: "Defining an Enum",
    promptMarkdown: `[Exercise 88] Defining an Enum

Task: Define a \`TrafficLight\` enum with the variants \`Red\`, \`Yellow\`, and \`Green\`. Create a value representing \`Green\` and print it.

Hint: Derive \`Debug\` so the value can be printed with the \`{:?}\` placeholder.

Starter Code:

\`\`\`rust
fn main() {
    // TODO: create a TrafficLight value that represents Green, then print it
}

#[derive(Debug)]
enum TrafficLight {
    Red,
    Yellow,
    Green,
}
\`\`\``,
    starterCode: `fn main() {
    // TODO: create a TrafficLight value that represents Green, then print it
}

#[derive(Debug)]
enum TrafficLight {
    Red,
    Yellow,
    Green,
}`,
    solutionCode: `fn main() {
    let light = TrafficLight::Green;
    println!("{:?}", light);
}

#[derive(Debug)]
enum TrafficLight {
    Red,
    Yellow,
    Green,
}`,
    expectedOutput: "Green\n",
    hintsJson: [
      "Pick the variant with `let light = TrafficLight::Green;`.",
      "Print it with `println!(\"{:?}\", light);`, which needs the `Debug` derive.",
    ],
    estimatedMinutes: 4,
  },
  {
    slug: "rust-practice-traffic-light-match-89",
    title: "Exhaustive Enum Match",
    promptMarkdown: `[Exercise 89] Exhaustive Enum Match

Task: Use an exhaustive \`match\` on the traffic-light variants to return \`"Stop"\`, \`"Caution"\`, or \`"Go"\`. Demonstrate every variant and print each result.

Hint: A \`match\` on an enum must cover all variants, with no wildcard needed.

Starter Code:

\`\`\`rust
fn main() {
    // TODO: print the action for each traffic light using the function below
    println!("{}", traffic_light_action(TrafficLight::Red));
}

enum TrafficLight {
    Red,
    Yellow,
    Green,
}

fn traffic_light_action(light: TrafficLight) -> &'static str {
    // TODO: return "Stop" for Red, "Caution" for Yellow, and "Go" for Green
    match light {
        TrafficLight::Red => "Stop",
        TrafficLight::Yellow => "Stop",
        TrafficLight::Green => "Stop",
    }
}
\`\`\``,
    starterCode: `fn main() {
    // TODO: print the action for each traffic light using the function below
    println!("{}", traffic_light_action(TrafficLight::Red));
}

enum TrafficLight {
    Red,
    Yellow,
    Green,
}

fn traffic_light_action(light: TrafficLight) -> &'static str {
    // TODO: return "Stop" for Red, "Caution" for Yellow, and "Go" for Green
    match light {
        TrafficLight::Red => "Stop",
        TrafficLight::Yellow => "Stop",
        TrafficLight::Green => "Stop",
    }
}`,
    solutionCode: `fn main() {
    println!("{}", traffic_light_action(TrafficLight::Red));
    println!("{}", traffic_light_action(TrafficLight::Yellow));
    println!("{}", traffic_light_action(TrafficLight::Green));
}

enum TrafficLight {
    Red,
    Yellow,
    Green,
}

fn traffic_light_action(light: TrafficLight) -> &'static str {
    match light {
        TrafficLight::Red => "Stop",
        TrafficLight::Yellow => "Caution",
        TrafficLight::Green => "Go",
    }
}`,
    expectedOutput: "Stop\nCaution\nGo\n",
    hintsJson: [
      "Fix the arms so `TrafficLight::Yellow` returns \`\"Caution\"` and `TrafficLight::Green` returns \`\"Go\"`.",
      "Add one `println!` call for each variant inside `main`.",
    ],
    estimatedMinutes: 6,
  },
  {
    slug: "rust-practice-match-integers-90",
    title: "Matching Integers",
    promptMarkdown: `[Exercise 90] Matching Integers

Task: Write a function that matches the integer \`1\` to \`"One"\`, \`2\` to \`"Two"\`, and every other number to \`"Other"\`. Demonstrate it with \`5\`, \`1\`, and \`2\`.

Hint: The wildcard arm \`_\` catches every value that the numbered arms do not match.

Starter Code:

\`\`\`rust
fn main() {
    // TODO: print the name for 5, 1, and 2 using the function below
    println!("{}", number_name(5));
}

fn number_name(n: i32) -> &'static str {
    // TODO: return "One" for 1, "Two" for 2, and "Other" for every other number
    "Other"
}
\`\`\``,
    starterCode: `fn main() {
    // TODO: print the name for 5, 1, and 2 using the function below
    println!("{}", number_name(5));
}

fn number_name(n: i32) -> &'static str {
    // TODO: return "One" for 1, "Two" for 2, and "Other" for every other number
    "Other"
}`,
    solutionCode: `fn main() {
    println!("{}", number_name(5));
    println!("{}", number_name(1));
    println!("{}", number_name(2));
}

fn number_name(n: i32) -> &'static str {
    match n {
        1 => "One",
        2 => "Two",
        _ => "Other",
    }
}`,
    expectedOutput: "Other\nOne\nTwo\n",
    hintsJson: [
      "Match on `n` with arms `1 => \"One\"`, `2 => \"Two\"`, and `_ => \"Other\"`.",
      "Add `println!` calls for 1 and 2 after the existing call for 5.",
    ],
    estimatedMinutes: 5,
  },
  {
    slug: "rust-practice-message-enum-91",
    title: "Enum Variants with Data",
    promptMarkdown: `[Exercise 91] Enum Variants with Data

Task: Define an enum with a no-data \`Quit\` variant and a \`Text(String)\` variant. Use an exhaustive \`match\` to process both variants, and demonstrate them with \`"Hello Rust"\` as the text.

Hint: The \`Text(text)\` arm binds the inner string, which the function can return directly.

Starter Code:

\`\`\`rust
fn main() {
    // TODO: print the processed result for both message variants
    println!("{}", process_message(Message::Text(String::from("Hello Rust"))));
}

enum Message {
    Quit,
    Text(String),
}

fn process_message(message: Message) -> String {
    // TODO: for the Text variant, return the inner text instead of the placeholder
    match message {
        Message::Quit => String::from("Quitting"),
        Message::Text(_) => String::from("placeholder"),
    }
}
\`\`\``,
    starterCode: `fn main() {
    // TODO: print the processed result for both message variants
    println!("{}", process_message(Message::Text(String::from("Hello Rust"))));
}

enum Message {
    Quit,
    Text(String),
}

fn process_message(message: Message) -> String {
    // TODO: for the Text variant, return the inner text instead of the placeholder
    match message {
        Message::Quit => String::from("Quitting"),
        Message::Text(_) => String::from("placeholder"),
    }
}`,
    solutionCode: `fn main() {
    println!("{}", process_message(Message::Quit));
    println!("{}", process_message(Message::Text(String::from("Hello Rust"))));
}

enum Message {
    Quit,
    Text(String),
}

fn process_message(message: Message) -> String {
    match message {
        Message::Quit => String::from("Quitting"),
        Message::Text(text) => text,
    }
}`,
    expectedOutput: "Quitting\nHello Rust\n",
    hintsJson: [
      "Bind the inner value in the arm: `Message::Text(text) => text`.",
      "Add a second `println!` call in `main` for `Message::Quit`.",
    ],
    estimatedMinutes: 6,
  },
  {
    slug: "rust-practice-if-let-92",
    title: "Concise Matching with if let",
    promptMarkdown: `[Exercise 92] Concise Matching with if let

Task: Use \`if let\` to extract the value inside \`Some(value)\`, or use \`0\` for \`None\`. Demonstrate it with \`Some(99)\` and \`None\`, and print both results.

Hint: \`if let Some(number) = value { ... }\` only runs when the option holds a value.

Starter Code:

\`\`\`rust
fn main() {
    // TODO: use if let to return the number inside Some, or 0 for None
    println!("{}", or_zero(Some(99)));
    println!("{}", or_zero(None));
}

fn or_zero(value: Option<i32>) -> i32 {
    // TODO: use if let Some(number) to extract the value, and return 0 for None
    0
}
\`\`\``,
    starterCode: `fn main() {
    // TODO: use if let to return the number inside Some, or 0 for None
    println!("{}", or_zero(Some(99)));
    println!("{}", or_zero(None));
}

fn or_zero(value: Option<i32>) -> i32 {
    // TODO: use if let Some(number) to extract the value, and return 0 for None
    0
}`,
    solutionCode: `fn main() {
    println!("{}", or_zero(Some(99)));
    println!("{}", or_zero(None));
}

fn or_zero(value: Option<i32>) -> i32 {
    if let Some(number) = value {
        return number;
    }
    0
}`,
    expectedOutput: "99\n0\n",
    hintsJson: [
      "Write `if let Some(number) = value { return number; }` at the top of the function.",
      "Keep `0` as the final expression for the `None` case.",
    ],
    estimatedMinutes: 5,
  },
  {
    slug: "rust-practice-unwrap-or-93",
    title: "Default Values with unwrap_or",
    promptMarkdown: `[Exercise 93] Default Values with unwrap_or

Task: Use \`.unwrap_or(0)\` on two \`Option<i32>\` values: \`None\` and \`Some(85)\`. Print both results.

Hint: \`unwrap_or\` returns the inner value when present, and the default when the option is \`None\`.

Starter Code:

\`\`\`rust
fn main() {
    let score: Option<i32> = None;
    let best: Option<i32> = Some(85);
    // TODO: use .unwrap_or(0) on both values, then print the results
}
\`\`\``,
    starterCode: `fn main() {
    let score: Option<i32> = None;
    let best: Option<i32> = Some(85);
    // TODO: use .unwrap_or(0) on both values, then print the results
}`,
    solutionCode: `fn main() {
    let score: Option<i32> = None;
    let best: Option<i32> = Some(85);
    println!("{}", score.unwrap_or(0));
    println!("{}", best.unwrap_or(0));
}`,
    expectedOutput: "0\n85\n",
    hintsJson: [
      "Write `score.unwrap_or(0)` to replace `None` with the default.",
      "Print each unwrapped value on its own line with `println!`.",
    ],
    estimatedMinutes: 4,
  },
  {
    slug: "rust-practice-first-option-94",
    title: "Returning an Option",
    promptMarkdown: `[Exercise 94] Returning an Option

Task: Define a function that returns the first item of a slice as \`Option<i32>\`: \`Some(value)\` when the slice has items, and \`None\` when it is empty. Demonstrate it with \`[10, 20]\` and with an empty slice.

Hint: Check \`items.is_empty()\` first and return \`None\` early.

Starter Code:

\`\`\`rust
fn main() {
    // TODO: call first_item with [10, 20] and with an empty slice, then print both results
    println!("{:?}", first_item(&[10, 20]));
}

fn first_item(items: &[i32]) -> Option<i32> {
    // TODO: return Some(first item) when the slice is not empty, otherwise None
    None
}
\`\`\``,
    starterCode: `fn main() {
    // TODO: call first_item with [10, 20] and with an empty slice, then print both results
    println!("{:?}", first_item(&[10, 20]));
}

fn first_item(items: &[i32]) -> Option<i32> {
    // TODO: return Some(first item) when the slice is not empty, otherwise None
    None
}`,
    solutionCode: `fn main() {
    println!("{:?}", first_item(&[10, 20]));
    println!("{:?}", first_item(&[]));
}

fn first_item(items: &[i32]) -> Option<i32> {
    if items.is_empty() {
        return None;
    }
    Some(items[0])
}`,
    expectedOutput: "Some(10)\nNone\n",
    hintsJson: [
      "Return early with `None` when `items.is_empty()`.",
      "Otherwise return `Some(items[0])`, and print the empty-slice case in `main` with `first_item(&[])`.",
    ],
    estimatedMinutes: 5,
  },
  {
    slug: "rust-practice-result-age-95",
    title: "Handling a Result",
    promptMarkdown: `[Exercise 95] Handling a Result

Task: Define a function that returns \`Ok("You can get a driver's license")\` when the age is \`17\` or more, and an \`Err\` with an English message otherwise. Use \`match\` to demonstrate ages \`15\` and \`20\`, printing the message in each case.

Hint: \`match\` on a \`Result\` needs arms for both \`Ok\` and \`Err\`.

Starter Code:

\`\`\`rust
fn main() {
    // TODO: print the message from check_age for ages 15 and 20 using match
}

fn check_age(age: u32) -> Result<&'static str, &'static str> {
    // TODO: return Ok("You can get a driver's license") when age is 17 or more,
    // otherwise return Err("You are not eligible to get a driver's license yet")
    Err("You are not eligible to get a driver's license yet")
}
\`\`\``,
    starterCode: `fn main() {
    // TODO: print the message from check_age for ages 15 and 20 using match
}

fn check_age(age: u32) -> Result<&'static str, &'static str> {
    // TODO: return Ok("You can get a driver's license") when age is 17 or more,
    // otherwise return Err("You are not eligible to get a driver's license yet")
    Err("You are not eligible to get a driver's license yet")
}`,
    solutionCode: `fn main() {
    for age in [15, 20] {
        match check_age(age) {
            Ok(message) => println!("{}", message),
            Err(message) => println!("{}", message),
        }
    }
}

fn check_age(age: u32) -> Result<&'static str, &'static str> {
    if age >= 17 {
        Ok("You can get a driver's license")
    } else {
        Err("You are not eligible to get a driver's license yet")
    }
}`,
    expectedOutput: "You are not eligible to get a driver's license yet\nYou can get a driver's license\n",
    hintsJson: [
      "In `check_age`, compare with `age >= 17` and return the matching `Ok` or `Err`.",
      "In `main`, match the result and print the message from either arm for both ages.",
    ],
    estimatedMinutes: 6,
  },
  {
    slug: "rust-practice-parse-result-96",
    title: "Parsing with Result",
    promptMarkdown: `[Exercise 96] Parsing with Result

Task: Parse a string as \`i32\` and map a parse failure to \`Err("Conversion failed")\`. Demonstrate it with \`"123"\` and \`"abc"\`, and print both results.

Hint: \`text.parse::<i32>()\` returns a \`Result\`, which you can match on directly.

Starter Code:

\`\`\`rust
fn main() {
    // TODO: print the parse result for "123" and for "abc"
    println!("{:?}", parse_number("123"));
}

fn parse_number(text: &str) -> Result<i32, &'static str> {
    // TODO: return Ok(number) when the string parses as i32,
    // otherwise return Err("Conversion failed")
    Err("Conversion failed")
}
\`\`\``,
    starterCode: `fn main() {
    // TODO: print the parse result for "123" and for "abc"
    println!("{:?}", parse_number("123"));
}

fn parse_number(text: &str) -> Result<i32, &'static str> {
    // TODO: return Ok(number) when the string parses as i32,
    // otherwise return Err("Conversion failed")
    Err("Conversion failed")
}`,
    solutionCode: `fn main() {
    println!("{:?}", parse_number("123"));
    println!("{:?}", parse_number("abc"));
}

fn parse_number(text: &str) -> Result<i32, &'static str> {
    match text.parse::<i32>() {
        Ok(number) => Ok(number),
        Err(_) => Err("Conversion failed"),
    }
}`,
    expectedOutput: "Ok(123)\nErr(\"Conversion failed\")\n",
    hintsJson: [
      "Match on `text.parse::<i32>()` with arms `Ok(number) => Ok(number)` and `Err(_) => Err(\"Conversion failed\")`.",
      "Add a second `println!` call in `main` for `parse_number(\"abc\")`.",
    ],
    estimatedMinutes: 6,
  },
  {
    slug: "rust-practice-error-propagation-97",
    title: "Error Propagation with ?",
    promptMarkdown: `[Exercise 97] Error Propagation with ?

Task: Use the \`?\` operator to parse a string into an integer and return \`Ok(number + 10)\`. Demonstrate it with \`"25"\` by printing the successful result, and with \`"abc"\` by printing whether the result is an error.

Hint: The \`?\` operator returns early from the function when parsing fails, so only the boolean check needs the failed case.

Starter Code:

\`\`\`rust
fn main() {
    // TODO: print the successful result for "25",
    // then print whether "abc" produces an error
}

fn add_ten(text: &str) -> Result<i32, std::num::ParseIntError> {
    // TODO: parse the string with the ? operator, then return number + 10
    Ok(0)
}
\`\`\``,
    starterCode: `fn main() {
    // TODO: print the successful result for "25",
    // then print whether "abc" produces an error
}

fn add_ten(text: &str) -> Result<i32, std::num::ParseIntError> {
    // TODO: parse the string with the ? operator, then return number + 10
    Ok(0)
}`,
    solutionCode: `fn main() {
    println!("{}", add_ten("25").unwrap());
    println!("{}", add_ten("abc").is_err());
}

fn add_ten(text: &str) -> Result<i32, std::num::ParseIntError> {
    let number: i32 = text.parse::<i32>()?;
    Ok(number + 10)
}`,
    expectedOutput: "35\ntrue\n",
    hintsJson: [
      "Write `let number: i32 = text.parse::<i32>()?;` and finish with `Ok(number + 10)`.",
      "Print the successful value with `add_ten(\"25\").unwrap()` and the failure check with `add_ten(\"abc\").is_err()`.",
    ],
    estimatedMinutes: 7,
  },
  {
    slug: "rust-practice-hashmap-capital-98",
    title: "HashMap Insert and Lookup",
    promptMarkdown: `[Exercise 98] HashMap Insert and Lookup

Task: Insert the pair \`("Indonesia", "Jakarta")\` into a \`HashMap\` and safely look up the capital of \`"Indonesia"\`. Print the lookup result.

Hint: \`.get()\` returns an \`Option\`, so the lookup is safe even when the key is missing.

Starter Code:

\`\`\`rust
fn main() {
    let mut capitals: std::collections::HashMap<&str, &str> = std::collections::HashMap::new();
    // TODO: insert ("Indonesia", "Jakarta") into the map, then print the capital
    println!("{:?}", capitals.get("Indonesia"));
}
\`\`\``,
    starterCode: `fn main() {
    let mut capitals: std::collections::HashMap<&str, &str> = std::collections::HashMap::new();
    // TODO: insert ("Indonesia", "Jakarta") into the map, then print the capital
    println!("{:?}", capitals.get("Indonesia"));
}`,
    solutionCode: `fn main() {
    let mut capitals: std::collections::HashMap<&str, &str> = std::collections::HashMap::new();
    capitals.insert("Indonesia", "Jakarta");
    println!("{:?}", capitals.get("Indonesia"));
}`,
    expectedOutput: "Some(\"Jakarta\")\n",
    hintsJson: [
      "Write `capitals.insert(\"Indonesia\", \"Jakarta\");` before the lookup.",
      "Keep the lookup with `capitals.get(\"Indonesia\")`; printing it shows `Some(\"Jakarta\")`.",
    ],
    estimatedMinutes: 5,
  },
  {
    slug: "rust-practice-multiply-closure-99",
    title: "Typed Closures",
    promptMarkdown: `[Exercise 99] Typed Closures

Task: Define a closure named \`multiply\` that takes two \`i32\` values and returns their product, with explicit types on both parameters and the return value. Call it with \`4\` and \`5\`, and print the result.

Hint: The full syntax is \`|a: i32, b: i32| -> i32 { a * b }\`.

Starter Code:

\`\`\`rust
fn main() {
    // TODO: define a closure named multiply that takes two i32 values and
    // returns their product, then call it with 4 and 5 and print the result
    println!("{}", 0);
}
\`\`\``,
    starterCode: `fn main() {
    // TODO: define a closure named multiply that takes two i32 values and
    // returns their product, then call it with 4 and 5 and print the result
    println!("{}", 0);
}`,
    solutionCode: `fn main() {
    let multiply = |a: i32, b: i32| -> i32 { a * b };
    println!("{}", multiply(4, 5));
}`,
    expectedOutput: "20\n",
    hintsJson: [
      "Store the closure with `let multiply = |a: i32, b: i32| -> i32 { a * b };`.",
      "Call it like a function with `multiply(4, 5)` inside `println!`.",
    ],
    estimatedMinutes: 4,
  },
  {
    slug: "rust-practice-discount-capstone-100",
    title: "Discount Calculator Capstone",
    promptMarkdown: `[Exercise 100] Discount Calculator Capstone

Task: Define a \`Product\` struct with a \`name: String\` and a \`price: f64\`, and implement a method that applies a \`10%\` discount (multiply by \`0.9\`) only when the price is strictly greater than \`100000.0\`. Demonstrate it with a running shoe priced \`250000.0\`, a shirt priced \`50000.0\`, and a product priced exactly \`100000.0\`, printing each final price.

Hint: The exact-price product must not be discounted; the condition is \`>\`, not \`>=\`.

Starter Code:

\`\`\`rust
fn main() {
    // TODO: create the three products and print each final price
    println!("{:.1}", Product { name: String::from("Running Shoes"), price: 250000.0 }.final_price());
}

struct Product {
    name: String,
    price: f64,
}

impl Product {
    fn final_price(&self) -> f64 {
        // TODO: apply a 10% discount only when the price is strictly greater than 100000.0
        self.price
    }
}
\`\`\``,
    starterCode: `fn main() {
    // TODO: create the three products and print each final price
    println!("{:.1}", Product { name: String::from("Running Shoes"), price: 250000.0 }.final_price());
}

struct Product {
    name: String,
    price: f64,
}

impl Product {
    fn final_price(&self) -> f64 {
        // TODO: apply a 10% discount only when the price is strictly greater than 100000.0
        self.price
    }
}`,
    solutionCode: `fn main() {
    let shoes = Product { name: String::from("Running Shoes"), price: 250000.0 };
    let shirt = Product { name: String::from("Shirt"), price: 50000.0 };
    let exact = Product { name: String::from("No Discount Product"), price: 100000.0 };
    println!("{}: {:.1}", shoes.name, shoes.final_price());
    println!("{}: {:.1}", shirt.name, shirt.final_price());
    println!("{}: {:.1}", exact.name, exact.final_price());
}

struct Product {
    name: String,
    price: f64,
}

impl Product {
    fn final_price(&self) -> f64 {
        if self.price > 100000.0 {
            self.price * 0.9
        } else {
            self.price
        }
    }
}`,
    expectedOutput: "Running Shoes: 225000.0\nShirt: 50000.0\nNo Discount Product: 100000.0\n",
    hintsJson: [
      "In `final_price`, return `self.price * 0.9` only inside `if self.price > 100000.0`, otherwise return `self.price`.",
      "Create all three products in `main` and print each name with its final price using `{:.1}`.",
    ],
    estimatedMinutes: 10,
  },];

export type { PracticeExerciseSpec } from "./types";
