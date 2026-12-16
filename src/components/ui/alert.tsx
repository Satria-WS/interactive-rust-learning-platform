"use client";

import * as React from "react";
import MuiAlert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import type { SxProps, Theme } from "@mui/material/styles";

export type AlertVariant = "info" | "success" | "warning" | "danger";

const SEVERITY: Record<AlertVariant, "info" | "success" | "warning" | "error"> = {
  info: "info",
  success: "success",
  warning: "warning",
  danger: "error",
};

/** Soft semantic token backgrounds replacing the old `bg-*-soft` utilities. */
function alertSx(variant: AlertVariant): SxProps<Theme> {
  const soft: Record<AlertVariant, (theme: Theme) => { bg: string; fg: string }> = {
    info: (t) => ({ bg: t.palette.infoSoft, fg: t.palette.info.main }),
    success: (t) => ({ bg: t.palette.successSoft, fg: t.palette.success.main }),
    warning: (t) => ({ bg: t.palette.warningSoft, fg: t.palette.warning.main }),
    danger: (t) => ({ bg: t.palette.dangerSoft, fg: t.palette.error.main }),
  };
  const main: Record<AlertVariant, (theme: Theme) => string> = {
    info: (t) => t.palette.info.main,
    success: (t) => t.palette.success.main,
    warning: (t) => t.palette.warning.main,
    danger: (t) => t.palette.error.main,
  };
  return (theme) => ({
    backgroundColor: soft[variant](theme).bg,
    color: soft[variant](theme).fg,
    // border-info/20 parity: 20% of the semantic color over transparent.
    borderColor: `color-mix(in srgb, ${main[variant](theme)} 20%, transparent)`,
  });
}

export interface AlertProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "color"> {
  variant?: AlertVariant;
  title?: string;
}

export function Alert({
  className,
  variant = "info",
  title,
  children,
  ...props
}: AlertProps) {
  return (
    <MuiAlert
      severity={SEVERITY[variant]}
      // The previous UI shows no severity icon; keep parity.
      icon={false}
      // Danger is an assertive alert; everything else is a polite status.
      role={variant === "danger" ? "alert" : "status"}
      className={className}
      sx={alertSx(variant)}
      {...props}
    >
      {title ? (
        <Box component="p" sx={{ fontWeight: 600, margin: 0 }}>
          {title}
        </Box>
      ) : null}
      {children ? (
        <Box sx={{ marginTop: title ? 1 : 0 }}>{children}</Box>
      ) : null}
    </MuiAlert>
  );
}