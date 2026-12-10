import Link from "next/link";
import { ExternalLink } from "lucide-react";

import MarkdownContent from "@/components/markdown-content";
import ReferencePageHeader from "@/components/reference-page-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  commonRustErrors,
  rustErrorCategories,
} from "@/lib/rust-errors";

export const metadata = {
  title: "Rust cheat sheet · KaratRust",
  description:
    "Rust syntax quick reference plus practical explanations for common compiler errors.",
};

const CHEATSHEET = [
  "## Variables and mutability",
  "",
  "```rust",
  'let name = "Rust";      // immutable binding',
  "let mut count = 0;      // mutable binding",
  "count += 1;",
  "const MAX: u32 = 100;   // compile-time constant",
  "```",
  "",
  "## Functions",
  "",
  "```rust",
  "fn add(a: i32, b: i32) -> i32 {",
  "    a + b",
  "}",
  "",
  "fn main() {",
  '    println!("{}", add(2, 3));',
  "}",
  "```",
  "",
  "## Ownership and borrowing",
  "",
  "```rust",
  "fn main() {",
  '    let name = String::from("Ferris");',
  "    greet(&name);        // borrow, do not move",
  '    println!("{name}");  // name is still owned here',
  "}",
  "",
  "fn greet(name: &str) {",
  '    println!("Hello, {name}!");',
  "}",
  "```",
  "",
  "## Structs and enums",
  "",
  "```rust",
  "struct Point { x: i32, y: i32 }",
  "",
  "enum Shape {",
  "    Circle(f64),",
  "    Rectangle { width: f64, height: f64 },",
  "}",
  "```",
  "",
  "## Pattern matching",
  "",
  "```rust",
  "let value = Some(3);",
  "",
  "match value {",
  '    Some(n) if n > 0 => println!("positive {n}"),',
  '    Some(_) => println!("not positive"),',
  '    None => println!("missing"),',
  "}",
  "```",
  "",
  "## Result and Option",
  "",
  "```rust",
  "fn parse_number(text: &str) -> Result<i32, std::num::ParseIntError> {",
  "    text.parse()",
  "}",
  "",
  "fn main() {",
  '    match parse_number("42") {',
  '        Ok(n) => println!("{n}"),',
  '        Err(error) => eprintln!("{error}"),',
  "    }",
  "}",
  "```",
  "",
  "## Iterators",
  "",
  "```rust",
  "let values = vec![1, 2, 3, 4];",
  "let doubled: Vec<i32> = values.iter().map(|n| n * 2).collect();",
  "let total: i32 = values.iter().sum();",
  "```",
  "",
  "## Concurrency",
  "",
  "```rust",
  "use std::thread;",
  "",
  "let handle = thread::spawn(|| 21 * 2);",
  "let answer = handle.join().unwrap();",
  "```",
  "",
  "## Cargo and tooling",
  "",
  "```bash",
  "cargo new my_app",
  "cargo build",
  "cargo test",
  "cargo run",
  "rustc --explain E0502",
  "```",
  "",
  "## Reading compiler errors",
  "",
  "- Read the first error first; later errors are often caused by it.",
  "- The `-->` line points at the file and line that needs attention.",
  "- `help:` and `note:` lines usually contain the exact fix.",
  "- Every `E####` code has an official explanation: `rustc --explain E0502`.",
].join("\n");

function glossaryHref(category: string): string {
  if (category === "ownership") return "/glossary#ownership";
  if (category === "borrow-checker") return "/glossary#borrow-checker";
  if (category === "lifetime") return "/glossary#lifetime";
  if (category === "crates") return "/glossary#crate";
  return "/glossary";
}

export default function CheatsheetPage() {
  return (
    <>
      <ReferencePageHeader active="cheatsheet" />
      <main className="mx-auto max-w-5xl px-6 py-12">
        <header>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">
            Rust reference
          </p>
          <h1 className="mt-3 text-3xl font-black">Cheat sheet</h1>
          <p className="mt-3 max-w-2xl text-zinc-600">
            A fast syntax reference for the lessons, plus explanations for the
            compiler errors you are most likely to meet. Use the{" "}
            <Link
              href="/glossary"
              className="font-medium text-orange-700 underline underline-offset-2 hover:text-orange-600"
            >
              glossary
            </Link>{" "}
            when you need a term defined.
          </p>
        </header>

        <section className="mt-8" aria-labelledby="quick-reference">
          <h2 id="quick-reference" className="text-2xl font-bold">
            Quick reference
          </h2>
          <Card className="mt-4">
            <CardContent className="pt-6">
              <MarkdownContent content={CHEATSHEET} />
            </CardContent>
          </Card>
        </section>

        <section className="mt-12" aria-labelledby="common-errors">
          <h2 id="common-errors" className="scroll-mt-6 text-2xl font-bold">
            Common compiler errors
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-zinc-600">
            Each error code links to the official Rust explanation. The summary
            and fix below are the mental model to reach for first.
          </p>

          <div className="mt-6 space-y-8">
            {rustErrorCategories.map((category) => {
              const errors = commonRustErrors.filter(
                (error) => error.category === category.id,
              );
              if (errors.length === 0) return null;

              return (
                <section
                  key={category.id}
                  id={category.id}
                  aria-labelledby={`${category.id}-heading`}
                  className="scroll-mt-6"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <h3
                      id={`${category.id}-heading`}
                      className="text-xl font-bold"
                    >
                      {category.title}
                    </h3>
                    <Link
                      href={glossaryHref(category.id)}
                      className="text-sm font-medium text-orange-700 underline underline-offset-2 hover:text-orange-600"
                    >
                      Related terms
                    </Link>
                  </div>
                  <p className="mt-1 max-w-3xl text-sm text-zinc-600">
                    {category.description}
                  </p>

                  <div className="mt-4 space-y-4">
                    {errors.map((error) => (
                      <Card key={error.code}>
                        <CardHeader>
                          <div className="flex flex-wrap items-center gap-3">
                            <Badge variant="secondary" className="font-mono">
                              {error.code}
                            </Badge>
                            <h4 className="text-lg font-bold">{error.title}</h4>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <p className="text-sm text-zinc-700">
                            {error.summary}
                          </p>
                          <pre className="overflow-x-auto rounded-lg bg-zinc-950 p-3 font-mono text-xs leading-relaxed text-zinc-100">
                            <code>{error.example}</code>
                          </pre>
                          <p className="text-sm text-zinc-700">
                            <span className="font-semibold">Fix: </span>
                            {error.fix}
                          </p>
                          <a
                            href={`https://doc.rust-lang.org/error_codes/${error.code}.html`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-sm font-medium text-orange-700 underline underline-offset-2 hover:text-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950"
                          >
                            rustc --explain {error.code}
                            <ExternalLink
                              className="size-3.5"
                              aria-hidden="true"
                            />
                          </a>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </section>

        <p className="mt-10 text-sm text-zinc-600">
          Ready to practice?{" "}
          <Link
            href="/learn"
            className="font-medium text-orange-700 underline underline-offset-2 hover:text-orange-600"
          >
            Open the learning roadmap
          </Link>
          .
        </p>
      </main>
    </>
  );
}
