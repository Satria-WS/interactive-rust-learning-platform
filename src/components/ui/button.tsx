"use client";

import * as React from "react";
import MuiButton from "@mui/material/Button";
import type { SxProps, Theme } from "@mui/material/styles";

import MuiLink from "@/components/layout/mui-link";

type ButtonVariant =
  | "default"
  | "destructive"
  | "outline"
  | "secondary"
  | "ghost"
  | "link";

type ButtonSize = "default" | "sm" | "lg" | "icon";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  sx?: SxProps<Theme>;
}

export interface ButtonLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  sx?: SxProps<Theme>;
}

const VARIANT_MAP: Record<
  ButtonVariant,
  Pick<React.ComponentProps<typeof MuiButton>, "variant" | "color">
> = {
  default: { variant: "contained", color: "primary" },
  destructive: { variant: "contained", color: "error" },
  outline: { variant: "outlined", color: "inherit" },
  secondary: { variant: "contained", color: "secondary" },
  ghost: { variant: "text", color: "inherit" },
  link: { variant: "text", color: "primary" },
};

const SIZE_MAP: Record<
  ButtonSize,
  React.ComponentProps<typeof MuiButton>["size"]
> = {
  default: "medium",
  sm: "small",
  lg: "large",
  icon: "medium",
};

function variantSx(variant: ButtonVariant, size: ButtonSize) {
  return {
    gap: 1,
    whiteSpace: "nowrap",
    "& svg": { width: 16, height: 16, flexShrink: 0 },
    ...(variant === "outline" || variant === "ghost"
      ? { color: "text.primary" }
      : {}),
    ...(variant === "link"
      ? {
          minWidth: 0,
          height: "auto",
          padding: 0,
          textDecoration: "none",
          "&:hover": {
            backgroundColor: "transparent",
            textDecoration: "underline",
          },
        }
      : {}),
    ...(size === "icon"
      ? { minWidth: 36, width: 36, height: 36, padding: 0 }
      : {}),
  };
}

function resolveMuiButtonProps(
  variant: ButtonVariant,
  size: ButtonSize,
  sxProp?: SxProps<Theme>,
) {
  const muiVariant = VARIANT_MAP[variant];
  const muiSize = SIZE_MAP[size];

  return {
    variant: muiVariant.variant,
    color: muiVariant.color,
    size: muiSize,
    sx: [
      variantSx(variant, size),
      ...(Array.isArray(sxProp) ? sxProp : [sxProp]),
    ] as SxProps<Theme>,
  };
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "default",
      size = "default",
      children,
      sx: sxProp,
      ...props
    },
    ref,
  ) => {
    return (
      <MuiButton
        {...props}
        ref={ref}
        {...resolveMuiButtonProps(variant, size, sxProp)}
        className={className}
      >
        {children}
      </MuiButton>
    );
  },
);
Button.displayName = "Button";

const ButtonLink = React.forwardRef<HTMLAnchorElement, ButtonLinkProps>(
  (
    {
      href,
      variant = "default",
      size = "default",
      sx: sxProp,
      ...props
    },
    ref,
  ) => {
    return (
      <MuiButton
        {...props}
        ref={ref}
        href={href}
        component={MuiLink}
        {...resolveMuiButtonProps(variant, size, sxProp)}
      />
    );
  },
);
ButtonLink.displayName = "ButtonLink";

export { Button, ButtonLink };
