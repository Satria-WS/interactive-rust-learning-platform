"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { alpha } from "@mui/material/styles";
import type { SxProps, Theme } from "@mui/material/styles";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  Flame,
  Sparkles,
  Terminal,
} from "lucide-react";

import AppLink from "@/components/layout/app-link";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";

import { ClayCard, type ClayCardProps } from "./clay-card";
import { LandingHeroDemo } from "./hero-demo";
import {
  LANDING_DISPLAY_FONT,
  clayBadgeSx,
  clayButtonSx,
  clayLabelSx,
  claySurfaceStyle,
} from "./landing-styles";

const containerSx = {
  position: "relative",
  mx: "auto",
  width: "100%",
  maxWidth: 1152,
  px: { xs: 2.5, sm: 4, lg: 6 },
} as const;

const QUICK_FACTS = ["No installs", "Browser editor", "Instant feedback"];

const STEPS: Array<
  Omit<ClayCardProps, "tilt"> & { tilt: ClayCardProps["tilt"] }
> = [
  {
    tone: "peach",
    step: "01",
    icon: Code2,
    title: "Write real Rust",
    description:
      "A full browser editor powered by the Rust Playground compiler — no setup and no toy sandbox.",
    tilt: -1,
  },
  {
    tone: "butter",
    step: "02",
    icon: CheckCircle2,
    title: "Prove it with tests",
    description:
      "Every coding lesson ends with tests that run on the server, so you get instant feedback when you submit.",
    tilt: 0,
  },
  {
    tone: "coral",
    step: "03",
    icon: Flame,
    title: "Keep the streak",
    description:
      "Earn XP, level up, and build a daily habit with streaks and achievements that celebrate every win.",
    tilt: 1,
  },
];

const quickFactsSx: SxProps<Theme> = {
  display: "flex",
  flexWrap: "wrap",
  gap: { xs: 1.25, sm: 2 },
  m: 0,
  mt: 3.5,
  p: 0,
  listStyle: "none",
};

const quickFactSx: SxProps<Theme> = {
  display: "inline-flex",
  alignItems: "center",
  gap: 0.75,
  fontSize: "0.8125rem",
  fontWeight: 600,
  color: "landing.inkSoft",
  "& svg": { color: "landing.tangerine" },
};

const signInLinkSx: SxProps<Theme> = (theme) => ({
  fontWeight: 700,
  color: "landing.tangerineDark",
  textUnderlineOffset: 4,
  textDecorationColor: alpha(theme.palette.landing.tangerine, 0.4),
  "&:hover": { color: "landing.ink" },
});

export function LandingPage({
  fontClassName = "",
}: {
  fontClassName?: string;
}) {
  return (
    <Box
      className={fontClassName}
      sx={{
        position: "relative",
        overflow: "hidden",
        pb: { xs: 8, md: 11 },
        backgroundColor: "landing.canvas",
        color: "landing.ink",
        backgroundImage: (theme) =>
          [
            `radial-gradient(circle at 92% 2%, ${alpha(theme.palette.landing.coral, 0.18)} 0, transparent 26%)`,
            `radial-gradient(circle at 2% 42%, ${alpha(theme.palette.landing.sky, 0.2)} 0, transparent 22%)`,
            `radial-gradient(circle at 92% 84%, ${alpha(theme.palette.landing.butter, 0.24)} 0, transparent 26%)`,
          ].join(", "),
      }}
    >
      <Box
        component="section"
        aria-labelledby="landing-hero-title"
        sx={{ position: "relative" }}
      >
        <Box
          aria-hidden="true"
          sx={{
            position: "absolute",
            top: { xs: -120, sm: -80, md: 24 },
            left: { xs: -130, sm: -100, md: -120 },
            width: { xs: 250, md: 320 },
            height: { xs: 250, md: 320 },
            borderRadius: "46% 54% 63% 37% / 42% 48% 52% 58%",
            backgroundColor: (theme) =>
              alpha(theme.palette.landing.butter, 0.28),
            transform: "rotate(-12deg)",
          }}
        />
        <Box
          aria-hidden="true"
          sx={{
            position: "absolute",
            top: { xs: 220, sm: 160, md: 96 },
            right: { xs: -90, md: -72 },
            width: { xs: 160, md: 210 },
            height: { xs: 160, md: 210 },
            borderRadius: "50%",
            backgroundColor: (theme) =>
              alpha(theme.palette.landing.coral, 0.2),
          }}
        />

        <Box
          sx={{
            ...containerSx,
            display: "grid",
            minWidth: 0,
            gridTemplateColumns: {
              xs: "minmax(0, 1fr)",
              md: "minmax(0, 1.04fr) minmax(0, 0.96fr)",
            },
            alignItems: "center",
            gap: { xs: 6, md: 4, lg: 7 },
            pt: { xs: 6, sm: 7, md: 9, lg: 10 },
            pb: { xs: 8, sm: 9, md: 11 },
          }}
        >
          <Box sx={{ position: "relative", minWidth: 0 }}>
            <Badge variant="default" sx={clayBadgeSx}>
              <Sparkles size={14} aria-hidden="true" />
              Learn Rust, one win at a time
            </Badge>

            <Typography
              component="h1"
              id="landing-hero-title"
              sx={{
                mt: 3,
                fontFamily: LANDING_DISPLAY_FONT,
                fontSize: { xs: "2.65rem", sm: "3.5rem", lg: "4.2rem" },
                fontWeight: 700,
                lineHeight: 1,
                letterSpacing: "-0.025em",
                color: "landing.ink",
                textWrap: "balance",
              }}
            >
              Learn Rust by writing and testing{" "}
              <Box
                component="span"
                sx={{
                  position: "relative",
                  zIndex: 0,
                  display: "inline-block",
                  whiteSpace: { sm: "nowrap" },
                  "&::after": {
                    content: '""',
                    position: "absolute",
                    zIndex: -1,
                    left: -3,
                    right: -3,
                    bottom: "0.05em",
                    height: "0.32em",
                    borderRadius: "999px",
                    backgroundColor: (theme) =>
                      alpha(theme.palette.landing.butter, 0.72),
                    transform: "rotate(-1.5deg)",
                  },
                }}
              >
                real code.
              </Box>
            </Typography>

            <Typography
              component="p"
              sx={{
                mt: 3,
                maxWidth: 540,
                fontSize: { xs: "1rem", sm: "1.0625rem" },
                lineHeight: 1.7,
                color: "landing.inkSoft",
              }}
            >
              Follow a guided curriculum, practice in a browser editor, and get
              instant compiler feedback. Every lesson ends with tests you can
              actually pass.
            </Typography>

            <Box
              sx={{
                mt: 4,
                display: "flex",
                flexWrap: "wrap",
                gap: { xs: 1.75, sm: 2 },
              }}
            >
              <ButtonLink
                href="/register"
                size="lg"
                sx={clayButtonSx()}
              >
                Start learning
                <ArrowRight size={18} aria-hidden="true" />
              </ButtonLink>
              <ButtonLink
                href="#how-it-works"
                variant="outline"
                size="lg"
                sx={clayButtonSx({ secondary: true })}
              >
                See how it works
              </ButtonLink>
            </Box>

            <Typography
              component="p"
              sx={{ mt: 2.75, fontSize: "0.875rem", color: "landing.inkSoft" }}
            >
              Already learning?{" "}
              <AppLink href="/login" underline="hover" sx={signInLinkSx}>
                Sign in
              </AppLink>
              .
            </Typography>

            <Box component="ul" aria-label="Learning experience" sx={quickFactsSx}>
              {QUICK_FACTS.map((fact) => (
                <Box component="li" key={fact} sx={quickFactSx}>
                  <CheckCircle2 size={15} aria-hidden="true" />
                  {fact}
                </Box>
              ))}
            </Box>
          </Box>

          <Box sx={{ position: "relative", minWidth: 0 }}>
            <LandingHeroDemo />
          </Box>
        </Box>
      </Box>

      <Box
        component="section"
        id="how-it-works"
        aria-labelledby="how-it-works-title"
        sx={{ position: "relative", py: { xs: 7, md: 9 } }}
      >
        <Box sx={{ ...containerSx }}>
          <Box sx={{ maxWidth: 700, mx: "auto", textAlign: "center" }}>
            <Box component="span" sx={clayLabelSx}>
              <Terminal size={15} aria-hidden="true" />
              How it works
            </Box>
            <Typography
              component="h2"
              id="how-it-works-title"
              sx={{
                mt: 2.5,
                fontFamily: LANDING_DISPLAY_FONT,
                fontSize: { xs: "2.3rem", sm: "3rem" },
                fontWeight: 700,
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
                color: "landing.ink",
                textWrap: "balance",
              }}
            >
              Read, run, submit, repeat.
            </Typography>
            <Typography
              component="p"
              sx={{
                mt: 2,
                mx: "auto",
                maxWidth: 580,
                fontSize: { xs: "0.975rem", sm: "1.0625rem" },
                lineHeight: 1.7,
                color: "landing.inkSoft",
              }}
            >
              Three small steps, one satisfying loop. Every lesson keeps you
              writing real Rust and seeing it work.
            </Typography>
          </Box>

          <Box
            sx={{
              mt: { xs: 5, md: 6.5 },
              display: "grid",
              gap: { xs: 3, md: 3, lg: 4 },
              gridTemplateColumns: {
                xs: "minmax(0, 1fr)",
                md: "repeat(3, minmax(0, 1fr))",
              },
              alignItems: "stretch",
              px: { md: 0.5 },
            }}
          >
            {STEPS.map((step) => (
              <ClayCard
                key={step.step}
                tone={step.tone}
                step={step.step}
                icon={step.icon}
                title={step.title}
                description={step.description}
                tilt={step.tilt}
              />
            ))}
          </Box>
        </Box>
      </Box>

      <Box
        component="section"
        aria-labelledby="start-learning-title"
        sx={{ position: "relative" }}
      >
        <Box sx={containerSx}>
          <Box
            sx={(theme) => ({
              ...claySurfaceStyle(theme, "peach"),
              overflow: "hidden",
              borderRadius: { xs: "32px", md: "40px" },
              px: { xs: 3, sm: 5, lg: 6 },
              py: { xs: 4.5, md: 6 },
              display: "grid",
              gridTemplateColumns: {
                xs: "minmax(0, 1fr)",
                md: "minmax(0, 1fr) auto",
              },
              alignItems: "center",
              gap: { xs: 4, md: 6 },
            })}
          >
            <Box
              aria-hidden="true"
              sx={{
                position: "absolute",
                top: -92,
                right: -46,
                width: 210,
                height: 210,
                borderRadius: "50%",
                backgroundColor: (theme) =>
                  alpha(theme.palette.landing.surface, 0.4),
              }}
            />
            <Box
              aria-hidden="true"
              sx={{
                position: "absolute",
                bottom: -56,
                left: "38%",
                width: 132,
                height: 132,
                borderRadius: "42% 58% 55% 45% / 48% 42% 58% 52%",
                backgroundColor: (theme) =>
                  alpha(theme.palette.landing.butter, 0.34),
                transform: "rotate(18deg)",
              }}
            />

            <Box sx={{ position: "relative", minWidth: 0 }}>
              <Box component="span" sx={clayLabelSx}>
                <BookOpen size={15} aria-hidden="true" />
                Structured curriculum
              </Box>
              <Typography
                component="h2"
                id="start-learning-title"
                sx={{
                  mt: 2.25,
                  fontFamily: LANDING_DISPLAY_FONT,
                  fontSize: { xs: "2rem", sm: "2.6rem" },
                  fontWeight: 700,
                  lineHeight: 1.08,
                  letterSpacing: "-0.02em",
                  color: "landing.ink",
                  textWrap: "balance",
                }}
              >
                Start with Rust fundamentals.
              </Typography>
              <Typography
                component="p"
                sx={{
                  mt: 1.75,
                  maxWidth: 580,
                  fontSize: "0.975rem",
                  lineHeight: 1.7,
                  color: "landing.inkSoft",
                }}
              >
                Preview the published courses and the lessons inside them before
                you create an account. When you&apos;re ready, your first Rust
                program is one click away.
              </Typography>
            </Box>

            <Box
              sx={{
                position: "relative",
                display: "flex",
                flexDirection: { xs: "column", sm: "row", md: "column" },
                alignItems: { xs: "stretch", sm: "flex-start", md: "stretch" },
                gap: 2,
                minWidth: { md: 260 },
              }}
            >
              <ButtonLink href="/register" size="lg" sx={clayButtonSx()}>
                Start learning
                <ArrowRight size={18} aria-hidden="true" />
              </ButtonLink>
              <ButtonLink
                href="/syllabus"
                variant="outline"
                size="lg"
                sx={clayButtonSx({ secondary: true })}
              >
                Browse the syllabus
              </ButtonLink>
              <Typography
                component="p"
                sx={{
                  fontSize: "0.8125rem",
                  color: "landing.inkSoft",
                  textAlign: { xs: "left", md: "center" },
                }}
              >
                Already learning?{" "}
                <AppLink href="/login" underline="hover" sx={signInLinkSx}>
                  Sign in
                </AppLink>
                .
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
