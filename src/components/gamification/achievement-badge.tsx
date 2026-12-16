import * as React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import { Badge } from "@/components/ui/badge";

export interface AchievementBadgeProps
  extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "special";
  title: string;
  icon: string;
  description: string;
  slug: string;
  xp?: number;
}

export function AchievementBadge({
  className,
  variant = "default",
  title,
  icon,
  description,
  xp,
  ...props
}: AchievementBadgeProps) {
  return (
    <Box
      className={className}
      aria-label={`${title} achievement badge`}
      role="img"
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        borderRadius: 2,
        border: `1px solid color-mix(in srgb, ${
          variant === "special"
            ? "var(--mui-palette-info-main)"
            : "var(--mui-palette-primary-main)"
        } 20%, transparent)`,
        backgroundColor: "var(--mui-palette-background-paper)",
        boxShadow: "var(--mui-shadows-1)",
        p: 2,
        "&:hover": { boxShadow: "var(--mui-shadows-2)" },
      }}
      {...props}
    >
      <Box sx={{ fontSize: "1.5rem" }} aria-hidden="true">
        {icon}
      </Box>
      <Box sx={{ minWidth: 0, flex: 1 }}>
        <Typography
          component="p"
          sx={{
            fontSize: "0.875rem",
            fontWeight: 600,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {title}
        </Typography>
        <Typography
          component="p"
          sx={{
            mt: 0.5,
            fontSize: "0.75rem",
            lineHeight: "1rem",
            color: "text.secondary",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {description}
        </Typography>
      </Box>
      {xp !== undefined ? (
        <Badge
          variant="outline"
          sx={{
            flexShrink: 0,
            bgcolor: "surfaceMuted",
            px: 1,
            py: 0.5,
          }}
        >
          +{xp} XP
        </Badge>
      ) : null}
    </Box>
  );
}