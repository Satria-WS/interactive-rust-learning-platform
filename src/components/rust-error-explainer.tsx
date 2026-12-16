import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import { ExternalLink } from "lucide-react";

import AppLink from "@/components/layout/app-link";
import {
  extractRustErrorCodes,
  getRustError,
} from "@/lib/rust-errors";

export default function RustErrorExplainer({ stderr }: { stderr: string }) {
  const codes = extractRustErrorCodes(stderr);
  if (codes.length === 0) return null;

  return (
    <Box
      component="section"
      aria-label="Compiler error help"
      sx={{
        mb: 1.5,
        borderRadius: 2,
        border: 1,
        borderColor:
          "color-mix(in srgb, var(--mui-palette-warning-main) 35%, transparent)",
        backgroundColor: "var(--mui-palette-warningSoft)",
        p: 1.5,
      }}
    >
      <Box
        component="h3"
        sx={{ m: 0, fontSize: "0.875rem", fontWeight: 700, color: "warning.dark" }}
      >
        Compiler help
      </Box>
      <Typography
        component="p"
        sx={{ mt: 0.5, fontSize: "0.75rem", color: "warning.main" }}
      >
        Open the official explanation for each error code. You can also run the
        command locally with your Rust toolchain.
      </Typography>
      <Box component="ul" sx={{ m: 0, mt: 1, p: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 1 }}>
        {codes.map((code) => {
          const known = getRustError(code);

          return (
            <Box component="li" key={code} sx={{ fontSize: "0.875rem" }}>
              <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", columnGap: 1, rowGap: 0.5 }}>
                <Link
                  href={`https://doc.rust-lang.org/error_codes/${code}.html`}
                  target="_blank"
                  rel="noreferrer"
                  underline="always"
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 0.5,
                    fontFamily: "var(--font-geist-mono)",
                    fontWeight: 600,
                    color: "warning.dark",
                    textUnderlineOffset: 2,
                    "&:hover": { color: "warning.main" },
                  }}
                >
                  rustc --explain {code}
                  <ExternalLink size={14} aria-hidden="true" />
                </Link>
                {known && (
                  <Box component="span" sx={{ color: "warning.dark" }}>
                    — {known.title}
                  </Box>
                )}
              </Box>
              {known && (
                <Typography
                  component="p"
                  sx={{ mt: 0.5, fontSize: "0.75rem", color: "warning.main" }}
                >
                  {known.summary}
                </Typography>
              )}
              <AppLink
                href={
                  known
                    ? `/cheatsheet/common-errors#${known.category}`
                    : "/cheatsheet/common-errors"
                }
                underline="always"
                sx={{
                  mt: 0.5,
                  display: "inline-block",
                  fontSize: "0.75rem",
                  fontWeight: 500,
                  color: "warning.dark",
                  textUnderlineOffset: 2,
                  "&:hover": { color: "warning.main" },
                }}
              >
                {known ? `More about ${known.category} errors` : "Error guide"}
              </AppLink>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
