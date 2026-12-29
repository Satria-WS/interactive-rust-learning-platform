import { createTheme } from "@mui/material/styles";

/**
 * Custom KaratRust palette keys (module augmentation below). These mirror
 * the design-token custom properties in src/app/globals.css so terminal,
 * auth-panel, and semantic-soft colors never live as raw hex in components.
 */
declare module "@mui/material/styles" {
  interface Palette {
    brandHover: string;
    brandSoft: string;
    surfaceMuted: string;
    successSoft: string;
    warningSoft: string;
    dangerSoft: string;
    infoSoft: string;
    terminal: {
      green: string;
      red: string;
      background: string;
      border: string;
    };
    auth: {
      background: string;
      surface: string;
      border: string;
      accent: string;
      accentSoft: string;
    };
    landing: {
      canvas: string;
      surface: string;
      ink: string;
      inkSoft: string;
      tangerine: string;
      tangerineDark: string;
      orange: string;
      butter: string;
      mint: string;
      sky: string;
      coral: string;
      outline: string;
    };
  }
  interface Theme {
    fontFamilyMono: string;
  }
  interface ThemeOptions {
    fontFamilyMono?: string;
  }
  interface PaletteOptions {
    brandHover?: string;
    brandSoft?: string;
    surfaceMuted?: string;
    successSoft?: string;
    warningSoft?: string;
    dangerSoft?: string;
    infoSoft?: string;
    terminal?: {
      green?: string;
      red?: string;
      background?: string;
      border?: string;
    };
    auth?: {
      background?: string;
      surface?: string;
      border?: string;
      accent?: string;
      accentSoft?: string;
    };
    landing?: {
      canvas?: string;
      surface?: string;
      ink?: string;
      inkSoft?: string;
      tangerine?: string;
      tangerineDark?: string;
      orange?: string;
      butter?: string;
      mint?: string;
      sky?: string;
      coral?: string;
      outline?: string;
    };
  }
}

/**
 * MUI theme for the KaratRust app. Breakpoints mirror legacy's defaults
 * (sm 640, md 768, lg 1024, xl 1280) so MUI responsive display rules line
 * up with the existing legacy utilities. Colors mirror the design tokens
 * in src/app/globals.css (pinned by src/lib/mui-theme.test.ts).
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
    brandHover: "#9a3412",
    brandSoft: "#fff7ed",
    surfaceMuted: "#f4f4f5",
    successSoft: "#f0fdf4",
    warningSoft: "#fffbeb",
    dangerSoft: "#fef2f2",
    infoSoft: "#eff6ff",
    terminal: {
      green: "#4ade80",
      red: "#f87171",
      background: "#09090b",
      border: "#27272a",
    },
    auth: {
      background: "#09090b",
      surface: "#18181b",
      border: "#27272a",
      accent: "#fdba74",
      accentSoft: "#fed7aa",
    },
    landing: {
      canvas: "#fff7ed",
      surface: "#fffcf7",
      ink: "#3b241c",
      inkSoft: "#6d4a3b",
      tangerine: "#c2410c",
      tangerineDark: "#9a3412",
      orange: "#fb923c",
      butter: "#fbbf24",
      mint: "#6ee7b7",
      sky: "#7dd3fc",
      coral: "#fb7185",
      outline: "#edd6c5",
    },
  },
  shape: { borderRadius: 12 },
  fontFamilyMono: "var(--font-geist-mono), ui-monospace, monospace",
  typography: {
    fontFamily: "var(--font-geist-sans), Arial, Helvetica, sans-serif",
    h1: { fontSize: "2.25rem", lineHeight: "2.5rem", fontWeight: 700 },
    h2: { fontSize: "1.875rem", lineHeight: "2.25rem", fontWeight: 700 },
    h3: { fontSize: "1.5rem", lineHeight: "2rem", fontWeight: 700 },
    h4: { fontSize: "1.25rem", lineHeight: "1.75rem", fontWeight: 700 },
    h5: { fontSize: "1.125rem", lineHeight: "1.75rem", fontWeight: 700 },
    h6: { fontSize: "1rem", lineHeight: "1.5rem", fontWeight: 700 },
    subtitle1: { fontSize: "1rem", lineHeight: "1.5rem", fontWeight: 500 },
    subtitle2: { fontSize: "0.875rem", lineHeight: "1.25rem", fontWeight: 600 },
    body1: { fontSize: "1rem", lineHeight: "1.5rem", fontWeight: 400 },
    body2: { fontSize: "0.875rem", lineHeight: "1.25rem", fontWeight: 400 },
    caption: { fontSize: "0.75rem", lineHeight: "1rem", fontWeight: 400 },
    button: {
      fontSize: "0.875rem",
      lineHeight: "1.25rem",
      fontWeight: 600,
      textTransform: "none",
    },
    overline: {
      fontSize: "0.75rem",
      lineHeight: "1rem",
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: "0.2em",
    },
  },
  // Custom shadow scale matching the legacy utilities the UI uses today
  // (shadow-sm on inputs/cards, shadow-md on dropdown-ish surfaces,
  // shadow-xl on dialogs), instead of MUI's default elevation ramp.
  shadows: [
    "none",
    "0 1px 2px 0 rgb(0 0 0 / 0.05)",
    "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
    "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
    "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
    "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
    "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
    "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
    "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
    "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
    "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
    "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
    "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
    "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
    "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
    "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
    "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
    "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
    "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
    "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
    "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
    "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
    "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
    "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
    "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
  ],
  motion: { reducedMotion: "always" },
  // Keyboard focus ring matching the legacy `focus-visible:ring-2
  // ring-ring ring-offset-2` contract used across the UI (2px outline in
  // the brand color with a 2px offset).
  focusVisible: { outlineColor: "#c2410c", outlineWidth: 2, outlineOffset: 2 },
  components: {
    MuiButtonBase: {
      defaultProps: {
        // No ripple: the current UI has no click-ripple animation and the
        // motion contract is transform/opacity-only transitions.
        disableRipple: true,
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          boxShadow: "none",
          fontWeight: 600,
          "&:hover": { boxShadow: "none" },
          "&.Mui-disabled": { opacity: 0.5 },
        },
        sizeMedium: {
          // legacy `h-9 px-4 py-2`
          padding: "8px 16px",
        },
        sizeSmall: {
          // legacy `h-8 px-3 text-xs`
          padding: "4px 12px",
          fontSize: "0.75rem",
        },
        sizeLarge: {
          // legacy `h-11 px-8`
          padding: "10px 32px",
        },
      },
      // Variant parity (legacy cva variants): no default elevation,
      // brand hover, muted hover for secondary/ghost.
      variants: [
        {
          props: { variant: "contained", color: "primary" },
          style: {
            backgroundColor: "#c2410c",
            "&:hover": { backgroundColor: "#9a3412" },
          },
        },
        {
          props: { variant: "contained", color: "error" },
          style: {
            backgroundColor: "#b91c1c",
            "&:hover": { backgroundColor: "rgba(185, 28, 28, 0.9)" },
          },
        },
        {
          props: { variant: "contained", color: "secondary" },
          style: {
            backgroundColor: "#f4f4f5",
            color: "#18181b",
            "&:hover": { backgroundColor: "rgba(228, 228, 231, 0.7)" },
          },
        },
        {
          props: { variant: "outlined" },
          style: {
            borderColor: "#e4e4e7",
            backgroundColor: "#ffffff",
            "&:hover": {
              backgroundColor: "#f4f4f5",
              borderColor: "#e4e4e7",
            },
          },
        },
        {
          props: { variant: "text" },
          style: {
            "&:hover": { backgroundColor: "#f4f4f5" },
          },
        },
      ],
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: "#ffffff",
          "&.Mui-error .MuiOutlinedInput-notchedOutline": {
            borderColor: "#b91c1c",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#c2410c",
          },
        },
        input: {
          // legacy `h-10 px-3 text-sm` single-line density
          padding: "8px 12px",
          "&::placeholder": { color: "rgba(82, 82, 91, 0.7)" },
        },
        notchedOutline: {
          borderColor: "#e4e4e7",
        },
        multiline: {
          padding: "8px 12px",
        },
      },
    },
    MuiInput: {
      styleOverrides: {
        input: {
          padding: "8px 12px",
          "&::placeholder": { color: "rgba(82, 82, 91, 0.7)" },
        },
        underline: {
          "&:before": { borderBottomColor: "#e4e4e7" },
          "&:after": { borderBottomColor: "#c2410c" },
          "&.Mui-error:before": { borderBottomColor: "#b91c1c" },
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        // Compact density: the current UI uses external labels, so no
        // floating-label margins.
        margin: "none",
      },
    },
    MuiFormLabel: {
      styleOverrides: {
        root: {
          // legacy `text-sm font-semibold text-foreground`
          fontSize: "0.875rem",
          fontWeight: 600,
          color: "#18181b",
          lineHeight: 1,
          "&.Mui-focused": { color: "#18181b" },
        },
      },
    },
    MuiFormHelperText: {
      styleOverrides: {
        root: {
          // legacy `text-xs text-muted-foreground` with the space-y-1.5
          // (6px) gap the form stacks use.
          fontSize: "0.75rem",
          color: "#52525b",
          marginTop: "6px",
          marginLeft: 0,
          marginRight: 0,
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          fontSize: "0.875rem",
          fontWeight: 600,
          color: "#18181b",
          "&.Mui-focused": { color: "#18181b" },
        },
      },
    },
    // --- Surfaces & overlays (T1.3) ---
    MuiPaper: {
      defaultProps: {
        // No default elevation: the current UI uses flat surfaces with a
        // thin border and a custom shadow scale instead of MUI elevations.
        elevation: 0,
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          // legacy card: rounded-xl (16px), 1px border, surface bg, shadow-sm
          borderRadius: 16,
          border: "1px solid #e4e4e7",
          backgroundColor: "#ffffff",
          boxShadow: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          // Badge parity: pill shape, 12px semibold text
          borderRadius: 9999,
          fontSize: "0.75rem",
          fontWeight: 600,
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          // legacy alert: rounded-lg, px-4 py-3, text-sm
          borderRadius: 12,
          padding: "12px 16px",
          fontSize: "0.875rem",
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        indicator: {
          // Transform-only active indicator (scaleX), brand colored
          height: 2,
          borderRadius: 9999,
          backgroundColor: "#c2410c",
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontSize: "0.875rem",
          fontWeight: 600,
          minHeight: 32,
          padding: "6px 12px",
          "&.Mui-selected": { color: "#18181b" },
          "&.Mui-disabled": { opacity: 0.5 },
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          // legacy dialog content: rounded-xl, 1px border, shadow-xl,
          // max-w-lg (512px)
          borderRadius: 16,
          border: "1px solid #e4e4e7",
          boxShadow:
            "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
          maxWidth: 512,
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          // Sheets are edge-anchored panels with square corners
          borderRadius: 0,
        },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          // legacy progress: h-2 track, rounded-full, muted surface
          height: 8,
          borderRadius: 9999,
          backgroundColor: "#f4f4f5",
        },
        bar: {
          borderRadius: 9999,
          backgroundColor: "#c2410c",
        },
      },
    },
    MuiSkeleton: {
      styleOverrides: {
        root: {
          // legacy skeleton: bg-zinc-200, rounded-md; pulse animation is
          // set per-component via <Skeleton animation="pulse" />
          backgroundColor: "#e4e4e7",
          borderRadius: 6,
        },
      },
    },
    MuiRadio: {
      defaultProps: {
        // Quiz options use the brand accent (accent-brand today)
        color: "primary",
      },
    },
    MuiCheckbox: {
      defaultProps: {
        color: "primary",
      },
    },
  },
});

export default theme;