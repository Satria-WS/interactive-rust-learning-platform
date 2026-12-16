"use client";

import * as React from "react";
import NextLink from "next/link";
import MuiLink from "@mui/material/Link";
import type { LinkProps } from "@mui/material/Link";

/**
 * MUI-styled Next.js link that is safe to render from Server Components.
 * The `component={NextLink}` wiring stays inside the client boundary so
 * server pages never pass a component function across the RSC boundary.
 */
export const AppLink = React.forwardRef<HTMLAnchorElement, LinkProps>(
  function AppLink(props, ref) {
    return <MuiLink ref={ref} component={NextLink} {...props} />;
  },
);

export default AppLink;
