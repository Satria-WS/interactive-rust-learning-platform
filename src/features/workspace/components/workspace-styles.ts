import {
  learnMix,
  learnToken,
  type LearnClayTone,
} from "@/components/learn/learn-styles";

const token = learnToken;
const mix = learnMix;

const SURFACE_BACKGROUND: Record<LearnClayTone, string> = {
  surface: token("surface"),
  peach: mix("orange", 24),
  butter: mix("butter", 30),
  coral: mix("coral", 24),
  mint: mix("mint", 28),
  sky: mix("sky", 30),
};

/**
 * Compact clay panel for the fixed-height workspace panes. Mirrors
 * `learnClaySurface` with a shallower drop offset so panels stay legible
 * inside resizable split panes.
 */
export function workspaceClaySurface(tone: LearnClayTone = "surface") {
  return {
    position: "relative" as const,
    backgroundColor: SURFACE_BACKGROUND[tone],
    border: `2px solid ${mix("surface", 82)}`,
    boxShadow: [
      `inset 5px 5px 10px ${mix("surface", 92)}`,
      `inset -6px -6px 12px ${mix("tangerine-dark", 10)}`,
      `0 5px 0 ${mix("ink", 7)}`,
      `0 16px 24px -18px ${mix("ink", 38)}`,
    ].join(", "),
  };
}

/** Compact clay button sized for workspace toolbars and headers. */
export function workspaceClayButton({
  secondary = false,
  icon = false,
}: {
  secondary?: boolean;
  icon?: boolean;
} = {}) {
  const background = secondary ? token("surface") : token("tangerine");
  const hoverBackground = secondary ? mix("butter", 24) : token("tangerine-dark");
  const textColor = secondary ? token("ink") : token("surface");
  const edge = secondary ? mix("outline", 95) : mix("tangerine-dark", 72);
  const topHighlight = mix("surface", secondary ? 95 : 32);
  const insetShade = secondary ? mix("tangerine-dark", 8) : mix("ink", 20);

  return {
    minHeight: 36,
    ...(icon
      ? { minWidth: 36, width: 36, height: 36, p: 0 }
      : { px: 1.75, py: 0.75 }),
    gap: 0.75,
    border: 0,
    borderRadius: "999px",
    color: textColor,
    fontWeight: 700,
    fontSize: "0.8125rem",
    lineHeight: 1.2,
    backgroundColor: background,
    boxShadow: [
      `inset 0 2px 0 ${topHighlight}`,
      `inset 0 -3px 0 ${insetShade}`,
      `0 4px 0 ${edge}`,
      `0 10px 14px -10px ${mix("ink", secondary ? 28 : 50)}`,
    ].join(", "),
    transition:
      "transform 180ms ease, box-shadow 180ms ease, background-color 180ms ease",
    "& svg": { width: 15, height: 15, flexShrink: 0 },
    "&:hover": {
      backgroundColor: hoverBackground,
      transform: "translateY(-1px)",
      boxShadow: [
        `inset 0 2px 0 ${topHighlight}`,
        `inset 0 -3px 0 ${insetShade}`,
        `0 5px 0 ${edge}`,
        `0 13px 16px -10px ${mix("ink", secondary ? 30 : 52)}`,
      ].join(", "),
    },
    "&:active": {
      transform: "translateY(2px)",
      boxShadow: [
        `inset 0 2px 0 ${topHighlight}`,
        `inset 0 -2px 0 ${insetShade}`,
        `0 2px 0 ${edge}`,
      ].join(", "),
    },
    "&.Mui-focusVisible": {
      outline: `3px solid ${token("tangerine-dark")}`,
      outlineOffset: 3,
    },
    "&.Mui-disabled": {
      backgroundColor: background,
      color: textColor,
      opacity: 0.5,
      boxShadow: "none",
      transform: "none",
    },
  };
}

export function workspaceClayBadge(tone: LearnClayTone = "surface") {
  return {
    height: "auto",
    backgroundColor: SURFACE_BACKGROUND[tone],
    color: token("ink"),
    border: `2px solid ${mix("outline", 82)}`,
    fontWeight: 700,
    boxShadow: [
      `inset 2px 2px 4px ${mix("surface", 95)}`,
      `inset -2px -2px 4px ${mix("tangerine-dark", 8)}`,
      `2px 3px 0 ${mix("ink", 7)}`,
    ].join(", "),
    "& .MuiChip-label": { px: 1.25, py: 0.5, fontSize: "0.75rem" },
  };
}

/** Inset cream list/panel used inside clay cards. */
export const workspaceClayInset = {
  borderRadius: "16px",
  backgroundColor: token("surface"),
  border: `2px solid ${mix("outline", 72)}`,
  boxShadow: [
    `inset 2px 2px 5px ${mix("surface", 92)}`,
    `inset -2px -2px 4px ${mix("tangerine-dark", 6)}`,
  ].join(", "),
};

export const workspaceFocusSx = {
  "&:focus-visible": {
    outline: `3px solid ${token("tangerine-dark")}`,
    outlineOffset: 3,
  },
};
