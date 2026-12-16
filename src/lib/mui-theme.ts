import { createTheme } from "@mui/material/styles";

/**
 * MUI theme for the shared site header. Breakpoints mirror Tailwind's
 * defaults (sm 640, md 768, lg 1024, xl 1280) so MUI responsive display
 * rules line up with the existing Tailwind utilities. Colors mirror
 * src/app/globals.css design tokens.
 */
const theme = createTheme({
  cssVariables: true,
  breakpoints: {
    values: { xs: 0, sm: 640, md: 768, lg: 1024, xl: 1280 },
  },
  palette: {
    mode: "light",
    primary: { main: "#c2410c", dark: "#9a3412", contrastText: "#ffffff" },
    background: { default: "#fafafa", paper: "#ffffff" },
    text: { primary: "#18181b", secondary: "#52525b" },
    divider: "#e4e4e7",
    success: { main: "#15803d" },
    warning: { main: "#b45309" },
    error: { main: "#b91c1c" },
    info: { main: "#1d4ed8" },
  },
  shape: { borderRadius: 8 },
  typography: { fontFamily: "var(--font-geist-sans)" },
});

export default theme;