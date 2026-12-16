"use client";

import Box from "@mui/material/Box";
import type { SxProps, Theme } from "@mui/material/styles";

const kbdSx: SxProps<Theme> = {
  display: "inline-flex",
  alignItems: "center",
  height: 20,
  borderRadius: 4,
  border: (theme) => `1px solid ${theme.palette.divider}`,
  backgroundColor: (theme) => theme.palette.surfaceMuted,
  px: "6px",
  fontFamily: (theme) => theme.fontFamilyMono,
  fontSize: "10px",
  fontWeight: 600,
  color: (theme) => theme.palette.text.secondary,
};

export function Kbd({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Box component="kbd" className={className} sx={kbdSx}>
      {children}
    </Box>
  );
}