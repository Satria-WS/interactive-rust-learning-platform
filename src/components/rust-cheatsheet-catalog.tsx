"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";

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
    <Box
      id="quick-reference"
      sx={{
        display: "grid",
        gap: 4,
        gridTemplateColumns: { xs: "minmax(0, 1fr)", lg: "14rem minmax(0, 1fr)" },
      }}
    >
      <Box component="aside" sx={{ display: { xs: "none", lg: "block" } }}>
        <Box
          component="nav"
          aria-label="Cheatsheet categories"
          sx={{
            position: "sticky",
            top: 96,
            display: "flex",
            flexDirection: "column",
            gap: 0.5,
            borderLeft: 1,
            borderColor: "divider",
            pl: 2,
          }}
        >
          <Typography
            component="p"
            sx={{
              mb: 1,
              fontSize: "0.75rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.2em",
              color: "text.secondary",
            }}
          >
            Categories
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 1 }}>
            {renderCategoryFilters()}
          </Box>
        </Box>
      </Box>

      <Box sx={{ minWidth: 0, display: "flex", flexDirection: "column", gap: 3 }}>
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 1.5,
          }}
        >
          <Box sx={{ width: "100%", maxWidth: 448 }}>
            <Box
              component="label"
              htmlFor="cheatsheet-search"
              sx={{ mb: 0.75, display: "block", fontSize: "0.875rem", fontWeight: 500 }}
            >
              Search cheatsheets
            </Box>
            <Box sx={{ position: "relative" }}>
              <Box
                aria-hidden="true"
                sx={{
                  pointerEvents: "none",
                  position: "absolute",
                  left: 12,
                  top: "50%",
                  transform: "translateY(-50%)",
                  display: "flex",
                  color: "text.secondary",
                }}
              >
                <Search size={16} aria-hidden="true" />
              </Box>
              <Input
                id="cheatsheet-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="ownership, HashMap, E0502…"
                sx={{ "& .MuiOutlinedInput-input": { pl: 4.5, pr: 4.5 } }}
              />
              {query ? (
                <IconButton
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear cheatsheet search"
                  sx={{
                    position: "absolute",
                    right: 8,
                    top: "50%",
                    transform: "translateY(-50%)",
                    width: 28,
                    height: 28,
                    borderRadius: 1.5,
                    color: "text.secondary",
                    "&:hover": {
                      backgroundColor: "var(--surface-muted)",
                      color: "text.primary",
                    },
                  }}
                >
                  <X size={16} aria-hidden="true" />
                </IconButton>
              ) : null}
            </Box>
          </Box>
          <Box
            component="p"
            role="status"
            aria-live="polite"
            sx={{ m: 0, fontSize: "0.875rem", color: "text.secondary" }}
          >
            {isFiltering
              ? `${filteredCards.length} of ${cards.length} cheatsheets`
              : `${cards.length} cheatsheets`}
          </Box>
        </Box>

        <Box
          role="group"
          aria-label="Filter by category"
          sx={{
            display: { xs: "flex", lg: "none" },
            flexWrap: "wrap",
            gap: 1,
          }}
        >
          {renderCategoryFilters()}
        </Box>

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
          <Box
            sx={{
              display: "grid",
              gap: 2,
              gridTemplateColumns: {
                xs: "minmax(0, 1fr)",
                sm: "repeat(2, minmax(0, 1fr))",
                xl: "repeat(3, minmax(0, 1fr))",
              },
            }}
          >
            {filteredCards.map((card) => (
              <Box
                key={card.slug}
                component={Link}
                href={`/cheatsheet/${card.slug}`}
                id={
                  card.kind === "errors"
                    ? "common-errors"
                    : `reference-${card.slug}`
                }
                sx={{
                  display: "block",
                  minWidth: 0,
                  borderRadius: 2,
                  textDecoration: "none",
                  "&:focus-visible": {
                    outline: "2px solid",
                    outlineColor: "primary.main",
                    outlineOffset: 2,
                  },
                }}
              >
                <Card
                  sx={{
                    height: "100%",
                    minWidth: 0,
                    transition: "border-color 150ms",
                    "&:hover": { borderColor: "primary.main" },
                  }}
                >
                  <CardHeader>
                    <Typography
                      component="p"
                      sx={{ fontSize: "0.75rem", fontWeight: 500, color: "text.secondary" }}
                    >
                      {card.kind === "errors"
                        ? "Compiler reference"
                        : "Rust cheatsheet"}
                    </Typography>
                    <CardTitle sx={{ fontSize: "1rem", lineHeight: "1.5rem" }}>
                      {card.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 0 }}>
                    <Typography component="p" sx={{ m: 0, fontSize: "0.875rem", color: "text.secondary" }}>
                      {card.description}
                    </Typography>
                    <Typography
                      component="p"
                      sx={{ m: 0, fontSize: "0.75rem", fontWeight: 500, color: "primary.main" }}
                    >
                      {card.itemCount}{" "}
                      {card.kind === "errors" ? "error guides" : "quick references"}
                    </Typography>
                    {card.legacyAnchors?.length ? (
                      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
                        {card.legacyAnchors.map((anchor) => (
                          <Box
                            component="span"
                            key={anchor.id}
                            id={anchor.id}
                            sx={{
                              borderRadius: 9999,
                              border: 1,
                              borderColor: "divider",
                              px: 1,
                              py: 0.5,
                              fontSize: "0.75rem",
                              color: "text.secondary",
                            }}
                          >
                            {anchor.title}
                          </Box>
                        ))}
                      </Box>
                    ) : null}
                  </CardContent>
                </Card>
              </Box>
            ))}
          </Box>
        )}
      </Box>
    </Box>
  );
}
