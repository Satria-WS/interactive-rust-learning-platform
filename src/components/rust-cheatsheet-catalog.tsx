"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import type { RustCheatSheetCategory } from "@/lib/rust-cheatsheet";
import type { RustCheatSheetCatalogCard } from "@/lib/rust-cheatsheet-routes";

type RustCheatSheetCatalogProps = {
  categories: RustCheatSheetCategory[];
  cards: RustCheatSheetCatalogCard[];
};

export function RustCheatSheetCatalog({
  categories,
  cards,
}: RustCheatSheetCatalogProps) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const normalizedQuery = query.trim().toLowerCase();

  const filteredCards = useMemo(
    () =>
      cards.filter((card) => {
        const matchesCategory =
          activeCategory === null || card.slug === activeCategory;
        const matchesQuery =
          !normalizedQuery || card.searchText.includes(normalizedQuery);
        return matchesCategory && matchesQuery;
      }),
    [activeCategory, cards, normalizedQuery],
  );
  const isFiltering = normalizedQuery.length > 0 || activeCategory !== null;

  const renderCategoryFilters = () => (
    <>
      <Button
        type="button"
        size="sm"
        variant={activeCategory === null ? "default" : "outline"}
        aria-pressed={activeCategory === null}
        onClick={() => setActiveCategory(null)}
      >
        All topics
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
    </>
  );

  return (
    <div
      id="quick-reference"
      className="grid gap-8 lg:grid-cols-[14rem_minmax(0,1fr)]"
    >
      <aside className="hidden lg:block">
        <nav
          aria-label="Cheatsheet categories"
          className="sticky top-24 space-y-1 border-l border-border pl-4"
        >
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
            Categories
          </p>
          <div className="flex flex-col items-start gap-2">
            {renderCategoryFilters()}
          </div>
        </nav>
      </aside>

      <div className="min-w-0 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="w-full max-w-md">
            <label
              htmlFor="cheatsheet-search"
              className="mb-1.5 block text-sm font-medium"
            >
              Search cheatsheets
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
                placeholder="ownership, HashMap, E0502…"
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
              ? `${filteredCards.length} of ${cards.length} cheatsheets`
              : `${cards.length} cheatsheets`}
          </p>
        </div>

        <div
          className="flex flex-wrap gap-2 lg:hidden"
          role="group"
          aria-label="Filter by category"
        >
          {renderCategoryFilters()}
        </div>

        {filteredCards.length === 0 ? (
          <EmptyState
            title="No matching cheatsheets"
            description="Try a Rust concept, code snippet, or compiler error code."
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
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filteredCards.map((card) => (
              <Link
                key={card.slug}
                href={`/cheatsheet/${card.slug}`}
                id={
                  card.kind === "errors"
                    ? "common-errors"
                    : `reference-${card.slug}`
                }
                className="group block min-w-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <Card className="h-full min-w-0 transition-colors group-hover:border-brand">
                  <CardHeader>
                    <p className="text-xs font-medium text-muted-foreground">
                      {card.kind === "errors"
                        ? "Compiler reference"
                        : "Rust cheatsheet"}
                    </p>
                    <CardTitle className="text-base">{card.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">
                      {card.description}
                    </p>
                    <p className="text-xs font-medium text-brand">
                      {card.itemCount}{" "}
                      {card.kind === "errors" ? "error guides" : "quick references"}
                    </p>
                    {card.legacyAnchors?.length ? (
                      <div className="flex flex-wrap gap-1.5">
                        {card.legacyAnchors.map((anchor) => (
                          <span
                            key={anchor.id}
                            id={anchor.id}
                            className="rounded-full border border-border px-2 py-1 text-xs text-muted-foreground"
                          >
                            {anchor.title}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
