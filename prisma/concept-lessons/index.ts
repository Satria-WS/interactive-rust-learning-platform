import type {
  ConceptArticle,
  ConceptModule,
  ConceptQuiz,
} from "./types";

function article(
  slug: string,
  title: string,
  contentMarkdown: string,
): ConceptArticle {
  return {
    slug,
    title,
    contentMarkdown,
    hintsJson: [],
    xpReward: 10,
    estimatedMinutes: 5,
  };
}

function quiz(
  slug: string,
  title: string,
  contentMarkdown: string,
  questions: ConceptQuiz["questions"],
): ConceptQuiz {
  return {
    slug,
    title,
    contentMarkdown,
    hintsJson: [],
    xpReward: 20,
    estimatedMinutes: 6,
    quizPassingScore: 70,
    questions,
  };
}

export const CONCEPT_MODULES: ConceptModule[] = [
  {
    title: "Ownership & Borrowing",
    description:
      "Understand who owns a value, when it moves, and how references let code use it safely.",
    articles: [
      article(
        "rust-concept-ownership-rules",
        "Ownership: Rules, Moves, and Drops",
        `# Ownership: Rules, Moves, and Drops

Ownership is Rust's answer to a simple question: who is responsible for cleaning up a value? Every value has exactly one owner. When that owner goes out of scope, Rust drops the value. You do not manage a garbage collector or call \`free\` manually.

## The three rules

1. Each value has one owner.
2. There can only be one owner at a time.
3. When the owner goes out of scope, the value is dropped.

These rules explain the compiler errors you will see most often. Restricting a value to one owner makes cleanup predictable and prevents use-after-free bugs.

## Moves

Assigning a heap-owning value such as a \`String\` to another variable moves ownership:

\`\`\`rust
let first = String::from("Rust");
let second = first;
// println!("{}", first); // error: first was moved
println!("{}", second);
\`\`\`

Moving does not copy the heap buffer. It transfers responsibility for that buffer to the new owner, and the old variable can no longer be used.

Not every assignment is a move. Types that implement \`Copy\`, such as integers and booleans, are copied instead. A \`String\` is not \`Copy\` because it owns heap memory. Calling \`.clone()\` creates an independent heap copy when you genuinely need two values.

## Ownership in functions

Passing a \`String\` into a function also moves it. If the function should keep using the value afterward, either return ownership back to the caller or accept a reference instead:

\`\`\`rust
fn shout(text: String) -> String {
    text.to_uppercase()
}

fn shout_borrowed(text: &str) -> String {
    text.to_uppercase()
}
\`\`\`

Borrowing is usually the better default because it avoids unnecessary moves and allocations.

## Common mistakes

- Using a variable after assigning its owning value to another variable.
- Calling \`.clone()\` everywhere instead of borrowing.
- Thinking that a function taking \`String\` can still use the caller's binding afterward.

## Check yourself

Why can a \`String\` be moved but an \`i32\` is copied? What would you change if a function only needs to read a string?`,
      ),
      article(
        "rust-concept-borrowing",
        "Borrowing: Shared and Mutable References",
        `# Borrowing: Shared and Mutable References

Borrowing lets code use a value without taking ownership of it. A reference is a temporary claim on another value. The value stays owned by its original variable, and the reference must not outlive it.

## Shared references

A shared reference, written \`&T\`, allows read-only access. You may hold many shared references at the same time because none of them can mutate the value:

\`\`\`rust
let message = String::from("hello");
let first = &message;
let second = &message;
println!("{} {}", first, second);
\`\`\`

## Mutable references

A mutable reference, written \`&mut T\`, allows code to modify a value without taking ownership:

\`\`\`rust
fn add_exclamation(text: &mut String) {
    text.push('!');
}

let mut message = String::from("hello");
add_exclamation(&mut message);
\`\`\`

While a mutable reference is in use, Rust will not allow another mutable reference or a shared reference to that same value. This exclusivity prevents data races and invalid references. The compiler uses non-lexical lifetimes, so a borrow normally ends at the value's last use rather than at the end of the block.

\`\`\`rust
let mut message = String::from("hello");
let read = &message;
println!("{}", read);
message.push('!'); // allowed: read is no longer used
\`\`\`

## Borrowing across functions

Functions should accept the least powerful type they need. If a function only reads text, prefer \`&str\` over \`&String\`; \`&String\` coerces to \`&str\`, and string slices work for both owned strings and string literals. Slices describe a contiguous part of a collection and are themselves borrowed.

## Common mistakes

- Trying to mutate a value through a shared reference.
- Holding a mutable reference and using an older shared reference at the same time.
- Returning a reference to a local variable that will be dropped.

## Check yourself

When is \`&mut T\` useful? Why does Rust reject two mutable references to the same value at once?`,
      ),
    ],
    quiz: quiz(
      "rust-concept-quiz-ownership",
      "Ownership & Borrowing Checkpoint",
      `Check your understanding of ownership, moves, and references. Each question is graded on the server, and explanations are shown after you submit.`,
      [
        {
          prompt:
            "What happens when an owned `String` is assigned to a new variable without calling `clone()`?",
          type: "SINGLE",
          options: [
            "The heap buffer is copied and both variables remain usable",
            "Ownership of the value moves to the new variable",
            "The original variable becomes an immutable reference",
            "The two variables share the same heap buffer",
          ],
          correct: [1],
          explanation:
            "Assigning an owning value moves it. The original binding can no longer be used unless you clone the value or borrow it.",
        },
        {
          prompt: "When does Rust drop a value?",
          type: "SINGLE",
          options: [
            "When its owner goes out of scope",
            "Only when `drop` is called explicitly",
            "At the end of every loop iteration",
            "Whenever the value is borrowed",
          ],
          correct: [0],
          explanation:
            "Rust inserts cleanup for a value when its owner leaves scope. Calling `drop` explicitly is only for ending ownership earlier.",
        },
        {
          prompt: "Which statements about references are correct?",
          type: "MULTIPLE",
          options: [
            "Any number of immutable references can coexist",
            "Only one mutable reference can be active at a time",
            "Mutable and immutable references may coexist freely",
            "An active mutable reference prevents other references to the same value",
          ],
          correct: [0, 1, 3],
          explanation:
            "Shared references may coexist. A mutable reference is exclusive while it is in use, so it cannot overlap with any other reference to the same value.",
        },
        {
          prompt: "What does the type `&mut T` mean?",
          type: "SINGLE",
          options: [
            "A shared immutable reference to a `T`",
            "An owned value of type `T`",
            "A mutable borrow of a `T`",
            "A raw pointer to a `T`",
          ],
          correct: [2],
          explanation:
            "`&mut T` is a mutable reference: the holder can modify the value but does not own it.",
        },
        {
          prompt: "Which function signature takes ownership of a `String`?",
          type: "SINGLE",
          options: [
            "`fn f(value: &String)`",
            "`fn f(value: &str)`",
            "`fn f(value: String)`",
            "`fn f(value: &mut String)`",
          ],
          correct: [2],
          explanation:
            "A parameter of type `String` receives ownership. The reference forms borrow the value instead.",
        },
      ],
    ),
  },
  {
    title: "Structs, Enums & Error Handling",
    description:
      "Model domain data, match on alternatives, and represent missing values or failures explicitly.",
    articles: [
      article(
        "rust-concept-structs",
        "Modeling Data with Structs",
        `# Modeling Data with Structs

A struct groups related values into a named type. Named fields make the data self-documenting, while methods attach behavior that belongs to the type.

\`\`\`rust
struct User {
    name: String,
    age: u8,
}

impl User {
    fn new(name: &str, age: u8) -> Self {
        Self {
            name: name.to_string(),
            age,
        }
    }

    fn birthday(&mut self) {
        self.age += 1;
    }
}
\`\`\`

\`new\` is an associated function: it is called as \`User::new(...)\` and has no \`self\` receiver. \`birthday\` is a method because it takes \`&mut self\`.

## Mutability belongs to the binding

Rust does not mark individual struct fields as mutable. A field can be changed only through a mutable variable or a mutable reference:

\`\`\`rust
let mut user = User::new("Ada", 30);
user.birthday();

let readonly = User::new("Grace", 40);
// readonly.birthday(); // error: readonly is not mutable
\`\`\`

This makes mutation visible in the function signature. If a function accepts \`&User\`, callers know their value will not change.

## Tuple structs and associated data

A tuple struct names the type but gives its fields positions instead of names:

\`\`\`rust
struct Point(i32, i32);

let origin = Point(0, 0);
let x = origin.0;
\`\`\`

Use tuple structs when the position is obvious or when you want a lightweight newtype. Named structs are easier to read when the fields differ in meaning.

## Useful derives

\`#[derive(Debug)]\` lets you print a struct with \`{:?}\`. \`#[derive(Clone)]\` makes an explicit \`.clone()\` available when every field is cloneable. Derives add common behavior without hiding important ownership decisions.

## Common mistakes

- Forgetting \`mut\` on the binding or receiver.
- Using \`self\` when the method only needs to read or borrow the value.
- Building a public constructor before deciding which fields are invariants that must remain valid.

## Check yourself

What is the difference between \`User::new\` and \`user.birthday()\`? When would you choose a tuple struct over a named struct?`,
      ),
      article(
        "rust-concept-enums-results",
        "Enums, Matching, and Option/Result",
        `# Enums, Matching, and Option/Result

An enum defines a value that can be one of several variants. Unlike a plain string or integer flag, each variant can carry its own data, so invalid combinations are harder to represent.

\`\`\`rust
enum Shape {
    Circle(f64),
    Rectangle { width: f64, height: f64 },
}

fn area(shape: &Shape) -> f64 {
    match shape {
        Shape::Circle(radius) => 3.14159 * radius * radius,
        Shape::Rectangle { width, height } => width * height,
    }
}
\`\`\`

\`match\` is exhaustive: every variant must be covered. That makes adding a new variant a compile-time prompt to update the places that inspect it.

## Option and Result

Rust has no null. \`Option<T>\` represents a value that may be absent: \`Some(T)\` or \`None\`. \`Result<T, E>\` represents success with a value or failure with an error. Both are enums, so both can be handled with \`match\`.

\`\`\`rust
fn first_char(text: &str) -> Option<char> {
    text.chars().next()
}

fn parse_age(text: &str) -> Result<u8, String> {
    text.parse::<u8>().map_err(|error| error.to_string())
}
\`\`\`

Use \`Option\` when absence is normal and expected, such as a lookup that may find nothing. Use \`Result\` when an operation can fail and the caller may need to report or recover from the failure.

The \`?\` operator is shorthand for returning early on \`None\` or \`Err\`. It requires the function's return type to match the option/result being propagated. On an error, it can also convert the error type when a \`From\` implementation exists.

## Avoiding panic

\`.unwrap()\` is convenient in tests and prototypes, but in production it turns an expected failure into a panic. Prefer \`match\`, \`unwrap_or\`, \`if let\`, or propagation with \`?\` when absence or failure is part of the input.

## Common mistakes

- Using \`unwrap()\` without deciding whether failure is acceptable.
- Reaching for \`Option\` when a missing value is actually an error.
- Adding a wildcard arm so early that new variants are silently ignored.

## Check yourself

When should a function return \`Option<T>\` instead of \`Result<T, E>\`? What does exhaustiveness give you when a new enum variant is added?`,
      ),
    ],
    quiz: quiz(
      "rust-concept-quiz-structs-errors",
      "Structs & Error Handling Checkpoint",
      `Check how structs, enums, Option, and Result work together to make Rust programs explicit about data and failure.`,
      [
        {
          prompt:
            "Which binding allows you to call a method that takes `&mut self`?",
          type: "SINGLE",
          options: [
            "`let user = User::new(\"Ada\", 30);`",
            "`let mut user = User::new(\"Ada\", 30);`",
            "`let shared = &User::new(\"Ada\", 30);`",
            "A struct field must be declared `mut` instead",
          ],
          correct: [1],
          explanation:
            "Mutability belongs to the binding or reference. A method taking `&mut self` needs a mutable value to borrow.",
        },
        {
          prompt: "What does Rust require from a `match` on an enum?",
          type: "SINGLE",
          options: [
            "Every arm must return the same type",
            "All possible patterns must be covered",
            "Only the first matching arm is checked at runtime",
            "A wildcard arm is always required",
          ],
          correct: [1],
          explanation:
            "A `match` must be exhaustive. The compiler rejects a match that does not cover every possible variant or value.",
        },
        {
          prompt: "Which statements about `Option` and `Result` are correct?",
          type: "MULTIPLE",
          options: [
            "`Option<T>` can represent an absent value",
            "`Result<T, E>` carries an error value on failure",
            "`Option<T>` always contains a value",
            "`Result<T, E>` can be unwrapped without considering the error",
          ],
          correct: [0, 1],
          explanation:
            "`Option` is `Some(T)` or `None`. `Result` is `Ok(T)` or `Err(E)`, so handling or propagating the error is part of using it safely.",
        },
        {
          prompt:
            "What does the `?` operator do inside a function returning `Result`?",
          type: "SINGLE",
          options: [
            "It converts the function into a panic on error",
            "It unwraps the success value or returns the error early",
            "It ignores errors and continues running",
            "It retries the operation automatically",
          ],
          correct: [1],
          explanation:
            "Rust's `?` extracts the success value. On failure it returns the error from the current function, possibly converting it with `From`.",
        },
        {
          prompt:
            "Which approach handles a missing value without panicking?",
          type: "SINGLE",
          options: [
            "Calling `unwrap()` on the `Option`",
            "Adding a wildcard that ignores every variant",
            "Matching `Some(value)` and `None` explicitly",
            "Using a raw pointer instead of an `Option`",
          ],
          correct: [2],
          explanation:
            "An explicit match lets you choose behavior for both presence and absence. `unwrap()` would panic on `None`.",
        },
      ],
    ),
  },
  {
    title: "Traits, Generics & Lifetimes",
    description:
      "Write reusable abstractions and understand the reference relationships the borrow checker verifies.",
    articles: [
      article(
        "rust-concept-traits-generics",
        "Traits and Generics",
        `# Traits and Generics

A trait describes behavior a type can implement. A generic function can then accept any type that provides that behavior, giving you code reuse without sacrificing static type checking.

\`\`\`rust
trait Summary {
    fn summarize(&self) -> String;

    fn preview(&self) -> String {
        let text = self.summarize();
        text.chars().take(40).collect()
    }
}

struct Article {
    title: String,
}

impl Summary for Article {
    fn summarize(&self) -> String {
        format!("Article: {}", self.title)
    }
}

fn print_summary<T: Summary>(item: &T) {
    println!("{}", item.summarize());
}
\`\`\`

\`T: Summary\` is a trait bound. \`print_summary\` can call \`summarize\` because the compiler knows every accepted \`T\` implements \`Summary\`. Default methods such as \`preview\` let implementations share behavior unless they need to override it.

## Bounds and where clauses

Use a \`where\` clause when several bounds would make the signature hard to read:

\`\`\`rust
fn describe<T>(item: &T) -> String
where
    T: Summary + std::fmt::Debug,
{
    format!("{:?} -> {}", item, item.summarize())
}
\`\`\`

Keep bounds as narrow as possible. A function that only calls \`summarize\` should not require \`Clone\` or \`Debug\` just because those traits are common.

## Static and dynamic dispatch

Generic functions are usually monomorphized: the compiler generates a specialized version for each concrete type. This tends to inline well and keeps runtime overhead low. Trait objects, written \`dyn Summary\`, erase the concrete type and choose the implementation through a vtable at runtime. Use a trait object when a collection must hold values of different types or when the concrete type is only known at runtime.

## Common mistakes

- Requiring more trait bounds than the function actually uses.
- Reaching for a trait object before checking whether generics meet the need.
- Forgetting that a default trait method still counts as part of the trait's contract.

## Check yourself

What does \`T: Summary\` mean? When might \`Box<dyn Summary>\` be a better fit than a generic parameter?`,
      ),
      article(
        "rust-concept-lifetimes",
        "Lifetimes Without the Mystery",
        `# Lifetimes Without the Mystery

A lifetime tells the compiler how long a reference is valid. Lifetime annotations do not extend or shorten a value's lifetime. They describe relationships between references so the borrow checker can verify those relationships.

Most lifetimes are inferred. Every reference has a lifetime, but you usually do not write it. You need annotations when the compiler needs help understanding how an output reference is connected to its inputs.

\`\`\`rust
fn longest<'a>(left: &'a str, right: &'a str) -> &'a str {
    if left.len() >= right.len() {
        left
    } else {
        right
    }
}
\`\`\`

The \`'a\` here says that \`left\`, \`right\`, and the returned reference are all connected. The returned reference remains usable only while both inputs are valid. The function itself does not control that duration.

## Structs that borrow

A struct can hold references, but then it needs a lifetime parameter:

\`\`\`rust
struct Excerpt<'a> {
    text: &'a str,
}

fn first_word(text: &str) -> &str {
    text.split_whitespace().next().unwrap_or("")
}
\`\`\`

In \`first_word\`, lifetime elision works because there is one input reference. With multiple input references, the compiler needs an annotation unless a structural rule such as \`&self\` determines the output lifetime.

\`'static\` means data that can remain valid for the entire program. String literals are \`'static\`. It is not a shortcut for making borrowed local data live longer; if a value is owned by a local variable, it still gets dropped when that variable goes out of scope.

## Common mistakes

- Returning a reference to a local value that is dropped at the end of the function.
- Adding \`'static\` in hopes of silencing a borrow-checker error.
- Creating a self-referential struct that stores both a value and a reference into itself.

## Check yourself

Why does \`longest\` need a lifetime annotation but \`first_word\` does not? What does \`'static\` actually guarantee?`,
      ),
    ],
    quiz: quiz(
      "rust-concept-quiz-traits-lifetimes",
      "Traits & Lifetimes Checkpoint",
      `Check your understanding of trait bounds, dispatch, and lifetime relationships.`,
      [
        {
          prompt: "What does the bound `T: Summary` mean?",
          type: "SINGLE",
          options: [
            "Every `T` is automatically a `Summary`",
            "Only types defined in the current module are accepted",
            "A `T` must implement the `Summary` trait",
            "`T` must be a trait object",
          ],
          correct: [2],
          explanation:
            "A trait bound requires the concrete type to implement the named trait. The function can then use that trait's methods.",
        },
        {
          prompt: "What does a lifetime annotation tell the compiler?",
          type: "SINGLE",
          options: [
            "How to extend a value's lifetime at runtime",
            "That a reference should be ignored by the borrow checker",
            "How the lifetimes of references are related",
            "That a reference points to heap memory",
          ],
          correct: [2],
          explanation:
            "Lifetime annotations describe relationships between references. They do not change when a value is dropped or extend a borrow.",
        },
        {
          prompt: "Which statement about `'static` is correct?",
          type: "SINGLE",
          options: [
            "It can make any local variable live forever",
            "It describes a reference that can be valid for the entire program",
            "It is required for every struct that owns a `String`",
            "It means the value is stored on the stack",
          ],
          correct: [1],
          explanation:
            "`'static` is a lifetime bound for data that can live for the whole program, such as string literals. It is not a runtime lifetime extension.",
        },
        {
          prompt: "Which function signatures are valid generic bounds?",
          type: "MULTIPLE",
          options: [
            "`fn show<T: Display>(value: T)`",
            "`fn show<T>(value: T) where T: Display`",
            "`fn show<T: Display + Clone>(value: T)`",
            "`fn show<T = Display>(value: T)`",
          ],
          correct: [0, 1, 2],
          explanation:
            "Trait bounds can be written inline or in a `where` clause, and multiple bounds use `+`. `T = Display` is not generic bound syntax.",
        },
        {
          prompt:
            "Why can a function not return a reference to a `String` created inside the function?",
          type: "SINGLE",
          options: [
            "Because references cannot point to `String` values",
            "Because the local `String` is dropped when the function returns",
            "Because Rust only returns references to string literals",
            "Because the function would need a mutable reference",
          ],
          correct: [1],
          explanation:
            "Returning that reference would leave the caller with a dangling reference after the local owner is dropped.",
        },
      ],
    ),
  },
  {
    title: "Closures, Iterators & Smart Pointers",
    description:
      "Use closures and lazy iterator pipelines, then choose the right pointer for ownership needs.",
    articles: [
      article(
        "rust-concept-closures-iterators",
        "Closures and Iterators",
        `# Closures and Iterators

A closure is an anonymous function that can capture values from the surrounding scope. Iterators are values that produce a sequence of items. Together they make data pipelines concise while staying type-checked.

\`\`\`rust
let threshold = 3;
let numbers = vec![1, 4, 2, 5, 3];

let selected: Vec<i32> = numbers
    .into_iter()
    .filter(|value| *value > threshold)
    .map(|value| value * 10)
    .collect();

println!("{:?}", selected);
\`\`\`

## How closures capture

A closure captures variables by shared reference, mutable reference, or ownership depending on what its body needs. The closure traits mirror those choices: \`Fn\` can be called repeatedly with shared access, \`FnMut\` may mutate captured state, and \`FnOnce\` may consume captured values.

Use \`move\` when a closure must own its captures, such as when it is sent to another thread:

\`\`\`rust
let label = String::from("scores");
let print_label = move || println!("{}", label);
print_label();
\`\`\`

## Iterators are lazy

Adapters such as \`.map()\`, \`.filter()\`, and \`.take()\` build a new iterator; they do not process the whole collection immediately. A consumer such as \`.collect()\`, \`.sum()\`, \`.find()\`, or a \`for\` loop drives the pipeline and performs the work.

This laziness is useful with infinite or expensive streams. It also means that constructing an iterator without consuming it does nothing visible. Adapters can often be chained without intermediate allocations, while \`.collect()\` decides the final container type.

## Common mistakes

- Calling \`.collect()\` between every adapter and allocating unnecessary intermediates.
- Mutating a collection while an iterator still borrows it.
- Using a \`move\` closure and then trying to use the captured value elsewhere.

## Check yourself

When does a \`.map()\` closure actually run? What is the practical difference between \`Fn\`, \`FnMut\`, and \`FnOnce\`?`,
      ),
      article(
        "rust-concept-smart-pointers",
        "Smart Pointers: Box, Rc, and RefCell",
        `# Smart Pointers: Box, Rc, and RefCell

Smart pointers are types that own or manage access to another value and implement \`Deref\` or \`Drop\` behavior. They let you choose ownership semantics that plain references cannot express.

## Box

\`Box<T>\` stores a value on the heap with a single owner. It is useful for recursive types and for avoiding very large values on the stack. \`Box<T>\` still follows normal ownership rules: moving the box moves ownership of the value.

\`\`\`rust
enum List {
    Cons(i32, Box<List>),
    Nil,
}
\`\`\`

## Rc and RefCell

\`Rc<T>\` provides shared ownership on a single thread. Cloning an \`Rc\` increases the reference count; the value is dropped when the last \`Rc\` goes away. \`Rc\` does not allow mutation through shared access.

\`RefCell<T>\` moves borrow checking to runtime. It allows mutation through a shared reference by tracking active borrows internally. If two conflicting borrows overlap, \`RefCell\` panics. It is useful when the compiler's static analysis is too conservative, but it is not a way to ignore ownership rules.

\`\`\`rust
use std::cell::RefCell;
use std::rc::Rc;

let shared = Rc::new(RefCell::new(vec![1, 2, 3]));
let clone = Rc::clone(&shared);
clone.borrow_mut().push(4);
println!("{:?}", shared.borrow());
\`\`\`

For multithreaded sharing, use \`Arc<T>\` instead of \`Rc<T>\`. To mutate shared state safely across threads, pair it with synchronization such as \`Mutex<T>\`.

## Common mistakes

- Borrowing a \`RefCell\` mutably while a shared borrow is still alive, causing a runtime panic.
- Creating an \`Rc\` cycle that prevents values from being dropped; use \`Weak\` when needed.
- Trying to send \`Rc\` across threads. It is not thread-safe.

## Check yourself

When do you need \`Box<T>\`? Why does \`RefCell\` not make a value thread-safe?`,
      ),
    ],
    quiz: quiz(
      "rust-concept-quiz-iterators-pointers",
      "Iterators & Smart Pointers Checkpoint",
      `Check your understanding of closure capture, lazy iterators, and the ownership choices behind smart pointers.`,
      [
        {
          prompt: "What does a `move` closure capture?",
          type: "SINGLE",
          options: [
            "Only values that implement `Copy`",
            "Ownership of the values it captures",
            "A mutable reference to every outer value",
            "Nothing, because closures cannot capture the environment",
          ],
          correct: [1],
          explanation:
            "A `move` closure takes ownership of the captured values, which is why it is commonly used with threads.",
        },
        {
          prompt: "When does an iterator adapter such as `.map()` execute?",
          type: "SINGLE",
          options: [
            "Immediately when the adapter is created",
            "At compile time",
            "When the iterator is consumed",
            "Only after calling `.collect()` twice",
          ],
          correct: [2],
          explanation:
            "Iterator adapters are lazy. They execute as the consumer drives the iterator, for example with `collect`, `sum`, or `for`.",
        },
        {
          prompt:
            "Which smart pointer allows multiple owners of a value on a single thread?",
          type: "SINGLE",
          options: ["`Box<T>`", "`Rc<T>`", "`Mutex<T>`", "`RefCell<T>`"],
          correct: [1],
          explanation:
            "`Rc<T>` shares ownership on one thread through reference counting. Use `Arc<T>` when sharing across threads.",
        },
        {
          prompt: "What does `RefCell<T>` check at runtime?",
          type: "SINGLE",
          options: [
            "Whether a value has been moved",
            "Borrowing rules for shared and mutable borrows",
            "Whether a type implements `Send`",
            "Whether a heap allocation succeeded",
          ],
          correct: [1],
          explanation:
            "`RefCell<T>` tracks borrows dynamically and panics if conflicting borrows overlap. It does not change ownership rules.",
        },
        {
          prompt: "Which statements about these smart pointers are correct?",
          type: "MULTIPLE",
          options: [
            "`Box<T>` gives a single owner for heap data",
            "`Rc<T>` allows multiple owners on one thread",
            "`RefCell<T>` checks borrow rules at runtime",
            "`Rc<T>` is safe to share across threads without `Arc<T>`",
          ],
          correct: [0, 1, 2],
          explanation:
            "`Box` is single-owner heap storage, `Rc` is counted shared ownership on one thread, and `RefCell` performs runtime borrow tracking. `Rc` is not thread-safe.",
        },
      ],
    ),
  },
  {
    title: "Concurrency & Advanced Rust",
    description:
      "Share work across threads safely and use patterns, defaults, conversions, and macros responsibly.",
    articles: [
      article(
        "rust-concept-concurrency",
        "Threads, Channels, and Shared State",
        `# Threads, Channels, and Shared State

Rust's concurrency tools build on ownership. Moving data into a thread, sending it through a channel, or sharing it behind a lock are all explicit transfers, so race-prone access tends to be rejected at compile time.

## Starting threads

\`std::thread::spawn\` takes a closure and runs it on a new thread. Use \`move\` when the closure needs owned data from the current scope. The returned \`JoinHandle\` can wait for the thread and propagate a panic.

\`\`\`rust
use std::thread;

let handle = thread::spawn(|| {
    println!("running on another thread");
});

handle.join().expect("thread failed");
\`\`\`

## Channels

\`std::sync::mpsc::channel\` sends messages from producers to a consumer. The sender can be cloned to create multiple producers. Sending a value transfers ownership to the receiver, which avoids sharing mutable memory by accident.

\`\`\`rust
use std::sync::mpsc;
use std::thread;

let (sender, receiver) = mpsc::channel();

let handle = thread::spawn(move || {
    sender.send(42).expect("receiver dropped");
});

println!("{:?}", receiver.recv());
handle.join().expect("thread failed");
\`\`\`

\`recv\` blocks until a message arrives or all senders are dropped, at which point it returns an error. Use \`try_recv\` when a thread should continue working instead of waiting.

## Shared state with Arc and Mutex

For shared mutable state, wrap the value in \`Mutex<T>\` and share ownership with \`Arc<T>\`. \`Arc\` provides atomic reference counting across threads; \`Mutex\` permits only one thread to access the value at a time.

\`\`\`rust
use std::sync::{Arc, Mutex};
use std::thread;

let counter = Arc::new(Mutex::new(0));
let mut handles = Vec::new();

for _ in 0..4 {
    let counter = Arc::clone(&counter);
    handles.push(thread::spawn(move || {
        let mut value = counter.lock().expect("lock poisoned");
        *value += 1;
    }));
}

for handle in handles {
    handle.join().expect("thread failed");
}
\`\`\`

The \`MutexGuard\` unlocks the mutex when it is dropped. Keep the guard for only as long as needed; holding it while doing unrelated work blocks other threads.

## Marker traits

\`Send\` means a type can be transferred to another thread. \`Sync\` means shared references to the type can be shared across threads. Types such as \`Rc<T>\` are neither, which is why the compiler rejects them in thread-crossing code.

## Common mistakes

- Sharing \`Rc\` across threads instead of \`Arc\`.
- Holding a mutex guard longer than necessary.
- Ignoring the result of \`join\` and never checking whether a worker panicked.

## Check yourself

When do you choose a channel instead of a \`Mutex\`? What does a \`MutexGuard\` do when it is dropped?`,
      ),
      article(
        "rust-concept-advanced-rust",
        "Advanced Rust: Patterns, Macros, and Defaults",
        `# Advanced Rust: Patterns, Macros, and Defaults

Advanced Rust is less about obscure syntax and more about composing the language's existing guarantees. Pattern matching, standard traits, conversions, and macros can remove repetition while keeping intent visible.

## Pattern matching

Rust patterns can destructure structs and enums, bind parts of a value, and add guards. A guard is an \`if\` condition attached to a match arm:

\`\`\`rust
enum Event {
    Resize { width: u32, height: u32 },
    Quit,
}

fn describe(event: Event) -> &'static str {
    match event {
        Event::Resize { width, height } if width == 0 || height == 0 => {
            "invalid size"
        }
        Event::Resize { width, height } => {
            if width > height { "landscape" } else { "portrait" }
        }
        Event::Quit => "quit",
    }
}
\`\`\`

The \`@\` operator binds a value while also matching it against a pattern, which is useful for ranges or enum payloads.

## Default and conversions

The \`Default\` trait provides a conventional fallback value. \`#[derive(Default)]\` is available when every field implements \`Default\`; call \`Default::default()\` explicitly when you want the fallback.

\`From<A> for B\` describes an infallible conversion. Implementing \`From\` automatically supplies the corresponding \`Into\` implementation. The \`?\` operator uses \`From\` to convert errors while propagating them.

\`\`\`rust
#[derive(Default, Debug)]
struct Settings {
    retries: u8,
    verbose: bool,
}

let settings = Settings::default();
println!("{:?}", settings);
\`\`\`

## Macros

Declarative macros match syntax and expand at compile time. They are useful for small forms that ordinary generics cannot express, such as repeating a pattern over several values.

\`\`\`rust
macro_rules! square {
    ($value:expr) => {
        $value * $value
    };
}

fn main() {
    println!("{}", square!(4));
}
\`\`\`

Macros are harder to read and debug than functions. Reach for a function first. Use a macro when you need syntax-level flexibility, and keep fragments like \`$value:expr\` constrained to the syntax you actually support.

## Common mistakes

- Adding a wildcard match arm that hides future enum variants.
- Requiring \`Clone\` or \`Default\` when a value could be constructed or borrowed directly.
- Using a macro where a normal function would be clearer.

## Check yourself

Why is \`#[derive(Default)]\` sometimes unavailable? When would you prefer \`From\` over a custom conversion function?`,
      ),
    ],
    quiz: quiz(
      "rust-concept-quiz-concurrency-advanced",
      "Concurrency & Advanced Rust Checkpoint",
      `Check your understanding of safe sharing, channels, marker traits, and common advanced Rust abstractions.`,
      [
        {
          prompt:
            "Why is `Arc<Mutex<T>>` commonly used for shared mutable state across threads?",
          type: "SINGLE",
          options: [
            "`Arc` lets multiple threads own the value and `Mutex` permits one access at a time",
            "`Arc` automatically copies the value into every thread",
            "`Mutex` makes a value immutable",
            "Together they remove the need for borrow checking",
          ],
          correct: [0],
          explanation:
            "`Arc` provides shared ownership across threads, while `Mutex` serializes access to the inner value.",
        },
        {
          prompt: "Which statement describes `std::sync::mpsc::channel`?",
          type: "SINGLE",
          options: [
            "It supports multiple producers and a single consumer",
            "It supports a single producer and multiple consumers",
            "It allows threads to share memory without synchronization",
            "It sends messages only between processes",
          ],
          correct: [0],
          explanation:
            "`mpsc` stands for multiple producer, single consumer. Cloning the sender creates additional producers.",
        },
        {
          prompt:
            "Which marker trait means a value can be transferred to another thread?",
          type: "SINGLE",
          options: ["`Sync`", "`Send`", "`Clone`", "`Default`"],
          correct: [1],
          explanation:
            "`Send` marks types that can be moved to another thread. `Sync` marks types whose shared references can cross thread boundaries.",
        },
        {
          prompt: "What happens when a `MutexGuard` goes out of scope?",
          type: "SINGLE",
          options: [
            "The mutex is permanently locked",
            "The protected value is cloned",
            "The mutex is unlocked",
            "The current thread is stopped",
          ],
          correct: [2],
          explanation:
            "The guard releases the mutex when dropped, allowing another thread to acquire it.",
        },
        {
          prompt: "Which statements about common Rust abstractions are correct?",
          type: "MULTIPLE",
          options: [
            "Implementing `From<A> for B` enables the corresponding `Into<B>` implementation",
            "`#[derive(Default)]` requires every field to implement `Default`",
            "The `?` operator can convert an error type using `From`",
            "`Default` can only be implemented for structs",
          ],
          correct: [0, 1, 2],
          explanation:
            "`From` and `Into` are linked, derive checks field bounds, and `?` can perform error conversion through `From`. Enums and other types can implement `Default` too.",
        },
      ],
    ),
  },
];
