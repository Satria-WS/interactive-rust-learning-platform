"use client";

import * as React from "react";
import MuiCard from "@mui/material/Card";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { SxProps, Theme } from "@mui/material/styles";

type CardSlotProps<T extends Element> = Omit<
  React.HTMLAttributes<T>,
  "color"
> & { sx?: SxProps<Theme> };

function mergeSx(defaultSx: SxProps<Theme>, sx?: SxProps<Theme>): SxProps<Theme> {
  return [defaultSx, ...(Array.isArray(sx) ? sx : [sx])];
}

const Card = React.forwardRef<HTMLDivElement, CardSlotProps<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <MuiCard ref={ref} className={className} {...props} />
  ),
);
Card.displayName = "Card";

const CardHeader = React.forwardRef<
  HTMLDivElement,
  CardSlotProps<HTMLDivElement>
>(({ className, sx, ...props }, ref) => (
  <Box
    ref={ref}
    className={className}
    sx={mergeSx({ display: "flex", flexDirection: "column", gap: 1, p: 3 }, sx)}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef<
  HTMLHeadingElement,
  CardSlotProps<HTMLHeadingElement>
>(({ className, sx, ...props }, ref) => (
  <Typography
    ref={ref}
    component="h3"
    className={className}
    sx={mergeSx(
      {
        fontSize: "1.125rem",
        lineHeight: "1.75rem",
        fontWeight: 700,
        letterSpacing: "-0.025em",
      },
      sx,
    )}
    {...props}
  />
));
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  CardSlotProps<HTMLParagraphElement>
>(({ className, sx, ...props }, ref) => (
  <Typography
    ref={ref}
    component="p"
    className={className}
    sx={mergeSx(
      { fontSize: "0.875rem", lineHeight: "1.25rem", color: "text.secondary" },
      sx,
    )}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef<
  HTMLDivElement,
  CardSlotProps<HTMLDivElement>
>(({ className, sx, ...props }, ref) => (
  <Box
    ref={ref}
    className={className}
    sx={mergeSx({ p: 3, pt: 0 }, sx)}
    {...props}
  />
));
CardContent.displayName = "CardContent";

const CardFooter = React.forwardRef<
  HTMLDivElement,
  CardSlotProps<HTMLDivElement>
>(({ className, sx, ...props }, ref) => (
  <Box
    ref={ref}
    className={className}
    sx={mergeSx({ display: "flex", alignItems: "center", p: 3, pt: 0 }, sx)}
    {...props}
  />
));
CardFooter.displayName = "CardFooter";

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent };
