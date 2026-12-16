"use client";

import Box from "@mui/material/Box";
import { usePathname } from "next/navigation";

import MuiLink from "@/components/layout/mui-link";
import { isPublicSiteRoute } from "@/components/layout/primary-nav-items";

export function SiteHeaderBrand() {
  const isPublicRoute = isPublicSiteRoute(usePathname());

  return (
    <Box
      component={MuiLink}
      href={isPublicRoute ? "/" : "/learn"}
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1,
        fontWeight: 900,
        letterSpacing: "-0.025em",
        color: "primary.main",
        textDecoration: "none",
        borderRadius: 1,
        "&:focus-visible": {
          outline: "2px solid",
          outlineColor: "primary.main",
          outlineOffset: 2,
        },
      }}
    >
      <Box
        component="span"
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 32,
          height: 32,
          borderRadius: 2,
          bgcolor: "primary.main",
          color: "primary.contrastText",
          fontSize: 14,
        }}
      >
        KR
      </Box>
      <Box
        component="span"
        sx={{ display: isPublicRoute ? "inline" : { xs: "none", sm: "inline" } }}
      >
        KaratRust
      </Box>
    </Box>
  );
}