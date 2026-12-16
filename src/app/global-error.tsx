"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <Box
        component="body"
        sx={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          backgroundColor: "var(--background)",
          color: "var(--foreground)",
          fontFamily: "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <Box component="main" sx={{ maxWidth: 480, p: 3, textAlign: "center" }}>
          <Typography component="h1" sx={{ fontSize: 24, mb: 1 }}>
            Application error
          </Typography>
          <Typography
            component="p"
            sx={{ color: "var(--muted-foreground)", fontSize: 14, lineHeight: 1.6 }}
          >
            KaratRust could not load. Try again, or reload the page.
          </Typography>
          {error.digest ? (
            <Typography
              component="p"
              sx={{ color: "var(--muted-foreground)", fontSize: 12 }}
            >
              Error reference: {error.digest}
            </Typography>
          ) : null}
          <Button
            type="button"
            onClick={reset}
            variant="contained"
            sx={{
              mt: 2,
              px: 2,
              py: 1.25,
              borderRadius: 1,
              backgroundColor: "var(--brand)",
              color: "common.white",
              fontWeight: 600,
            }}
          >
            Try again
          </Button>
        </Box>
      </Box>
    </html>
  );
}
