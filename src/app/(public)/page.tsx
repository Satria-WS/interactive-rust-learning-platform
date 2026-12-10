import Link from "next/link";
import {
  BookOpen,
  CheckCircle2,
  Code2,
  Flame,
  Play,
  Sparkles,
  Terminal,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PageContainer } from "@/components/ui/page-container";

const FEATURES = [
  {
    icon: Code2,
    title: "Write real Rust",
    description:
      "A full editor with the official Rust Playground compiler, not a toy sandbox.",
  },
  {
    icon: CheckCircle2,
    title: "Prove it with tests",
    description:
      "Every coding lesson has hidden tests that run on the server when you submit.",
  },
  {
    icon: Flame,
    title: "Keep the streak",
    description:
      "Earn XP, level up, and build a daily habit with streaks and achievements.",
  },
];

export default function Home() {
  return (
    <>
      <section className="border-b border-border bg-surface">
        <PageContainer className="grid min-w-0 grid-cols-1 items-center gap-12 py-16 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:py-24">
          <div className="min-w-0">
            <Badge variant="default" className="gap-1.5">
              <Sparkles className="size-3" aria-hidden="true" />
              Interactive Rust learning
            </Badge>
            <h1 className="mt-5 text-4xl font-black leading-[1.1] tracking-tight text-foreground sm:text-5xl">
              Learn Rust by writing and testing real code.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
              Follow a guided curriculum, practice in a browser editor, and get
              instant compiler feedback. Every lesson ends with tests you can
              actually pass.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/register">Start learning</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/syllabus">View syllabus</Link>
              </Button>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Already learning?{" "}
              <Link
                href="/login"
                className="font-semibold text-brand underline-offset-4 hover:underline"
              >
                Sign in
              </Link>
              .
            </p>
          </div>

          <div className="relative min-w-0">
            <div className="absolute -inset-4 rounded-3xl bg-brand-soft/60 blur-2xl" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-xl">
              <div className="flex items-center gap-2 border-b border-zinc-800 px-4 py-3">
                <span className="size-2.5 rounded-full bg-red-400" aria-hidden="true" />
                <span className="size-2.5 rounded-full bg-amber-400" aria-hidden="true" />
                <span className="size-2.5 rounded-full bg-green-400" aria-hidden="true" />
                <span className="ml-2 font-mono text-xs text-zinc-400">
                  hello.rs
                </span>
              </div>
              <pre className="max-w-full overflow-x-auto p-5 text-sm leading-6 text-zinc-100">
                <code>{`fn main() {
    let language = "Rust";
    let lesson = Lesson::new("Hello, Rust!");
    lesson.print(&language);
}`}</code>
              </pre>
              <div className="border-t border-zinc-800 bg-zinc-900 px-4 py-3 font-mono text-xs text-green-400">
                <span className="inline-flex items-center gap-2">
                  <Play className="size-3" aria-hidden="true" />
                  running tests… 2 passed
                </span>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      <section aria-labelledby="how-it-works">
        <PageContainer>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand">
            <Terminal className="size-4" aria-hidden="true" />
            How it works
          </div>
          <h2
            id="how-it-works"
            className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          >
            Read, run, submit, repeat.
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {FEATURES.map((feature) => (
              <Card key={feature.title}>
                <CardContent className="pt-6">
                  <feature.icon
                    className="size-6 text-brand"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 font-bold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </PageContainer>
      </section>

      <section className="border-t border-border bg-surface">
        <PageContainer className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-brand">
              <BookOpen className="size-5" aria-hidden="true" />
              <span className="text-sm font-semibold">Structured curriculum</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground">
              Start with Rust fundamentals.
            </h2>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">
              Preview the published courses and the lessons inside them before
              you create an account.
            </p>
          </div>
          <Button asChild variant="outline" size="lg">
            <Link href="/syllabus">Browse the syllabus</Link>
          </Button>
        </PageContainer>
      </section>
    </>
  );
}
