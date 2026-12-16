"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";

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
    <Box sx={{ mt: 3, display: "flex", flexDirection: "column", gap: 3 }}>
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
            htmlFor="glossary-search"
            sx={{
              mb: 0.75,
              display: "block",
              fontSize: "0.875rem",
              fontWeight: 500,
            }}
          >
            Search terms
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
              id="glossary-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="ownership, borrow, lifetime…"
              sx={{
                "& .MuiOutlinedInput-input": { pl: 4.5, pr: 4.5 },
              }}
            />
            {query ? (
              <IconButton
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear glossary search"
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
          {normalized
            ? `${filtered.length} of ${entries.length} terms`
            : `${entries.length} terms`}
        </Box>
      </Box>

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
          <Box
            component="nav"
            aria-label="Jump to letter"
            sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}
          >
            {groups.map(([letter]) => (
              <Box
                key={letter}
                component="a"
                href={`#letter-${letter}`}
                sx={{
                  display: "flex",
                  width: 32,
                  height: 32,
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: 2,
                  border: 1,
                  borderColor: "divider",
                  backgroundColor: "background.paper",
                  fontSize: "0.875rem",
                  fontWeight: 600,
                  color: "text.primary",
                  textDecoration: "none",
                  "&:hover": { borderColor: "primary.main", color: "primary.main" },
                }}
              >
                {letter}
              </Box>
            ))}
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 5 }}>
            {groups.map(([letter, groupEntries]) => (
              <Box component="section" key={letter} aria-labelledby={`letter-${letter}`}>
                <Box
                  component="h2"
                  id={`letter-${letter}`}
                  sx={{
                    scrollMarginTop: 96,
                    m: 0,
                    borderBottom: 1,
                    borderColor: "divider",
                    pb: 1,
                    fontSize: "1.25rem",
                    lineHeight: "1.75rem",
                    fontWeight: 700,
                  }}
                >
                  {letter}
                </Box>
                <Box
                  component="dl"
                  sx={{
                    m: 0,
                    mt: 2,
                    display: "grid",
                    minWidth: 0,
                    gap: 2,
                    gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))" },
                  }}
                >
                  {groupEntries.map((entry) => (
                    <Box
                      key={entry.slug}
                      id={entry.slug}
                      sx={{
                        scrollMarginTop: 96,
                        minWidth: 0,
                        borderRadius: 2,
                        border: 1,
                        borderColor: "divider",
                        backgroundColor: "background.paper",
                        p: 2,
                      }}
                    >
                      <Box
                        component="dt"
                        sx={{ fontWeight: 600, color: "text.primary" }}
                      >
                        {entry.term}
                      </Box>
                      <Box
                        component="dd"
                        sx={{ m: 0, mt: 0.5, fontSize: "0.875rem", color: "text.secondary" }}
                      >
                        {entry.definition}
                      </Box>
                      {entry.code ? (
                        <Box component="dd" sx={{ m: 0, mt: 1.5 }}>
                          <Box
                            component="pre"
                            sx={{
                              m: 0,
                              overflowX: "auto",
                              borderRadius: 2,
                              backgroundColor: (theme) => theme.palette.terminal.background,
                              p: 1.5,
                              fontFamily: (theme) => theme.fontFamilyMono,
                              fontSize: "0.75rem",
                              lineHeight: 1.625,
                              color: "grey.100",
                            }}
                          >
                            <code>{entry.code}</code>
                          </Box>
                        </Box>
                      ) : null}
                    </Box>
                  ))}
                </Box>
              </Box>
            ))}
          </Box>
        </>
      )}
    </Box>
  );
}
