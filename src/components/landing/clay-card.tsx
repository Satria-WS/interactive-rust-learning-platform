"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { alpha } from "@mui/material/styles";
import type { SxProps, Theme } from "@mui/material/styles";
import type { LucideIcon } from "lucide-react";

import { Card } from "@/components/ui/card";

import {
  LANDING_DISPLAY_FONT,
  claySurface,
  type ClayTone,
} from "./landing-styles";

export interface ClayCardProps {
  tone: ClayTone;
  step: string;
  icon: LucideIcon;
  title: string;
  description: string;
  tilt?: -1 | 0 | 1;
}

const TILT_TRANSFORM: Record<-1 | 0 | 1, string> = {
  "-1": "rotate(-1.1deg)",
  "0": "none",
  "1": "rotate(1.1deg)",
};

const iconTileSx: SxProps<Theme> = (theme) => {
  const landing = theme.palette.landing;
  return {
    display: "inline-flex",
    width: 64,
    height: 64,
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "22px",
    color: landing.ink,
    backgroundColor: alpha(landing.surface, 0.8),
    boxShadow: [
      `inset 3px 3px 7px ${alpha(landing.surface, 0.95)}`,
      `inset -4px -4px 8px ${alpha(landing.tangerineDark, 0.1)}`,
      `4px 5px 0 ${alpha(landing.ink, 0.08)}`,
    ].join(", "),
  };
};

export function ClayCard({
  tone,
  step,
  icon: Icon,
  title,
  description,
  tilt = 0,
}: ClayCardProps) {
  const headingId = `landing-step-${step}`;

  return (
    <Card
      role="article"
      aria-labelledby={headingId}
      sx={[
        claySurface(tone),
        {
          borderRadius: "32px",
          p: { xs: 3, sm: 3.5, lg: 4 },
          transform: { md: TILT_TRANSFORM[tilt] },
        },
      ]}
    >
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          top: -42,
          right: -34,
          width: 138,
          height: 138,
          borderRadius: "50%",
          backgroundColor: (theme) => alpha(theme.palette.landing.surface, 0.42),
        }}
      />

      <Box
        sx={{
          position: "relative",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        <Box sx={iconTileSx}>
          <Icon size={30} strokeWidth={2.25} aria-hidden="true" />
        </Box>
        <Typography
          component="span"
          aria-hidden="true"
          sx={{
            fontFamily: LANDING_DISPLAY_FONT,
            fontSize: "2.125rem",
            fontWeight: 700,
            lineHeight: 1,
            color: (theme) => alpha(theme.palette.landing.ink, 0.24),
          }}
        >
          {step}
        </Typography>
      </Box>

      <Typography
        component="h3"
        id={headingId}
        sx={{
          position: "relative",
          mt: 3,
          fontFamily: LANDING_DISPLAY_FONT,
          fontSize: { xs: "1.5rem", lg: "1.625rem" },
          fontWeight: 600,
          lineHeight: 1.2,
          letterSpacing: "-0.01em",
          color: "landing.ink",
        }}
      >
        {title}
      </Typography>
      <Typography
        component="p"
        sx={{
          position: "relative",
          mt: 1.25,
          fontSize: "0.9375rem",
          lineHeight: 1.65,
          color: "landing.inkSoft",
        }}
      >
        {description}
      </Typography>
    </Card>
  );
}
