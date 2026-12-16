"use client";

import Link from "next/link";
import { AlertTriangle, ArrowLeft, RotateCcw } from "lucide-react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import { Button } from "@/components/ui/button";

export function ErrorState({
  title = "Something went wrong",
  description = "The page could not be loaded. Please try again.",
  reset,
  backHref = "/learn",
  backLabel = "Back to Learn",
}: {
  title?: string;
  description?: string;
  reset?: () => void;
  backHref?: string;
  backLabel?: string;
}) {
  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "60vh",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        px: 3,
        py: 6,
      }}
    >
      <Box
        sx={(theme) => ({
          mb: 2,
          display: "flex",
          width: 48,
          height: 48,
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "50%",
          backgroundColor: theme.palette.dangerSoft,
          color: theme.palette.error.main,
        })}
      >
        <AlertTriangle size={24} aria-hidden="true" />
      </Box>
      <Typography
        component="h1"
        sx={{ fontSize: "1.25rem", lineHeight: "1.75rem", fontWeight: 700 }}
      >
        {title}
      </Typography>
      <Typography
        component="p"
        sx={{
          mt: 1,
          maxWidth: "28rem",
          fontSize: "0.875rem",
          lineHeight: "1.25rem",
          color: "text.secondary",
        }}
      >
        {description}
      </Typography>
      <Box
        sx={{
          mt: 3,
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "center",
          gap: 1.5,
        }}
      >
        {reset ? (
          <Button type="button" onClick={reset}>
            <RotateCcw aria-hidden="true" />
            Try again
          </Button>
        ) : null}
        <Button asChild variant="outline">
          <Link href={backHref}>
            <ArrowLeft aria-hidden="true" />
            {backLabel}
          </Link>
        </Button>
      </Box>
    </Box>
  );
}