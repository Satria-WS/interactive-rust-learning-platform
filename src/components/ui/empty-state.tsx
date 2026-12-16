"use client";

import * as React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  title,
  description,
  icon,
  action,
  className,
}: EmptyStateProps) {
  return (
    <Box
      className={className}
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        borderRadius: "var(--mui-shape-borderRadius)",
        border: "1px dashed var(--mui-palette-divider)",
        backgroundColor: "var(--mui-palette-background-paper)",
        px: 3,
        py: 5,
      }}
    >
      {icon ? (
        <Box
          aria-hidden="true"
          sx={{
            mb: 1.5,
            color: "text.secondary",
            "& svg": { width: 24, height: 24 },
          }}
        >
          {icon}
        </Box>
      ) : null}
      <Typography
        component="p"
        sx={{ fontSize: "0.875rem", fontWeight: 600, color: "text.primary" }}
      >
        {title}
      </Typography>
      {description ? (
        <Typography
          component="p"
          sx={{
            mt: 0.5,
            maxWidth: "28rem",
            fontSize: "0.875rem",
            lineHeight: "1.25rem",
            color: "text.secondary",
          }}
        >
          {description}
        </Typography>
      ) : null}
      {action ? <Box sx={{ mt: 2 }}>{action}</Box> : null}
    </Box>
  );
}