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
  asChild?: boolean;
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

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "default",
      size = "default",
      asChild = false,
      children,
      sx: sxProp,
      ...props
    },
    ref,
  ) => {
    const muiVariant = VARIANT_MAP[variant];
    const muiSize = SIZE_MAP[size];
    const sx = [variantSx(variant, size), ...(Array.isArray(sxProp) ? sxProp : [sxProp])];

    if (asChild && React.isValidElement(children)) {
      const child = children as React.ReactElement<Record<string, unknown>>;
      const { children: childChildren, ...childProps } = child.props;
      const isStringComponent = typeof child.type === "string";
      const LinkButton = MuiButton as unknown as React.ElementType;

      return (
        <LinkButton
          {...props}
          {...childProps}
          type={undefined}
          variant={muiVariant.variant}
          color={muiVariant.color}
          size={muiSize}
          component={isStringComponent ? (child.type as "a") : MuiLink}
          className={className}
          sx={sx}
        >
          {childChildren as React.ReactNode}
        </LinkButton>
      );
    }

    return (
      <MuiButton
        {...props}
        ref={ref}
        variant={muiVariant.variant}
        color={muiVariant.color}
        size={muiSize}
        className={className}
        sx={sx}
      >
        {children}
      </MuiButton>
    );
  },
);
Button.displayName = "Button";

export { Button };
