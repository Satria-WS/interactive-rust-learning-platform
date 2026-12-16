"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Search, X } from "lucide-react";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";

import NextLink from "@/components/layout/mui-link";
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
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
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
            Search {category.title.toLowerCase()}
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
              placeholder="match, closure, borrow…"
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
          {normalized
            ? `${filtered.length} of ${entries.length} entries`
            : `${entries.length} entries`}
        </Box>
      </Box>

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
        <Box
          id={`reference-${category.id}`}
          sx={{
            display: "grid",
            gap: 2,
            scrollMarginTop: 96,
            gridTemplateColumns: { xs: "minmax(0, 1fr)", sm: "repeat(2, minmax(0, 1fr))" },
          }}
        >
          {filtered.map((entry) => (
            <Card key={entry.id} sx={{ minWidth: 0, scrollMarginTop: 96 }}>
              <CardHeader sx={{ pb: 0, pt: 2.5 }}>
                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 1,
                  }}
                >
                  <Box
                    component="h2"
                    sx={{
                      m: 0,
                      fontSize: "0.875rem",
                      fontWeight: 600,
                      color: "text.primary",
                    }}
                  >
                    {entry.title}
                  </Box>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    {entry.relatedGlossarySlug ? (
                      <Link
                        component={NextLink}
                        href={`/glossary#${entry.relatedGlossarySlug}`}
                        underline="always"
                        sx={{
                          fontSize: "0.75rem",
                          fontWeight: 500,
                          color: "primary.main",
                          textUnderlineOffset: 2,
                          "&:hover": { color: "primary.dark" },
                        }}
                      >
                        Glossary
                      </Link>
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
                        <Check size={14} aria-hidden="true" />
                      ) : (
                        <Copy size={14} aria-hidden="true" />
                      )}
                      {copiedId === entry.id ? "Copied" : "Copy"}
                    </Button>
                  </Box>
                </Box>
                <Typography
                  component="p"
                  sx={{ m: 0, fontSize: "0.75rem", color: "text.secondary" }}
                >
                  {entry.description}
                </Typography>
              </CardHeader>
              <CardContent sx={{ pt: 1.5 }}>
                <Box
                  component="pre"
                  sx={{
                    m: 0,
                    overflowX: "auto",
                    borderRadius: 2,
                    backgroundColor: (theme) => theme.palette.terminal.background,
                    p: 1.5,
                    fontFamily: "var(--font-geist-mono)",
                    fontSize: "0.75rem",
                    lineHeight: 1.625,
                    color: "grey.100",
                  }}
                >
                  <code>{entry.code}</code>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}
    </Box>
  );
}
