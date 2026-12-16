import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { ThemeProvider } from "@mui/material/styles";

import theme from "@/lib/mui-theme";

/**
 * Render a component tree to static markup wrapped in the shared MUI
 * ThemeProvider (theme from `src/lib/mui-theme.ts`).
 *
 * Unit tests in this repo use `renderToStaticMarkup` (no jsdom /
 * testing-library). As components migrate from legacy shims to MUI,
 * rendering through this helper keeps tests aligned with the real theme
 * (breakpoints, palette tokens, component defaults) instead of asserting
 * legacy class strings.
 */
export function renderWithThemeProvider(ui: ReactElement): string {
  return renderToStaticMarkup(
    <ThemeProvider theme={theme}>{ui}</ThemeProvider>,
  );
}