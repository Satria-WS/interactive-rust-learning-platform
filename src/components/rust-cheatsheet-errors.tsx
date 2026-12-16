import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import { ExternalLink } from "lucide-react";

import AppLink from "@/components/layout/app-link";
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
    <Box component="section" id="common-errors" sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <Typography
        component="p"
        sx={{ m: 0, maxWidth: 768, fontSize: "0.875rem", color: "text.secondary" }}
      >
        Each error code links to the official Rust explanation. The summary and
        fix below are the mental model to reach for first.
      </Typography>

      {errorCategories.map((category) => {
        const errors = commonRustErrors.filter(
          (error) => error.category === category.id,
        );

        return (
          <Box
            component="section"
            key={category.id}
            id={category.id}
            aria-labelledby={`${category.id}-heading`}
            sx={{ scrollMarginTop: 96 }}
          >
            <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1.5 }}>
              <Box
                component="h2"
                id={`${category.id}-heading`}
                sx={{ m: 0, fontSize: "1.25rem", lineHeight: "1.75rem", fontWeight: 700 }}
              >
                {category.title}
              </Box>
              <AppLink
                href={glossaryHref(category.id)}
                underline="always"
                sx={{
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  color: "primary.main",
                  textUnderlineOffset: 2,
                  "&:hover": { color: "primary.dark" },
                }}
              >
                Related terms
              </AppLink>
            </Box>
            <Typography
              component="p"
              sx={{ m: 0, mt: 0.5, maxWidth: 768, fontSize: "0.875rem", color: "text.secondary" }}
            >
              {category.description}
            </Typography>

            <Box sx={{ mt: 2, display: "flex", flexDirection: "column", gap: 2 }}>
              {errors.map((error) => (
                <Card key={error.code}>
                  <CardHeader>
                    <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1.5 }}>
                      <Badge variant="secondary">
                        <Box component="span" sx={{ fontFamily: "var(--font-geist-mono)" }}>
                          {error.code}
                        </Box>
                      </Badge>
                      <Box component="h3" sx={{ m: 0, fontSize: "1.125rem", lineHeight: "1.75rem", fontWeight: 700 }}>
                        {error.title}
                      </Box>
                    </Box>
                  </CardHeader>
                  <CardContent sx={{ display: "flex", flexDirection: "column", gap: 1.5, pt: 0 }}>
                    <Typography component="p" sx={{ m: 0, fontSize: "0.875rem", color: "text.primary" }}>
                      {error.summary}
                    </Typography>
                    <Box
                      component="pre"
                      sx={{
                        m: 0,
                        overflowX: "auto",
                        borderRadius: 2,
                        backgroundColor: "var(--mui-palette-terminal-background)",
                        p: 1.5,
                        fontFamily: "var(--font-geist-mono)",
                        fontSize: "0.75rem",
                        lineHeight: 1.625,
                        color: "grey.100",
                      }}
                    >
                      <code>{error.example}</code>
                    </Box>
                    <Typography component="p" sx={{ m: 0, fontSize: "0.875rem", color: "text.primary" }}>
                      <Box component="span" sx={{ fontWeight: 600 }}>
                        Fix:{" "}
                      </Box>
                      {error.fix}
                    </Typography>
                    <Link
                      href={`https://doc.rust-lang.org/error_codes/${error.code}.html`}
                      target="_blank"
                      rel="noreferrer"
                      underline="always"
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        alignSelf: "flex-start",
                        gap: 0.5,
                        fontSize: "0.875rem",
                        fontWeight: 500,
                        color: "primary.main",
                        textUnderlineOffset: 2,
                        "&:hover": { color: "primary.dark" },
                      }}
                    >
                      rustc --explain {error.code}
                      <ExternalLink size={14} aria-hidden="true" />
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </Box>
          </Box>
        );
      })}
    </Box>
  );
}
