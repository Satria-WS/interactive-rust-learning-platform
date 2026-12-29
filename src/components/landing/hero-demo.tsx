"use client";

import { useEffect, useState } from "react";

import Box from "@mui/material/Box";
import { alpha } from "@mui/material/styles";
import {
  CheckCircle2,
  Code2,
  Flame,
  LoaderCircle,
  Play,
  RotateCcw,
  Terminal,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  LANDING_MONO_FONT,
  clayButtonSx,
  claySurfaceStyle,
} from "./landing-styles";

type DemoStatus = "idle" | "running" | "done";

type CodeToken = { text: string; color?: string };

const CODE_LINES: CodeToken[][] = [
  [
    { text: "fn", color: "landing.butter" },
    { text: " " },
    { text: "main", color: "landing.sky" },
    { text: "() {" },
  ],
  [
    { text: "    " },
    { text: "let", color: "landing.coral" },
    { text: " language = " },
    { text: '"Rust"', color: "landing.mint" },
    { text: ";" },
  ],
  [
    { text: "    " },
    { text: "println!", color: "landing.sky" },
    { text: "(" },
    { text: '"Hello, {language}!"', color: "landing.mint" },
    { text: ");" },
  ],
  [{ text: "}" }],
];

const TEST_CHECKS = ["Prints the greeting", "Uses a format string"];

const RUN_DELAY_MS = 850;
const REDUCED_MOTION_DELAY_MS = 80;

export function LandingHeroDemo() {
  const [status, setStatus] = useState<DemoStatus>("idle");

  useEffect(() => {
    if (status !== "running") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const timer = window.setTimeout(
      () => setStatus("done"),
      prefersReducedMotion ? REDUCED_MOTION_DELAY_MS : RUN_DELAY_MS,
    );

    return () => window.clearTimeout(timer);
  }, [status]);

  const runLabel =
    status === "running"
      ? "Running…"
      : status === "done"
        ? "Run again"
        : "Run tests";

  return (
    <Box sx={{ position: "relative", pt: 2.5 }}>
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          top: 34,
          right: { xs: -28, sm: -34 },
          width: 124,
          height: 124,
          borderRadius: "50%",
          backgroundColor: (theme) => alpha(theme.palette.landing.coral, 0.34),
        }}
      />
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          bottom: 16,
          left: { xs: -28, sm: -42 },
          width: 96,
          height: 96,
          borderRadius: "36% 64% 55% 45% / 48% 42% 58% 52%",
          backgroundColor: (theme) => alpha(theme.palette.landing.sky, 0.46),
          transform: "rotate(-16deg)",
        }}
      />

      <Box
        sx={{
          position: "absolute",
          zIndex: 2,
          top: -2,
          right: { xs: 10, sm: 20 },
          display: "inline-flex",
          alignItems: "center",
          gap: 0.5,
          px: 1.5,
          py: 0.75,
          borderRadius: "999px",
          backgroundColor: (theme) =>
            status === "done"
              ? theme.palette.landing.butter
              : theme.palette.landing.surface,
          color: "landing.ink",
          fontSize: "0.78rem",
          fontWeight: 700,
          lineHeight: 1,
          boxShadow: (theme) =>
            [
              `inset 2px 2px 3px ${alpha(theme.palette.landing.surface, 0.65)}`,
              `inset -2px -3px 4px ${alpha(theme.palette.landing.tangerineDark, 0.14)}`,
              `0 5px 0 ${alpha(theme.palette.landing.ink, 0.12)}`,
            ].join(", "),
          transform:
            status === "done"
              ? "rotate(5deg) scale(1.05)"
              : "rotate(3deg) scale(1)",
          transition:
            "transform 220ms ease, background-color 220ms ease",
        }}
      >
        <Flame size={15} strokeWidth={2.5} aria-hidden="true" />
        +10 XP
      </Box>

      <Box
        sx={(theme) => ({
          ...claySurfaceStyle(theme, "surface"),
          zIndex: 1,
          borderRadius: { xs: "32px", sm: "36px" },
          p: { xs: 1.5, sm: 2.25 },
        })}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1.5,
            px: 1,
            pb: 1.75,
            pt: 0.5,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            {["landing.coral", "landing.butter", "landing.mint"].map((color) => (
              <Box
                key={color}
                component="span"
                aria-hidden="true"
                sx={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  backgroundColor: color,
                  boxShadow: (theme) =>
                    `inset 1px 1px 2px ${alpha(theme.palette.landing.surface, 0.7)}, 1px 2px 0 ${alpha(theme.palette.landing.ink, 0.14)}`,
                }}
              />
            ))}
          </Box>
          <Box
            component="span"
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 0.75,
              px: 1.25,
              py: 0.5,
              borderRadius: "999px",
              backgroundColor: (theme) =>
                alpha(theme.palette.landing.ink, 0.06),
              color: "landing.inkSoft",
              fontFamily: LANDING_MONO_FONT,
              fontSize: "0.72rem",
              fontWeight: 600,
              lineHeight: 1.2,
            }}
          >
            <Terminal size={13} aria-hidden="true" />
            hello.rs
          </Box>
        </Box>

        <Box
          sx={{
            overflow: "hidden",
            borderRadius: { xs: "22px", sm: "26px" },
            backgroundColor: "landing.ink",
            color: "landing.surface",
            boxShadow: (theme) =>
              `inset 0 3px 0 ${alpha(theme.palette.landing.ink, 0.5)}, inset 0 -2px 0 ${alpha(theme.palette.landing.ink, 0.35)}`,
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              columnGap: 0.75,
              rowGap: 0.25,
              px: { xs: 2, sm: 2.5 },
              pt: 2,
              color: (theme) => alpha(theme.palette.landing.surface, 0.62),
              fontSize: "0.68rem",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            <Code2 size={13} aria-hidden="true" />
            Lesson preview
            <Box
              component="span"
              sx={{
                color: (theme) => alpha(theme.palette.landing.butter, 0.95),
                fontWeight: 500,
                letterSpacing: "0.02em",
                textTransform: "none",
              }}
            >
              · simulated run
            </Box>
          </Box>

          <Box
            component="pre"
            sx={{
              m: 0,
              px: { xs: 2, sm: 2.5 },
              py: 1.75,
              overflowX: "auto",
              fontFamily: LANDING_MONO_FONT,
              fontSize: {
                xs: "0.78rem",
                sm: "0.85rem",
                md: "0.7rem",
                lg: "0.85rem",
              },
              lineHeight: 1.85,
              color: "landing.canvas",
            }}
          >
            <Box component="code" sx={{ fontFamily: "inherit" }}>
              {CODE_LINES.map((line, lineIndex) => (
                <Box component="span" key={lineIndex}>
                  {line.map((token, tokenIndex) => (
                    <Box
                      component="span"
                      key={tokenIndex}
                      sx={token.color ? { color: token.color } : undefined}
                    >
                      {token.text}
                    </Box>
                  ))}
                  {lineIndex < CODE_LINES.length - 1 ? "\n" : null}
                </Box>
              ))}
            </Box>
          </Box>

          <Box
            sx={{
              borderTop: (theme) =>
                `1px solid ${alpha(theme.palette.landing.surface, 0.12)}`,
              backgroundColor: (theme) =>
                alpha(theme.palette.landing.canvas, 0.06),
              px: { xs: 2, sm: 2.5 },
              py: 1.75,
              minHeight: 108,
              fontFamily: LANDING_MONO_FONT,
              fontSize: "0.78rem",
              lineHeight: 1.6,
            }}
          >
            <Box
              role="status"
              aria-live="polite"
              aria-atomic="true"
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                fontWeight: 600,
                color:
                  status === "done"
                    ? "landing.mint"
                    : status === "running"
                      ? "landing.butter"
                      : "landing.canvas",
              }}
            >
              {status === "idle" ? (
                <Play size={14} aria-hidden="true" />
              ) : status === "running" ? (
                <LoaderCircle
                  size={15}
                  aria-hidden="true"
                  style={{ animation: "spin 900ms linear infinite" }}
                />
              ) : (
                <CheckCircle2 size={15} aria-hidden="true" />
              )}
              {status === "idle"
                ? "Ready when you are"
                : status === "running"
                  ? "Compiling hello.rs…"
                  : "2 / 2 tests passed"}
            </Box>

            {status === "done" ? (
              <Box sx={{ mt: 1.25 }}>
                <Box
                  component="p"
                  sx={{ m: 0, color: "landing.mint", fontWeight: 600 }}
                >
                  Hello, Rust!
                </Box>
                <Box
                  sx={{
                    display: "grid",
                    gap: 0.5,
                    mt: 1,
                    color: (theme) =>
                      alpha(theme.palette.landing.surface, 0.78),
                  }}
                >
                  {TEST_CHECKS.map((check) => (
                    <Box
                      key={check}
                      sx={{ display: "flex", alignItems: "center", gap: 0.75 }}
                    >
                      <CheckCircle2
                        size={13}
                        aria-hidden="true"
                        style={{ color: "var(--mui-palette-landing-mint)" }}
                      />
                      {check}
                    </Box>
                  ))}
                </Box>
              </Box>
            ) : null}
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: 1.5,
            px: 1,
            pt: 2.25,
            pb: 0.5,
          }}
        >
          <Button
            type="button"
            onClick={() => setStatus("running")}
            disabled={status === "running"}
            sx={clayButtonSx({ compact: true })}
          >
            {status === "running" ? (
              <LoaderCircle
                size={18}
                aria-hidden="true"
                style={{ animation: "spin 900ms linear infinite" }}
              />
            ) : status === "done" ? (
              <RotateCcw size={18} aria-hidden="true" />
            ) : (
              <Play size={18} aria-hidden="true" />
            )}
            {runLabel}
          </Button>

          {status === "done" ? (
            <Button
              type="button"
              variant="ghost"
              aria-label="Reset preview"
              onClick={() => setStatus("idle")}
              sx={{
                minHeight: 44,
                px: 2,
                borderRadius: "999px",
                color: "landing.inkSoft",
                fontWeight: 600,
                "& svg": { width: 16, height: 16 },
                "&:hover": {
                  backgroundColor: (theme) =>
                    alpha(theme.palette.landing.butter, 0.28),
                  color: "landing.ink",
                },
              }}
            >
              <RotateCcw size={16} aria-hidden="true" />
              Reset
            </Button>
          ) : null}
        </Box>
      </Box>
    </Box>
  );
}
