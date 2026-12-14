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
    title: "Declaring a Variable with let",
    promptMarkdown: `[Exercise 6] Declaring a Variable with let

Task: Store \`12\` in a variable named \`nilai\`, then print \`Value: 12\`.

Hint: Declare the variable with \`let nilai = 12;\`, then print it with a \`{}\` placeholder.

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
    let nilai = 12;
    println!("Value: {}", nilai);
}`,
    expectedOutput: "Value: 12\n",
    hintsJson: [
      "Write `let nilai = 12;` inside `fn main`.",
      'Print it with `println!("Value: {}", nilai);`.',
    ],
    estimatedMinutes: 4,
  },
  {
    slug: "rust-practice-variabel-mut-07",
    title: "Updating a Mutable Variable",
    promptMarkdown: `[Exercise 7] Updating a Mutable Variable

Task: Create a mutable variable \`poin\` with an initial value of \`0\`, add \`10\`, then print \`Points: 10\`.

Hint: Write \`let mut poin = 0;\`, then update it with \`poin = poin + 10;\`.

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
    let mut poin = 0;
    poin = poin + 10;
    println!("Points: {}", poin);
}`,
    expectedOutput: "Points: 10\n",
    hintsJson: [
      "Use `mut` so the variable can be changed: `let mut poin = 0;`.",
      'After updating it, print it with `println!("Points: {}", poin);`.',
    ],
    estimatedMinutes: 5,
  },
  {
    slug: "rust-practice-operasi-aritmatika-08",
    title: "Multiplying Numbers",
    promptMarkdown: `[Exercise 8] Multiplying Numbers

Task: Print \`Result: 42\` by calculating \`7 * 6\` directly inside \`println!\`.

Hint: The multiplication operator is \`*\`. For example: \`println!("{}", 2 + 3);\`

Starter Code:

\`\`\`rust
fn main() {
    println!("{}", 2 + 3);
}
\`\`\``,
    starterCode: `fn main() {
    println!("{}", 2 + 3);
}`,
    solutionCode: `fn main() {
    println!("Result: {}", 7 * 6);
}`,
    expectedOutput: "Result: 42\n",
    hintsJson: [
      "Add the text `Result: ` and replace `2 + 3` with `7 * 6` inside `println!`.",
      'The final expression is `println!("Result: {}", 7 * 6);`.',
    ],
    estimatedMinutes: 4,
  },
  {
    slug: "rust-practice-percabangan-if-09",
    title: "Using an if/else Condition",
    promptMarkdown: `[Exercise 9] Using an if/else Condition

Task: Print \`Passed\` if the score \`80\` is greater than or equal to \`75\`; otherwise, print \`Failed\`.

Hint: Use \`if nilai >= 75 { ... } else { ... }\`.

Starter Code:

\`\`\`rust
fn main() {
    let nilai = 80;
    // Write the condition here
}
\`\`\``,
    starterCode: `fn main() {
    let nilai = 80;
    // Write the condition here
}`,
    solutionCode: `fn main() {
    let nilai = 80;
    if nilai >= 75 {
        println!("Passed");
    } else {
        println!("Failed");
    }
}`,
    expectedOutput: "Passed\n",
    hintsJson: [
      "Use `if nilai >= 75 { ... } else { ... }` below `let nilai = 80;`.",
      'Put `println!("Passed");` in the `if` block and `println!("Failed");` in the `else` block.',
    ],
    estimatedMinutes: 6,
  },
  {
    slug: "rust-practice-perulangan-for-10",
    title: "Counting with a for Loop",
    promptMarkdown: `[Exercise 10] Counting with a for Loop

Task: Use a \`for\` loop to print \`1\`, \`2\`, and \`3\`, each on a separate line.

Hint: \`for i in 1..=3\` includes the number \`3\`.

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
    for i in 1..=3 {
        println!("{}", i);
    }
}`,
    expectedOutput: "1\n2\n3\n",
    hintsJson: [
      "Write `for i in 1..=3 { ... }` inside `fn main`.",
      'Inside the loop, print the current value with `println!("{}", i);`.',
    ],
    estimatedMinutes: 6,
  },
  {
    slug: "rust-practice-type-changing-shadowing-11",
    title: "Changing a Variable's Type with Shadowing",
    promptMarkdown: `[Exercise 11] Changing a Variable's Type with Shadowing

Task: Start with \`teks: &str = "Rust"\`, shadow \`teks\` with its byte length using \`.len()\`, then print the result.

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
    let teks: &str = "Rust";
    let teks = teks.len();
    println!("{}", teks);
}`,
    expectedOutput: "4\n",
    hintsJson: [
      'Write `let teks: &str = "Rust";`, then shadow it with `let teks = teks.len();`.',
      "`.len()` returns the length in bytes as a `usize`.",
    ],
    estimatedMinutes: 6,
  },
  {
    slug: "rust-practice-constants-12",
    title: "Declaring a Constant",
    promptMarkdown: `[Exercise 12] Declaring a Constant

Task: Define the constant \`MAX_POIN: u32 = 1000\`, then print its value.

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
    const MAX_POIN: u32 = 1000;
    println!("{}", MAX_POIN);
}`,
    expectedOutput: "1000\n",
    hintsJson: [
      "Write `const MAX_POIN: u32 = 1000;` inside `main`.",
      'Print the constant with `println!("{}", MAX_POIN);`.',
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
    let populasi: u64 = 275_000_000;
    println!("{}", populasi);
}`,
    expectedOutput: "275000000\n",
    hintsJson: [
      "Underscores in numeric literals are visual separators; they are not part of the value.",
      'Write `let populasi: u64 = 275_000_000;`, then print it with `println!("{}", populasi);`.',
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
];

export type { PracticeExerciseSpec } from "./types";