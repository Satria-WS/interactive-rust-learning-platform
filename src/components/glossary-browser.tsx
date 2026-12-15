"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import type { RustGlossaryEntry } from "@/lib/rust-glossary";

function groupByLetter(entries: RustGlossaryEntry[]) {
  const byLetter = new Map<string, RustGlossaryEntry[]>();
  for (const entry of entries) {
    const letter = entry.term[0]?.toUpperCase() ?? "#";
    const group = byLetter.get(letter) ?? [];
    group.push(entry);
    byLetter.set(letter, group);
  }
  return [...byLetter.entries()].sort(([a], [b]) => a.localeCompare(b));
}

export function GlossaryBrowser({ entries }: { entries: RustGlossaryEntry[] }) {
  const [query, setQuery] = useState("");
  const normalized = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    if (!normalized) return entries;
    return entries.filter((entry) =>
      [entry.term, entry.definition, entry.code ?? ""]
        .join(" ")
        .toLowerCase()
        .includes(normalized),
    );
  }, [entries, normalized]);

  const groups = useMemo(() => groupByLetter(filtered), [filtered]);

  return (
    <div className="mt-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="w-full max-w-md">
          <label
            htmlFor="glossary-search"
            className="mb-1.5 block text-sm font-medium"
          >
            Search terms
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              id="glossary-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="ownership, borrow, lifetime…"
              className="pl-9 pr-9"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear glossary search"
                className="absolute right-2 top-1/2 inline-flex size-7 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>
        </div>
        <p className="text-sm text-muted-foreground" role="status" aria-live="polite">
          {normalized
            ? `${filtered.length} of ${entries.length} terms`
            : `${entries.length} terms`}
        </p>
      </div>

      {groups.length === 0 ? (
        <EmptyState
          title="No matching terms"
          description={`Nothing matched "${query}". Try a Rust keyword like ownership, trait, or lifetime.`}
          action={
            <Button type="button" variant="outline" onClick={() => setQuery("")}>
              Clear search
            </Button>
          }
        />
      ) : (
        <>
          <nav aria-label="Jump to letter" className="flex flex-wrap gap-2">
            {groups.map(([letter]) => (
              <a
                key={letter}
                href={`#letter-${letter}`}
                className="flex size-8 items-center justify-center rounded-lg border border-border bg-surface text-sm font-semibold text-foreground hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {letter}
              </a>
            ))}
          </nav>

          <div className="space-y-10">
            {groups.map(([letter, groupEntries]) => (
              <section key={letter} aria-labelledby={`letter-${letter}`}>
                <h2
                  id={`letter-${letter}`}
                  className="scroll-mt-24 border-b border-border pb-2 text-xl font-bold"
                >
                  {letter}
                </h2>
                <dl className="mt-4 grid min-w-0 gap-4 sm:grid-cols-2">
                  {groupEntries.map((entry) => (
                    <div
                      key={entry.slug}
                      id={entry.slug}
                      className="scroll-mt-24 min-w-0 rounded-xl border border-border bg-surface p-4"
                    >
                      <dt className="font-semibold text-foreground">{entry.term}</dt>
                      <dd className="mt-1 text-sm text-muted-foreground">
                        {entry.definition}
                      </dd>
                      {entry.code ? (
                        <dd className="mt-3">
                          <pre className="overflow-x-auto rounded-lg bg-zinc-950 p-3 font-mono text-xs leading-relaxed text-zinc-100">
                            <code>{entry.code}</code>
                          </pre>
                        </dd>
                      ) : null}
                    </div>
                  ))}
                </dl>
              </section>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
