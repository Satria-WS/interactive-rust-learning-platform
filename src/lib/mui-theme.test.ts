import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import theme from "./mui-theme";

/**
 * Design-token parity: theme colors must match the CSS custom properties
 * declared in src/app/globals.css `:root`. If one side drifts, this test
 * fails.
 */
function cssTokens(): Record<string, string> {
  const css = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");
  const rootBlock = css.match(/:root\s*\{([\s\S]*?)\}/);
  expect(rootBlock, "globals.css :root block not found").not.toBeNull();
  const tokens: Record<string, string> = {};
  for (const match of rootBlock![1].matchAll(/--([\w-]+):\s*([^;]+);/g)) {
    tokens[`--${match[1]}`] = match[2].trim();
  }
  return tokens;
}

describe("mui-theme breakpoints", () => {
  it("matches Tailwind defaults so responsive rules line up", () => {
    expect(theme.breakpoints.values).toEqual({
      xs: 0,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
    });
  });
});

describe("mui-theme palette token parity with globals.css", () => {
  const tokens = cssTokens();
  const palette = theme.palette;

  it.each([
    ["--background", palette.background.default],
    ["--foreground", palette.text.primary],
    ["--surface", palette.background.paper],
    ["--surface-muted", palette.surfaceMuted],
    ["--border", palette.divider],
    ["--muted-foreground", palette.text.secondary],
    ["--brand", palette.primary.main],
    ["--brand-hover", palette.brandHover],
    ["--brand-foreground", palette.primary.contrastText],
    ["--brand-soft", palette.brandSoft],
    ["--success", palette.success.main],
    ["--success-soft", palette.successSoft],
    ["--warning", palette.warning.main],
    ["--warning-soft", palette.warningSoft],
    ["--danger", palette.error.main],
    ["--danger-soft", palette.dangerSoft],
    ["--info", palette.info.main],
    ["--info-soft", palette.infoSoft],
  ])("%s matches the theme palette", (token, value) => {
    expect(tokens[token]).toBe(value);
  });

  it("exposes terminal tokens used by the workspace terminal", () => {
    expect(palette.terminal).toEqual({
      green: "#4ade80",
      red: "#f87171",
      background: "#09090b",
      border: "#27272a",
    });
  });

  it("exposes auth dark-panel tokens", () => {
    expect(palette.auth).toEqual({
      background: "#09090b",
      surface: "#18181b",
      border: "#27272a",
      accent: "#fdba74",
      accentSoft: "#fed7aa",
    });
  });

  it.each([
    ["--landing-canvas", palette.landing.canvas],
    ["--landing-surface", palette.landing.surface],
    ["--landing-ink", palette.landing.ink],
    ["--landing-ink-soft", palette.landing.inkSoft],
    ["--landing-tangerine", palette.landing.tangerine],
    ["--landing-tangerine-dark", palette.landing.tangerineDark],
    ["--landing-orange", palette.landing.orange],
    ["--landing-butter", palette.landing.butter],
    ["--landing-mint", palette.landing.mint],
    ["--landing-sky", palette.landing.sky],
    ["--landing-coral", palette.landing.coral],
    ["--landing-outline", palette.landing.outline],
  ])("%s matches the landing palette", (token, value) => {
    expect(tokens[token]).toBe(value);
  });
});

describe("mui-theme typography", () => {
  it("uses the Geist next/font CSS variables", () => {
    expect(theme.typography.fontFamily).toContain("var(--font-geist-sans)");
    expect(theme.fontFamilyMono).toContain("var(--font-geist-mono)");
  });

  it("maps heading variants to the current Tailwind text sizes", () => {
    expect(theme.typography.h1.fontSize).toBe("2.25rem");
    expect(theme.typography.h2.fontSize).toBe("1.875rem");
    expect(theme.typography.h3.fontSize).toBe("1.5rem");
    expect(theme.typography.h4.fontSize).toBe("1.25rem");
    expect(theme.typography.h5.fontSize).toBe("1.125rem");
    expect(theme.typography.h6.fontSize).toBe("1rem");
  });

  it("maps body variants to the current Tailwind text sizes", () => {
    expect(theme.typography.body1.fontSize).toBe("1rem");
    expect(theme.typography.body2.fontSize).toBe("0.875rem");
    expect(theme.typography.caption.fontSize).toBe("0.75rem");
  });

  it("uses sentence-case buttons and semibold weight", () => {
    expect(theme.typography.button.textTransform).toBe("none");
    expect(theme.typography.button.fontWeight).toBe(600);
    expect(theme.typography.button.fontSize).toBe("0.875rem");
  });
});

describe("mui-theme component defaults (buttons, inputs, labels)", () => {
  const components = theme.components!;

  it("disables ripple on all ButtonBase components", () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    expect((components.MuiButtonBase as any)?.defaultProps?.disableRipple).toBe(true);
  });

  it("renders buttons without uppercase text or elevation", () => {
    const root = components.MuiButton?.styleOverrides?.root as
      | Record<string, unknown>
      | undefined;
    expect(root?.textTransform).toBe("none");
    expect(root?.boxShadow).toBe("none");
    expect(root?.fontWeight).toBe(600);
  });

  it("maps button sizes to the current Tailwind height/padding scale", () => {
    const overrides = components.MuiButton?.styleOverrides as
      | Record<string, Record<string, unknown>>
      | undefined;
    expect(overrides?.sizeMedium?.padding).toBe("8px 16px");
    expect(overrides?.sizeSmall?.padding).toBe("4px 12px");
    expect(overrides?.sizeSmall?.fontSize).toBe("0.75rem");
    expect(overrides?.sizeLarge?.padding).toBe("10px 32px");
  });

  function buttonVariant(props: Record<string, string>):
    | Record<string, unknown>
    | undefined {
    const variants = components.MuiButton?.variants as
      | Array<{ props: Record<string, string>; style: Record<string, unknown> }>
      | undefined;
    return variants?.find((v) =>
      Object.entries(props).every(([k, val]) => v.props[k] === val),
    )?.style;
  }

  it("uses brand colors for the primary contained button and its hover", () => {
    const containedPrimary = buttonVariant({ variant: "contained", color: "primary" });
    expect(containedPrimary?.backgroundColor).toBe("#c2410c");
    const hover = containedPrimary?.["&:hover"] as
      | Record<string, unknown>
      | undefined;
    expect(hover?.backgroundColor).toBe("#9a3412");
  });

  it("gives outlined buttons the current border and muted hover surface", () => {
    const outlined = buttonVariant({ variant: "outlined" });
    expect(outlined?.borderColor).toBe("#e4e4e7");
    expect(outlined?.backgroundColor).toBe("#ffffff");
  });

  it("uses compact 8px/12px density for outlined inputs", () => {
    const input = components.MuiOutlinedInput?.styleOverrides?.input as
      | Record<string, unknown>
      | undefined;
    expect(input?.padding).toBe("8px 12px");
    const multiline = components.MuiOutlinedInput?.styleOverrides
      ?.multiline as Record<string, unknown> | undefined;
    expect(multiline?.padding).toBe("8px 12px");
  });

  it("styles form labels as semibold 14px text in the foreground color", () => {
    const root = components.MuiFormLabel?.styleOverrides?.root as
      | Record<string, unknown>
      | undefined;
    expect(root?.fontSize).toBe("0.875rem");
    expect(root?.fontWeight).toBe(600);
    expect(root?.color).toBe("#18181b");
  });

  it("styles form helper text as 12px muted text", () => {
    const root = components.MuiFormHelperText?.styleOverrides?.root as
      | Record<string, unknown>
      | undefined;
    expect(root?.fontSize).toBe("0.75rem");
    expect(root?.color).toBe("#52525b");
  });

  it("keeps the brand focus ring (2px outline, 2px offset)", () => {
    expect(theme.focusVisible).toMatchObject({
      outlineColor: "#c2410c",
      outlineWidth: 2,
      outlineOffset: 2,
    });
  });
});

describe("mui-theme component defaults (surfaces, overlays, selection)", () => {
  const components = theme.components!;

  it("keeps Paper flat by default (no MUI elevation ramp)", () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    expect((components.MuiPaper as any)?.defaultProps?.elevation).toBe(0);
  });

  it("styles cards with the rounded-xl border + shadow-sm look", () => {
    const root = components.MuiCard?.styleOverrides?.root as
      | Record<string, unknown>
      | undefined;
    expect(root?.borderRadius).toBe(16);
    expect(root?.border).toBe("1px solid #e4e4e7");
    expect(root?.boxShadow).toBe("0 1px 2px 0 rgb(0 0 0 / 0.05)");
  });

  it("renders chips/badges as pills with 12px semibold text", () => {
    const root = components.MuiChip?.styleOverrides?.root as
      | Record<string, unknown>
      | undefined;
    expect(root?.borderRadius).toBe(9999);
    expect(root?.fontSize).toBe("0.75rem");
    expect(root?.fontWeight).toBe(600);
  });

  it("styles alerts with the rounded-lg 12px/16px padding and 14px text", () => {
    const root = components.MuiAlert?.styleOverrides?.root as
      | Record<string, unknown>
      | undefined;
    expect(root?.borderRadius).toBe(12);
    expect(root?.padding).toBe("12px 16px");
    expect(root?.fontSize).toBe("0.875rem");
  });

  it("uses a transform-based brand tab indicator", () => {
    const indicator = components.MuiTabs?.styleOverrides?.indicator as
      | Record<string, unknown>
      | undefined;
    expect(indicator?.height).toBe(2);
    expect(indicator?.backgroundColor).toBe("#c2410c");
    const tab = components.MuiTab?.styleOverrides?.root as
      | Record<string, unknown>
      | undefined;
    expect(tab?.textTransform).toBe("none");
    expect(tab?.fontWeight).toBe(600);
  });

  it("styles dialogs with the rounded-xl border + shadow-xl paper", () => {
    const paper = components.MuiDialog?.styleOverrides?.paper as
      | Record<string, unknown>
      | undefined;
    expect(paper?.borderRadius).toBe(16);
    expect(paper?.maxWidth).toBe(512);
    expect(paper?.boxShadow).toContain("0 20px 25px -5px");
  });

  it("keeps drawer papers square-cornered", () => {
    const paper = components.MuiDrawer?.styleOverrides?.paper as
      | Record<string, unknown>
      | undefined;
    expect(paper?.borderRadius).toBe(0);
  });

  it("styles linear progress as an 8px pill track with brand bar", () => {
    const root = components.MuiLinearProgress?.styleOverrides?.root as
      | Record<string, unknown>
      | undefined;
    expect(root?.height).toBe(8);
    expect(root?.borderRadius).toBe(9999);
    expect(root?.backgroundColor).toBe("#f4f4f5");
    const bar = components.MuiLinearProgress?.styleOverrides?.bar as
      | Record<string, unknown>
      | undefined;
    expect(bar?.backgroundColor).toBe("#c2410c");
  });

  it("styles skeletons with the zinc-200 muted surface", () => {
    const root = components.MuiSkeleton?.styleOverrides?.root as
      | Record<string, unknown>
      | undefined;
    expect(root?.backgroundColor).toBe("#e4e4e7");
  });

  it("accents radio and checkbox controls with the brand primary", () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    expect((components.MuiRadio as any)?.defaultProps?.color).toBe("primary");
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    expect((components.MuiCheckbox as any)?.defaultProps?.color).toBe("primary");
  });
});

describe("mui-theme shape, shadows, and motion", () => {
  it("uses the current 12px (rounded-lg) radius", () => {
    expect(theme.shape.borderRadius).toBe(12);
  });

  it("shadow scale matches Tailwind shadow-sm and shadow-xl", () => {
    expect(theme.shadows[1]).toBe("0 1px 2px 0 rgb(0 0 0 / 0.05)");
    expect(theme.shadows[8]).toBe(
      "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
    );
  });

  it("keeps cssVariables enabled and reduced-motion always on", () => {
    // cssVariables: true makes createTheme generate the CSS-variable layer;
    // the resolved theme exposes it under the private `vars` field.
    expect((theme as { vars?: unknown }).vars).toBeDefined();
    expect(theme.motion.reducedMotion).toBe("always");
  });
});