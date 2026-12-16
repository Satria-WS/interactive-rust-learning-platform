"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { usePathname } from "next/navigation";

import MuiLink from "@/components/layout/mui-link";
import {
  isActiveRoute,
  PRIMARY_NAV_ITEMS,
} from "@/components/layout/primary-nav-items";

/**
 * Client island that owns the pathname-dependent desktop primary
 * navigation. Route changes update only this component, not the server
 * header shells that render it.
 */
export function PrimaryDesktopNavigation({ ariaLabel }: { ariaLabel: string }) {
  const pathname = usePathname();

  return (
    <Box
      component="nav"
      aria-label={ariaLabel}
      sx={{
        display: { xs: "none", lg: "flex" },
        alignItems: "center",
        gap: 0.5,
      }}
    >
      {PRIMARY_NAV_ITEMS.map((item) => {
        const active = isActiveRoute(pathname, item.href);
        return (
          <Button
            key={item.href}
            component={MuiLink}
            href={item.href}
            aria-current={active ? "page" : undefined}
            disableElevation
            sx={{
              px: 1.5,
              py: 1,
              minWidth: 0,
              borderRadius: 2,
              textTransform: "none",
              fontSize: 14,
              fontWeight: 500,
              color: active ? "primary.main" : "text.secondary",
              bgcolor: active ? "var(--brand-soft)" : "transparent",
              "&:hover": {
                bgcolor: active ? "var(--brand-soft)" : "var(--surface-muted)",
                color: active ? "primary.main" : "text.primary",
              },
              "&:focus-visible": {
                outline: "2px solid",
                outlineColor: "primary.main",
                outlineOffset: 2,
              },
            }}
          >
            {item.label}
          </Button>
        );
      })}
    </Box>
  );
}