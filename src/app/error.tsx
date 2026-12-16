"use client";

import { useEffect } from "react";
import Box from "@mui/material/Box";

import { ErrorState } from "@/components/ui/error-state";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Root error", error);
  }, [error]);

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100dvh",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "background.default",
        px: 3,
        py: 6,
      }}
    >
      <ErrorState
        title="Application error"
        description="Something went wrong before the page could render. Try again, or go back to the dashboard."
        reset={reset}
        backHref="/"
        backLabel="Go home"
      />
    </Box>
  );
}
