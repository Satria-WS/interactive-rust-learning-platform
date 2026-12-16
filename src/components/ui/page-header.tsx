"use client";

import Link from "next/link";
import Box from "@mui/material/Box";
import MuiLink from "@mui/material/Link";
import Typography from "@mui/material/Typography";

export type Breadcrumb = {
  label: string;
  href?: string;
};

export function PageHeader({
  title,
  description,
  eyebrow,
  breadcrumbs,
  actions,
  className,
}: {
  title: string;
  description?: string;
  eyebrow?: string;
  breadcrumbs?: Breadcrumb[];
  actions?: React.ReactNode;
  className?: string;
}) {
  return (
    <Box
      component="header"
      className={className}
      sx={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 2,
      }}
    >
      <Box sx={{ minWidth: 0 }}>
        {breadcrumbs && breadcrumbs.length > 0 ? (
          <Box component="nav" aria-label="Breadcrumb" sx={{ mb: 1 }}>
            <Box
              component="ol"
              sx={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: 0.75,
                fontSize: "0.75rem",
                color: "text.secondary",
                listStyle: "none",
                margin: 0,
                padding: 0,
              }}
            >
              {breadcrumbs.map((crumb, index) => (
                <Box
                  component="li"
                  key={`${crumb.label}-${index}`}
                  sx={{ display: "flex", alignItems: "center", gap: 0.75 }}
                >
                  {crumb.href ? (
                    <MuiLink
                      href={crumb.href}
                      component={Link}
                      color="inherit"
                      underline="hover"
                      sx={{
                        borderRadius: 1,
                        "&:hover": { color: "primary.main" },
                      }}
                    >
                      {crumb.label}
                    </MuiLink>
                  ) : (
                    <span
                      aria-current={
                        index === breadcrumbs.length - 1 ? "page" : undefined
                      }
                    >
                      {crumb.label}
                    </span>
                  )}
                  {index < breadcrumbs.length - 1 ? (
                    <span aria-hidden="true">/</span>
                  ) : null}
                </Box>
              ))}
            </Box>
          </Box>
        ) : null}
        {eyebrow ? (
          <Typography
            component="p"
            sx={{
              fontSize: "0.75rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.2em",
              color: "primary.main",
            }}
          >
            {eyebrow}
          </Typography>
        ) : null}
        <Typography
          component="h1"
          sx={{
            mt: 0.5,
            fontSize: "1.5rem",
            lineHeight: "2rem",
            fontWeight: 700,
            letterSpacing: "-0.025em",
          }}
        >
          {title}
        </Typography>
        {description ? (
          <Typography
            component="p"
            sx={{
              mt: 1,
              maxWidth: "42rem",
              fontSize: "0.875rem",
              lineHeight: "1.25rem",
              color: "text.secondary",
            }}
          >
            {description}
          </Typography>
        ) : null}
      </Box>
      {actions ? (
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: 1,
          }}
        >
          {actions}
        </Box>
      ) : null}
    </Box>
  );
}