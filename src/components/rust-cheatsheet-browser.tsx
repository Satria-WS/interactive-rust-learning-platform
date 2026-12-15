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
  categories: RustCheatSheetCategory[];
  entries: RustCheatSheetEntry[];
};

export function RustCheatSheetBrowser({
  categories,
  entries,
}: RustCheatSheetBrowserProps) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const normalized = query.trim().toLowerCase();
  const categoryTitleById = useMemo(
    () => new Map(categories.map((category) => [category.id, category.title])),
    [categories],
  );

  const filtered = useMemo(() => {
    const byCategory =
      activeCategory === null
        ? entries
        : entries.filter((entry) => entry.categoryId === activeCategory);
    if (!normalized) return byCategory;
    return byCategory.filter((entry) =>
      [
        entry.title,
        entry.description,
        entry.code,
        categoryTitleById.get(entry.categoryId) ?? "",
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalized),
    );
  }, [entries, activeCategory, normalized, categoryTitleById]);

  const grouped = useMemo(
    () =>
      categories
        .map((category) => ({
          category,
          categoryEntries: filtered.filter(
            (entry) => entry.categoryId === category.id,
          ),
        }))
        .filter((group) => group.categoryEntries.length > 0),
    [filtered, categories],
  );

  const handleCopy = async (entry: RustCheatSheetEntry) => {
    try {
      await navigator.clipboard.writeText(entry.code);
      setCopiedId(entry.id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard access may be denied. Leave the code selectable.
    }
  };

  const isFiltering = normalized.length > 0 || activeCategory !== null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="w-full max-w-md">
          <label
            htmlFor="cheatsheet-search"
            className="mb-1.5 block text-sm font-medium"
          >
            Search the reference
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
          {isFiltering
            ? `${filtered.length} of ${entries.length} entries`
            : `${entries.length} entries`}
        </p>
      </div>

      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter by category"
      >
        <Button
          type="button"
          size="sm"
          variant={activeCategory === null ? "default" : "outline"}
          aria-pressed={activeCategory === null}
          onClick={() => setActiveCategory(null)}
        >
          All
        </Button>
        {categories.map((category) => (
          <Button
            key={category.id}
            type="button"
            size="sm"
            variant={activeCategory === category.id ? "default" : "outline"}
            aria-pressed={activeCategory === category.id}
            onClick={() => setActiveCategory(category.id)}
          >
            {category.title}
          </Button>
        ))}
      </div>

      {grouped.length === 0 ? (
        <EmptyState
          title="No matching entries"
          description={
            normalized
              ? `Nothing matched "${query}". Try a Rust keyword like match, struct, or ownership.`
              : "Try a different category filter."
          }
          action={
            isFiltering ? (
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setQuery("");
                  setActiveCategory(null);
                }}
              >
                Clear search and filters
              </Button>
            ) : undefined
          }
        />
      ) : (
        <div className="space-y-8">
          {grouped.map(({ category, categoryEntries }) => (
            <section
              key={category.id}
              id={`reference-${category.id}`}
              aria-labelledby={`reference-${category.id}-heading`}
              className="scroll-mt-24"
            >
              <h3
                id={`reference-${category.id}-heading`}
                className="text-lg font-bold"
              >
                {category.title}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {category.description}
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {categoryEntries.map((entry) => (
                  <Card key={entry.id} className="min-w-0 scroll-mt-24">
                    <CardHeader className="pb-0 pt-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-sm font-semibold text-foreground">
                          {entry.title}
                        </h4>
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
            </section>
          ))}
        </div>
      )}
    </div>
  );
}