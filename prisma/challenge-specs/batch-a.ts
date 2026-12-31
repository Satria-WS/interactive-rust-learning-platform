import type { ChallengeSpec } from "./types";
import { makeSpec } from "./make-spec";

export const BATCH_A: ChallengeSpec[] = [
  makeSpec(
    1,
    "rust-fundamentals-printing-hello-world-01",
    "Printing Hello World",
    0,
    "BEGINNER",
    `# Printing Hello World

## Meet \`println!\`

\`println!\` is a Rust macro for printing text to the screen. The \`!\` marks a macro, not a function. For this exercise, you only need to use the command.

## Task

Inside \`fn main()\`, print the following text using \`println!\`:

## Expected output

\`\`\`text
Hello, world!
\`\`\`

Add that command between the braces provided, then run the program.`,
    `fn main() {
    // Print: Hello, world!
}`,
    `fn main() {
    println!("Hello, world!");
}`,
    "",
    [
      "Write the command inside the curly braces of `fn main() { ... }`.",
      'The command looks like `println!("Hello, world!");`.',
    ],
    "Hello, world!\n",
  ),
  makeSpec(
    2,
    "rust-fundamentals-declaring-variables-02",
    "Variables",
    0,
    "BEGINNER",
    `# Variables

A variable is a name for storing a value. Create a variable named \`name\` that contains \`"Rust"\`, then print this sentence:

\`\`\`text
I am learning Rust!
\`\`\`

Use \`println!\` to print the variable's value.`,
    `fn main() {
    // Create a variable named name with the value "Rust"
    // Print: I am learning Rust!
}`,
    `fn main() {
    let name = "Rust";
    println!("I am learning {}!", name);
}`,
    "",
    [
      'Create the variable with `let name = "Rust";`.',
      "Inside the `println!` text, `{}` is the placeholder where the variable's value will appear.",
    ],
    "I am learning Rust!\n",
  ),
  makeSpec(
    3,
    "rust-fundamentals-mutable-variables-03",
    "Changing a Variable",
    0,
    "BEGINNER",
    `# Changing a Variable

By default, Rust variable values cannot change. Add the word \`mut\` so the value is allowed to change.

Create a variable \`score\` with the initial value \`1\`, change it to \`2\`, and then print:

\`\`\`text
Score: 2
\`\`\``,
    `fn main() {
    // Create a score variable whose value can change
    // Change its value to 2
    // Print the score
}`,
    `fn main() {
    let mut score = 1;
    score = 2;
    println!("Score: {}", score);
}`,
    "",
    [
      "Add `mut` after `let`: `let mut score = 1;`.",
      "Change the value by writing `score = 2;`.",
    ],
    "Score: 2\n",
  ),
  makeSpec(
    4,
    "rust-fundamentals-numbers-04",
    "Numbers",
    0,
    "BEGINNER",
    `# Numbers

For now, use the type \`u8\` for small non-negative whole numbers.

Create a variable named \`age\` with type \`u8\` and value \`20\`, then print:

\`\`\`text
Age: 20
\`\`\``,
    `fn main() {
    // Create an age variable with type u8
    // Print its value
}`,
    `fn main() {
    let age: u8 = 20;
    println!("Age: {}", age);
}`,
    "",
    [
      "Write the type after the variable name: `let age: u8 = 20;`.",
      "Use `{}` inside `println!` to print the variable's value.",
    ],
    "Age: 20\n",
  ),
  makeSpec(
    5,
    "rust-fundamentals-constants-05",
    "Constants",
    0,
    "BEGINNER",
    `# Constants

A constant is a fixed value that does not change while the program runs. Create a constant named \`DAYS_IN_WEEK\` with value \`7\`, then print:

\`\`\`text
Days in a week: 7
\`\`\``,
    `fn main() {
    // Create the constant DAYS_IN_WEEK
    // Print its value
}`,
    `fn main() {
    const DAYS_IN_WEEK: u8 = 7;
    println!("Days in a week: {}", DAYS_IN_WEEK);
}`,
    "",
    [
      "Constants use the keyword `const` and must have a type, for example `const COUNT: u8 = 7;`.",
      "The `u8` type was introduced in the previous exercise.",
    ],
    "Days in a week: 7\n",
  ),
  makeSpec(
    6,
    "rust-fundamentals-mathematical-operations-06",
    "Adding Numbers",
    0,
    "BEGINNER",
    `# Adding Numbers

The \`+\` operator is used to add numbers.

Create two variables with values \`8\` and \`4\`. Add them together and print:

\`\`\`text
12
\`\`\``,
    `fn main() {
    let first = 8;
    let second = 4;
    // Print the sum of first and second
}`,
    `fn main() {
    let first = 8;
    let second = 4;
    println!("{}", first + second);
}`,
    "",
    [
      "The addition sign is written `+`.",
      "Put `first + second` inside `println!`.",
    ],
    "12\n",
  ),
  makeSpec(
    7,
    "rust-fundamentals-converting-numerical-types-07",
    "Whole Numbers and Decimal Numbers",
    0,
    "BEGINNER",
    `# Whole Numbers and Decimal Numbers

The variable \`whole_number\` stores a whole number. Convert its value to a decimal number with \`as f64\`, add \`0.5\`, and then print the result:

\`\`\`text
5.5
\`\`\``,
    `fn main() {
    let whole_number = 5;
    // Convert it to f64, add 0.5, and print the result
}`,
    `fn main() {
    let whole_number = 5;
    let decimal_number = whole_number as f64;
    println!("{}", decimal_number + 0.5);
}`,
    "",
    [
      "Use `whole_number as f64` to convert the whole number to a decimal number.",
      "Store the converted value in a new variable, then add `0.5`.",
    ],
    "5.5\n",
  ),
  makeSpec(
    8,
    "rust-fundamentals-functions-08",
    "Calling a Function",
    0,
    "BEGINNER",
    `# Calling a Function

A function is a group of statements that can be called. Complete the program so the function \`say_hello\` prints \`Hello from a function!\`, then call it from \`main\`.`,
    `fn say_hello() {
    // Print: Hello from a function!
}

fn main() {
    // Call say_hello
}`,
    `fn say_hello() {
    println!("Hello from a function!");
}

fn main() {
    say_hello();
}`,
    "",
    [
      "Statements inside a function go between the opening \`{\` and closing \`}\`.",
      "Call the function by writing its name followed by parentheses: `say_hello();`.",
    ],
    "Hello from a function!\n",
  ),
  makeSpec(
    9,
    "rust-fundamentals-control-flow-09",
    "Making a Choice",
    0,
    "BEGINNER",
    `# Making a Choice

A program can choose what to do with \`if\` and \`else\`.

If \`age\` is \`18\` or greater, print \`Adult\`. If it is less than \`18\`, print \`Not an adult yet\`. For this example, \`age\` is \`16\`.`,
    `fn main() {
    let age = 16;

    // If age >= 18, print "Adult"
    // Otherwise, print "Not an adult yet"
}`,
    `fn main() {
    let age = 16;

    if age >= 18 {
        println!("Adult");
    } else {
        println!("Not an adult yet");
    }
}`,
    "",
    [
      "Write the condition after `if`, for example `if age >= 18 {`.",
      "Write the other choice inside an `else { ... }` block.",
    ],
    "Not an adult yet\n",
  ),
  makeSpec(
    10,
    "rust-fundamentals-loops-10",
    "Repeating Instructions",
    0,
    "BEGINNER",
    `# Repeating Instructions

A loop repeats instructions. Use \`for\` to print the numbers \`1\`, \`2\`, and \`3\`, each on its own line. The range \`1..=3\` starts at 1 and includes 3.`,
    `fn main() {
    // Repeat the instructions for numbers 1 through 3
    // Print each number
}`,
    `fn main() {
    for number in 1..=3 {
        println!("{}", number);
    }
}`,
    "",
    [
      "The basic form is: `for number in 1..=3 {`.",
      'Put `println!("{}", number);` inside the loop.',
    ],
    "1\n2\n3\n",
  ),
  makeSpec(
    11,
    "rust-fundamentals-arrays-11",
    "Arrays",
    0,
    "BEGINNER",
    `# Arrays

An array stores several values of the same type. In this example, the first number is at position \`0\` and the second number is at position \`1\`.

Create an array containing \`10\`, \`20\`, and \`30\`, then print the second number.`,
    `fn main() {
    // Create an array containing 10, 20, and 30
    // Print the second number
}`,
    `fn main() {
    let numbers = [10, 20, 30];
    println!("{}", numbers[1]);
}`,
    "",
    [
      "Write an array with square brackets: `[10, 20, 30]`.",
      "The second item has index `1`, so use `numbers[1]`.",
    ],
    "20\n",
  ),
  makeSpec(
    12,
    "rust-fundamentals-tuples-12",
    "Tuples",
    0,
    "BEGINNER",
    `# Tuples

A tuple groups several values. Create a tuple containing the name \`Budi\` and age \`12\`. Print:

\`\`\`text
Budi is 12 years old.
\`\`\`

The first value is accessed with \`.0\`, and the second with \`.1\`.`,
    `fn main() {
    // Create a tuple containing "Budi" and 12
    // Print the name and age
}`,
    `fn main() {
    let student = ("Budi", 12);
    println!("{} is {} years old.", student.0, student.1);
}`,
    "",
    [
      'Create the tuple like this: `("Budi", 12)`.',
      "Use `student.0` for the name and `student.1` for the age.",
    ],
    "Budi is 12 years old.\n",
  ),
];
