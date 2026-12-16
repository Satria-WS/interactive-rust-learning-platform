"use client";

import * as React from "react";
import Chip from "@mui/material/Chip";
import type { SxProps, Theme } from "@mui/material/styles";

export type BadgeVariant =
  | "default"
  | "secondary"
  | "success"
  | "warning"
  | "destructive"
  | "info"
  | "outline";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: BadgeVariant;
  sx?: SxProps<Theme>;
}

/**
 * Badge parity with the previous legacy/CVA badge: pill shape, 12px
 * semibold text (provided by the MuiChip theme defaults), with each variant
 * mapped to the soft semantic palette tokens from `src/lib/mui-theme.ts`.
 */
function badgeSx(variant: BadgeVariant): SxProps<Theme> {
  switch (variant) {
    case "secondary":
      return {
        backgroundColor: (theme) => theme.palette.surfaceMuted,
        color: (theme) => theme.palette.text.primary,
      };
    case "success":
      return {
        backgroundColor: (theme) => theme.palette.successSoft,
        color: (theme) => theme.palette.success.main,
      };
    case "warning":
      return {
        backgroundColor: (theme) => theme.palette.warningSoft,
        color: (theme) => theme.palette.warning.main,
      };
    case "destructive":
      return {
        backgroundColor: (theme) => theme.palette.dangerSoft,
        color: (theme) => theme.palette.error.main,
      };
    case "info":
      return {
        backgroundColor: (theme) => theme.palette.infoSoft,
        color: (theme) => theme.palette.info.main,
      };
    case "outline":
      return {
        backgroundColor: (theme) => theme.palette.background.paper,
        color: (theme) => theme.palette.text.secondary,
        border: (theme) => `1px solid ${theme.palette.divider}`,
      };
    case "default":
    default:
      return {
        backgroundColor: (theme) => theme.palette.brandSoft,
        color: (theme) => theme.palette.primary.main,
      };
  }
}

function Badge({
  className,
  variant = "default",
  sx,
  children,
  ...props
}: BadgeProps) {
  return (
    <Chip
      className={className}
      label={children}
      sx={[badgeSx(variant), ...(Array.isArray(sx) ? sx : [sx])]}
      {...(props as React.ComponentPropsWithoutRef<typeof Chip>)}
    />
  );
}

export { Badge };