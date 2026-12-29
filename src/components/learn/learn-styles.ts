import type { SxProps, Theme } from "@mui/material/styles";

type ClayStyle = Extract<SxProps<Theme>, (theme: Theme) => unknown>;
type ClayStyleObject = ReturnType<ClayStyle>;

export const LEARN_DISPLAY_FONT =
  "var(--font-fredoka), var(--font-geist-sans), sans-serif";

export type LearnClayTone =
  | "surface"
  | "peach"
  | "butter"
  | "coral"
  | "mint"
  | "sky";

export function learnToken(name: string): string {
  return `var(--landing-${name})`;
}

export function learnMix(name: string, percentage: number): string {
  return `color-mix(in srgb, var(--landing-${name}) ${percentage}%, transparent)`;
}

const token = learnToken;
const mix = learnMix;

const TONE_BACKGROUND: Record<LearnClayTone, string> = {
  surface: token("surface"),
  peach: mix("orange", 26),
  butter: mix("butter", 34),
  coral: mix("coral", 26),
  mint: mix("mint", 30),
  sky: mix("sky", 32),
};

/**
 * Server-safe clay surface built from the landing CSS custom properties.
 * Mirrors `claySurfaceStyle` in `src/components/landing/landing-styles.ts`
 * without theme callbacks, so Server Components can pass it to MUI `sx`.
 */
export function learnClaySurface(
  tone: LearnClayTone = "surface",
  depth = 1,
): ClayStyleObject {
  return {
    position: "relative",
    backgroundColor: TONE_BACKGROUND[tone],
    border: `2px solid ${mix("surface", 82)}`,
    boxShadow: [
      `inset 7px 7px 14px ${mix("surface", 90)}`,
      `inset -8px -8px 16px ${mix("tangerine-dark", 12)}`,
      `${10 * depth}px ${12 * depth}px 0 ${mix("ink", 7)}`,
      `0 ${30 * depth}px ${46 * depth}px -${24 * depth}px ${mix("ink", 40)}`,
    ].join(", "),
  };
}

/** Mirrors the landing clay button without theme callbacks. */
export function learnClayButton({
  secondary = false,
  compact = true,
}: { secondary?: boolean; compact?: boolean } = {}): ClayStyleObject {
  const background = secondary ? token("surface") : token("tangerine");
  const hoverBackground = secondary
    ? mix("butter", 24)
    : token("tangerine-dark");
  const textColor = secondary ? token("ink") : token("surface");
  const edge = secondary ? mix("outline", 95) : mix("tangerine-dark", 72);
  const topHighlight = mix("surface", secondary ? 95 : 32);
  const insetShade = secondary
    ? mix("tangerine-dark", 8)
    : mix("ink", 20);
  const liftShadow = `0 7px 0 ${edge}, 0 18px 24px -14px ${mix(
    "ink",
    secondary ? 28 : 50,
  )}`;
  const hoverShadow = `0 9px 0 ${edge}, 0 22px 28px -14px ${mix(
    "ink",
    secondary ? 30 : 52,
  )}`;
  const pressedShadow = `0 3px 0 ${edge}, 0 10px 16px -12px ${mix("ink", 42)}`;

  return {
    minHeight: compact ? 42 : 50,
    px: compact ? 2.25 : 3.25,
    py: compact ? 1 : 1.5,
    border: 0,
    borderRadius: "999px",
    color: textColor,
    fontWeight: 700,
    backgroundColor: background,
    boxShadow: [
      `inset 0 3px 0 ${topHighlight}`,
      `inset 0 -4px 0 ${insetShade}`,
      liftShadow,
    ].join(", "),
    transition:
      "transform 180ms ease, box-shadow 180ms ease, background-color 180ms ease",
    "& svg": { width: 18, height: 18 },
    "&:hover": {
      backgroundColor: hoverBackground,
      transform: "translateY(-2px)",
      boxShadow: [
        `inset 0 3px 0 ${topHighlight}`,
        `inset 0 -4px 0 ${insetShade}`,
        hoverShadow,
      ].join(", "),
    },
    "&:active": {
      transform: "translateY(3px)",
      boxShadow: [
        `inset 0 2px 0 ${topHighlight}`,
        `inset 0 -2px 0 ${insetShade}`,
        pressedShadow,
      ].join(", "),
    },
    "&.Mui-focusVisible": {
      outline: `3px solid ${token("tangerine-dark")}`,
      outlineOffset: 5,
    },
  };
}

export const learnClayLabel: ClayStyleObject = {
  display: "inline-flex",
  alignItems: "center",
  gap: 0.75,
  borderRadius: "999px",
  px: 1.75,
  py: 0.75,
  backgroundColor: mix("surface", 86),
  color: token("tangerine-dark"),
  fontSize: "0.75rem",
  fontWeight: 700,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  boxShadow: [
    `inset 2px 2px 4px ${mix("surface", 95)}`,
    `inset -2px -2px 5px ${mix("tangerine-dark", 8)}`,
    `4px 5px 0 ${mix("ink", 7)}`,
  ].join(", "),
};

export const learnClayBadge: ClayStyleObject = {
  height: "auto",
  backgroundColor: token("surface"),
  color: token("ink"),
  border: `2px solid ${mix("outline", 85)}`,
  fontWeight: 600,
  boxShadow: [
    `inset 2px 2px 5px ${mix("surface", 95)}`,
    `inset -2px -2px 5px ${mix("tangerine-dark", 8)}`,
    `4px 5px 0 ${mix("ink", 7)}`,
  ].join(", "),
  "& .MuiChip-label": { px: 1.5, py: 0.75 },
};

export const learnFieldSx: ClayStyleObject = {
  borderRadius: "999px",
  backgroundColor: token("surface"),
  color: token("ink"),
  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: mix("outline", 95),
    borderWidth: 2,
  },
  "&:hover .MuiOutlinedInput-notchedOutline": {
    borderColor: mix("orange", 60),
  },
  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: token("tangerine-dark"),
    borderWidth: 2,
  },
};

export const learnSelectFieldSx: ClayStyleObject = {
  ...learnFieldSx,
  border: `2px solid ${mix("outline", 95)}`,
  "&::before": { display: "none" },
  "&::after": { display: "none" },
  "&:hover": { borderColor: mix("orange", 60) },
  "&:focus-within": { borderColor: token("tangerine-dark") },
  "& .MuiNativeSelect-select": {
    py: 1.25,
    pl: 2,
    pr: 4,
    backgroundColor: "transparent",
    color: token("ink"),
  },
  "& .MuiNativeSelect-icon": {
    right: 12,
    color: token("ink-soft"),
  },
  "& .MuiOutlinedInput-notchedOutline": { display: "none" },
};

export const learnFieldLabelSx: ClayStyleObject = {
  mb: 0.75,
  display: "block",
  fontSize: "0.78rem",
  fontWeight: 700,
  letterSpacing: "0.04em",
  textTransform: "uppercase",
  color: token("ink-soft"),
};

export const learnIconTile: ClayStyleObject = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
  width: 46,
  height: 46,
  borderRadius: "16px",
  color: token("ink"),
  backgroundColor: mix("surface", 78),
  boxShadow: [
    `inset 3px 3px 7px ${mix("surface", 95)}`,
    `inset -4px -4px 8px ${mix("tangerine-dark", 10)}`,
    `4px 5px 0 ${mix("ink", 8)}`,
  ].join(", "),
};
