import Link from "next/link";
import { ExternalLink } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  commonRustErrors,
  rustErrorCategories,
} from "@/lib/rust-errors";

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

export function RustCheatSheetErrors() {
  return (
    <section id="common-errors" className="space-y-8">
      <p className="max-w-3xl text-sm text-muted-foreground">
        Each error code links to the official Rust explanation. The summary and
        fix below are the mental model to reach for first.
      </p>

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
              <h2
                id={`${category.id}-heading`}
                className="text-xl font-bold"
              >
                {category.title}
              </h2>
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
                      <h3 className="text-lg font-bold">{error.title}</h3>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-foreground">{error.summary}</p>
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
                      <ExternalLink className="size-3.5" aria-hidden="true" />
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        );
      })}
    </section>
  );
}
