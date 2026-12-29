import { alpha } from "@mui/material/styles";
import type { SxProps, Theme } from "@mui/material/styles";

type ClayStyle = Extract<SxProps<Theme>, (theme: Theme) => unknown>;
type ClayStyleObject = ReturnType<ClayStyle>;

export const LANDING_DISPLAY_FONT =
  "var(--font-fredoka), var(--font-geist-sans), sans-serif";
export const LANDING_MONO_FONT =
  "var(--font-geist-mono), ui-monospace, monospace";

export type ClayTone =
  | "surface"
  | "peach"
  | "butter"
  | "coral"
  | "mint"
  | "sky";

function clayToneColor(theme: Theme, tone: ClayTone): string {
  const landing = theme.palette.landing;

  switch (tone) {
    case "peach":
      return alpha(landing.orange, 0.26);
    case "butter":
      return alpha(landing.butter, 0.34);
    case "coral":
      return alpha(landing.coral, 0.26);
    case "mint":
      return alpha(landing.mint, 0.3);
    case "sky":
      return alpha(landing.sky, 0.32);
    case "surface":
    default:
      return landing.surface;
  }
}

/**
 * Puffy clay surface: a top-left inset highlight, a warm bottom-right inset
 * shade, a soft offset block shadow, and a wide ambient shadow underneath.
 * `depth` scales the outer shadows so prominent panels can sit higher.
 */
export function claySurfaceStyle(
  theme: Theme,
  tone: ClayTone = "surface",
  depth = 1,
): ClayStyleObject {
  const landing = theme.palette.landing;

  return {
    position: "relative",
    backgroundColor: clayToneColor(theme, tone),
    border: `2px solid ${alpha(landing.surface, 0.82)}`,
    boxShadow: [
      `inset 7px 7px 14px ${alpha(landing.surface, 0.9)}`,
      `inset -8px -8px 16px ${alpha(landing.tangerineDark, 0.12)}`,
      `${10 * depth}px ${12 * depth}px 0 ${alpha(landing.ink, 0.07)}`,
      `0 ${30 * depth}px ${46 * depth}px -${24 * depth}px ${alpha(landing.ink, 0.4)}`,
    ].join(", "),
  };
}

export function claySurface(
  tone: ClayTone = "surface",
  depth = 1,
): ClayStyle {
  return (theme) => claySurfaceStyle(theme, tone, depth);
}

export function clayButtonSx({
  secondary = false,
  compact = false,
}: { secondary?: boolean; compact?: boolean } = {}): ClayStyle {
  return (theme) => {
    const landing = theme.palette.landing;
    const background = secondary ? landing.surface : landing.tangerine;
    const hoverBackground = secondary
      ? alpha(landing.butter, 0.24)
      : landing.tangerineDark;
    const textColor = secondary ? landing.ink : landing.surface;
    const edge = secondary
      ? alpha(landing.outline, 0.95)
      : alpha(landing.tangerineDark, 0.72);
    const topHighlight = alpha(landing.surface, secondary ? 0.95 : 0.32);
    const insetShade = secondary
      ? alpha(landing.tangerineDark, 0.08)
      : alpha(landing.ink, 0.2);
    const liftShadow = `0 7px 0 ${edge}, 0 18px 24px -14px ${alpha(
      landing.ink,
      secondary ? 0.28 : 0.5,
    )}`;
    const hoverShadow = `0 9px 0 ${edge}, 0 22px 28px -14px ${alpha(
      landing.ink,
      secondary ? 0.3 : 0.52,
    )}`;
    const pressedShadow = `0 3px 0 ${edge}, 0 10px 16px -12px ${alpha(
      landing.ink,
      0.42,
    )}`;

    return {
      minHeight: compact ? 46 : 50,
      px: compact ? 2.75 : 3.25,
      py: compact ? 1.25 : 1.5,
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
        outline: `3px solid ${landing.tangerineDark}`,
        outlineOffset: 5,
      },
      "&.Mui-disabled": {
        color: textColor,
        backgroundColor: background,
        opacity: 0.8,
        transform: "none",
      },
    };
  };
}

export const clayBadgeSx: ClayStyle = (theme) => {
  const landing = theme.palette.landing;
  return {
    height: "auto",
    maxWidth: "100%",
    borderRadius: "999px",
    backgroundColor: landing.surface,
    color: landing.tangerineDark,
    border: `2px solid ${alpha(landing.outline, 0.85)}`,
    boxShadow: [
      `inset 2px 2px 5px ${alpha(landing.surface, 0.95)}`,
      `inset -2px -2px 5px ${alpha(landing.tangerineDark, 0.08)}`,
      `4px 5px 0 ${alpha(landing.ink, 0.07)}`,
    ].join(", "),
    fontSize: "0.8125rem",
    fontWeight: 700,
    letterSpacing: 0,
    "& .MuiChip-label": {
      px: 1.75,
      py: 0.85,
      display: "inline-flex",
      alignItems: "center",
      gap: 0.75,
      overflow: "visible",
      textOverflow: "clip",
      whiteSpace: "normal",
    },
  };
};

export const clayLabelSx: ClayStyle = (theme) => {
  const landing = theme.palette.landing;
  return {
    display: "inline-flex",
    alignItems: "center",
    gap: 0.75,
    borderRadius: "999px",
    px: 1.75,
    py: 0.75,
    backgroundColor: alpha(landing.surface, 0.86),
    color: landing.tangerineDark,
    fontSize: "0.75rem",
    fontWeight: 700,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    boxShadow: [
      `inset 2px 2px 4px ${alpha(landing.surface, 0.95)}`,
      `inset -2px -2px 5px ${alpha(landing.tangerineDark, 0.08)}`,
      `4px 5px 0 ${alpha(landing.ink, 0.07)}`,
    ].join(", "),
  };
};
