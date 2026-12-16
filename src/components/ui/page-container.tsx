"use client";

import Box from "@mui/material/Box";
import type { SxProps, Theme } from "@mui/material/styles";

const MAX_WIDTHS = {
  narrow: "48rem",
  default: "64rem",
  wide: "72rem",
} as const;

export function PageContainer({
  children,
  className,
  sx,
  size = "default",
}: {
  children: React.ReactNode;
  className?: string;
  sx?: SxProps<Theme>;
  size?: "default" | "narrow" | "wide";
}) {
  return (
    <Box
      className={className}
      sx={[
        {
          mx: "auto",
          width: "100%",
          maxWidth: MAX_WIDTHS[size],
          px: { xs: 2, sm: 3, lg: 4 },
          py: 4,
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {children}
    </Box>
  );
}
