"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import { ChevronRight } from "lucide-react";

const truncateSx = {
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  margin: 0,
} as const;

export function AdminDisclosure({
  id,
  title,
  meta,
  badge,
  defaultOpen = false,
  className,
  children,
}: {
  id?: string;
  title: string;
  meta?: string;
  badge?: React.ReactNode;
  defaultOpen?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const [hasOpened, setHasOpened] = useState(defaultOpen);

  return (
    <Box
      component="details"
      id={id}
      open={defaultOpen ? true : undefined}
      onToggle={() => setHasOpened(true)}
      className={className}
      sx={{
        borderRadius: "12px",
        border: "1px solid",
        borderColor: "divider",
        bgcolor: "background.paper",
        "&[open] [data-disclosure-chevron]": {
          transform: "rotate(90deg)",
        },
      }}
    >
      <Box
        component="summary"
        sx={{
          display: "flex",
          cursor: "pointer",
          listStyle: "none",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 1.5,
          p: 2,
          transition: "background-color 150ms",
          "&:hover": {
            bgcolor:
              "color-mix(in srgb, var(--mui-palette-surfaceMuted) 60%, transparent)",
          },
          "&:focus-visible": {
            outline: "2px solid",
            outlineColor: "primary.main",
            outlineOffset: -2,
          },
          "&::-webkit-details-marker": {
            display: "none",
          },
        }}
      >
        <Box
          component="span"
          data-disclosure-chevron=""
          sx={{
            display: "inline-flex",
            flexShrink: 0,
            color: "text.secondary",
            transition: "transform 150ms",
          }}
        >
          <ChevronRight size={16} aria-hidden="true" />
        </Box>
        <Box sx={{ minWidth: 0, flex: 1 }}>
          <Box
            component="p"
            sx={{
              ...truncateSx,
              fontSize: "0.875rem",
              lineHeight: "1.25rem",
              fontWeight: 600,
              color: "text.primary",
            }}
          >
            {title}
          </Box>
          {meta ? (
            <Box
              component="p"
              sx={{
                ...truncateSx,
                mt: "2px",
                fontSize: "0.75rem",
                lineHeight: "1rem",
                color: "text.secondary",
              }}
            >
              {meta}
            </Box>
          ) : null}
        </Box>
        {badge ? (
          <Box sx={{ display: "flex", flexShrink: 0, alignItems: "center", gap: 1 }}>
            {badge}
          </Box>
        ) : null}
      </Box>
      {hasOpened ? (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            borderTop: "1px solid",
            borderColor: "divider",
            p: 2,
          }}
        >
          {children}
        </Box>
      ) : null}
    </Box>
  );
}
