import Link from "next/link";
import { ExternalLink } from "lucide-react";

import MarkdownContent from "@/components/markdown-content";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { PageContainer } from "@/components/ui/page-container";
import { PageHeader } from "@/components/ui/page-header";
import {
  commonRustErrors,
  rustErrorCategories,
} from "@/lib/rust-errors";

export const metadata = {
  title: "Rust cheat sheet",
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

const errorCategories = rustErrorCategories.filter((category) =>
  commonRustErrors.some((error) => error.category === category.id),
);

const TOC = [
  { id: "quick-reference", label: "Quick reference" },
  { id: "common-errors", label: "Common compiler errors" },
  ...errorCategories.map((category) => ({
    id: category.id,
    label: category.title,
    nested: true,
  })),
];

export default function CheatsheetPage() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="Rust reference"
        title="Cheat sheet"
        description="A fast syntax reference for the lessons, plus explanations for the compiler errors you are most likely to meet."
        actions={
          <Link
            href="/glossary"
            className="text-sm font-semibold text-brand underline-offset-4 hover:underline"
          >
            Open the glossary
          </Link>
        }
      />

      <div className="mt-8 grid gap-8 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <nav
            aria-label="On this page"
            className="sticky top-24 space-y-1 border-l border-border pl-4"
          >
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
              On this page
            </p>
            {TOC.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={
                  "nested" in item && item.nested
                    ? "block rounded-md py-1 pl-3 text-sm text-muted-foreground hover:text-brand"
                    : "block rounded-md py-1 text-sm font-medium text-foreground hover:text-brand"
                }
              >
                {item.label}
              </a>
            ))}
          </nav>
        </aside>

        <div className="min-w-0 space-y-12">
          <section aria-labelledby="quick-reference">
            <h2 id="quick-reference" className="scroll-mt-24 text-2xl font-bold">
              Quick reference
            </h2>
            <Card className="mt-4">
              <CardContent className="pt-6">
                <MarkdownContent content={CHEATSHEET} />
              </CardContent>
            </Card>
          </section>

          <section aria-labelledby="common-errors">
            <h2
              id="common-errors"
              className="scroll-mt-24 text-2xl font-bold"
            >
              Common compiler errors
            </h2>
            <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
              Each error code links to the official Rust explanation. The summary
              and fix below are the mental model to reach for first.
            </p>

            <div className="mt-6 space-y-8">
              {errorCategories.map((category) => {
                const errors = commonRustErrors.filter(
                  (error) => error.category === category.id,
                );

                return (
                  <section
                    key={category.id}
                    id={category.id}
                    aria-labelledby={`${category.id}-heading`}
                    className="scroll-mt-24"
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
                        className="text-sm font-medium text-brand underline underline-offset-2 hover:text-brand-hover"
                      >
                        Related terms
                      </Link>
                    </div>
                    <p className="mt-1 max-w-3xl text-sm text-muted-foreground">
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
                            <p className="text-sm text-foreground">
                              {error.summary}
                            </p>
                            <pre className="overflow-x-auto rounded-lg bg-zinc-950 p-3 font-mono text-xs leading-relaxed text-zinc-100">
                              <code>{error.example}</code>
                            </pre>
                            <p className="text-sm text-foreground">
                              <span className="font-semibold">Fix: </span>
                              {error.fix}
                            </p>
                            <a
                              href={`https://doc.rust-lang.org/error_codes/${error.code}.html`}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-sm font-medium text-brand underline underline-offset-2 hover:text-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
        </div>
      </div>

      <p className="mt-10 text-sm text-muted-foreground">
        Ready to practice?{" "}
        <Link
          href="/learn"
          className="font-medium text-brand underline underline-offset-2 hover:text-brand-hover"
        >
          Open the learning roadmap
        </Link>
        .
      </p>
    </PageContainer>
  );
}
