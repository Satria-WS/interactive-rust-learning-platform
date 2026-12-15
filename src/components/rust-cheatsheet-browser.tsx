"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Search, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import type {
  RustCheatSheetCategory,
  RustCheatSheetEntry,
} from "@/lib/rust-cheatsheet";

type RustCheatSheetBrowserProps = {
  category: RustCheatSheetCategory;
  entries: RustCheatSheetEntry[];
};

export function RustCheatSheetBrowser({
  category,
  entries,
}: RustCheatSheetBrowserProps) {
  const [query, setQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const normalized = query.trim().toLowerCase();
  const filtered = useMemo(() => {
    if (!normalized) return entries;
    return entries.filter((entry) =>
      [
        category.title,
        category.description,
        entry.title,
        entry.description,
        entry.code,
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalized),
    );
  }, [entries, category, normalized]);

  const handleCopy = async (entry: RustCheatSheetEntry) => {
    try {
      await navigator.clipboard.writeText(entry.code);
      setCopiedId(entry.id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard access may be denied. Leave the code selectable.
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="w-full max-w-md">
          <label
            htmlFor="cheatsheet-search"
            className="mb-1.5 block text-sm font-medium"
          >
            Search {category.title.toLowerCase()}
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              id="cheatsheet-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="match, closure, borrow…"
              className="pl-9 pr-9"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear cheatsheet search"
                className="absolute right-2 top-1/2 inline-flex size-7 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>
        </div>
        <p className="text-sm text-muted-foreground" role="status" aria-live="polite">
          {normalized
            ? `${filtered.length} of ${entries.length} entries`
            : `${entries.length} entries`}
        </p>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No matching entries"
          description={`Nothing matched "${query}". Try a Rust keyword like match, struct, or ownership.`}
          action={
            normalized ? (
              <Button
                type="button"
                variant="outline"
                onClick={() => setQuery("")}
              >
                Clear search
              </Button>
            ) : undefined
          }
        />
      ) : (
        <div
          id={`reference-${category.id}`}
          className="grid gap-4 scroll-mt-24 sm:grid-cols-2"
        >
          {filtered.map((entry) => (
            <Card key={entry.id} className="min-w-0 scroll-mt-24">
              <CardHeader className="pb-0 pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm font-semibold text-foreground">
                    {entry.title}
                  </h2>
                  <div className="flex items-center gap-2">
                    {entry.relatedGlossarySlug ? (
                      <a
                        href={`/glossary#${entry.relatedGlossarySlug}`}
                        className="text-xs font-medium text-brand underline underline-offset-2 hover:text-brand-hover"
                      >
                        Glossary
                      </a>
                    ) : null}
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        void handleCopy(entry);
                      }}
                      aria-label={`Copy the ${entry.title} code snippet`}
                    >
                      {copiedId === entry.id ? (
                        <Check className="size-3.5" aria-hidden="true" />
                      ) : (
                        <Copy className="size-3.5" aria-hidden="true" />
                      )}
                      {copiedId === entry.id ? "Copied" : "Copy"}
                    </Button>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  {entry.description}
                </p>
              </CardHeader>
              <CardContent className="pt-3">
                <pre className="overflow-x-auto rounded-lg bg-zinc-950 p-3 font-mono text-xs leading-relaxed text-zinc-100">
                  <code>{entry.code}</code>
                </pre>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}