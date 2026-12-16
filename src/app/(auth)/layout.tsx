import { Code2, Flame, Sparkles } from "lucide-react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import AppLink from "@/components/layout/app-link";

const featureItemIconSx = {
  display: "inline-flex",
  mt: "0.125rem",
  flexShrink: 0,
  color: "auth.accent",
} as const;

export default function AuthLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <Box
      component="main"
      sx={{
        display: "grid",
        minHeight: "100dvh",
        gridTemplateColumns: { xs: "1fr", lg: "1.1fr 1fr" },
      }}
    >
      <Box
        component="section"
        sx={{
          position: "relative",
          display: { xs: "none", lg: "flex" },
          flexDirection: "column",
          justifyContent: "space-between",
          overflow: "hidden",
          backgroundColor: "auth.background",
          p: 5,
          color: "grey.100",
        }}
      >
        <AppLink
          href="/"
          underline="none"
          sx={{
            display: "inline-flex",
            width: "fit-content",
            alignItems: "center",
            gap: 1,
            borderRadius: "0.375rem",
            fontWeight: 900,
            letterSpacing: "-0.025em",
            color: "auth.accent",
            "&:focus-visible": {
              outline: "2px solid",
              outlineColor: "primary.main",
            },
          }}
        >
          <Box
            component="span"
            sx={{
              display: "flex",
              width: 36,
              height: 36,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "0.5rem",
              backgroundColor: "primary.main",
              fontSize: "0.875rem",
              lineHeight: "1.25rem",
              color: "common.white",
            }}
          >
            KR
          </Box>
          KaratRust
        </AppLink>

        <Box sx={{ maxWidth: "28rem" }}>
          <Typography
            component="p"
            sx={{
              m: 0,
              fontSize: "0.75rem",
              lineHeight: "1rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.2em",
              color: "auth.accent",
            }}
          >
            Interactive Rust learning
          </Typography>
          <Typography
            component="h2"
            sx={{
              mt: 2,
              fontSize: "2.25rem",
              lineHeight: 1.25,
              fontWeight: 900,
            }}
          >
            Write Rust, run it, and pass real tests.
          </Typography>
          <Box
            component="ul"
            sx={{
              m: 0,
              mt: 4,
              p: 0,
              listStyle: "none",
              display: "flex",
              flexDirection: "column",
              gap: 2,
              fontSize: "0.875rem",
              lineHeight: "1.25rem",
              color: "grey.300",
            }}
          >
            <Box component="li" sx={{ display: "flex", alignItems: "flex-start", gap: 1.5 }}>
              <Box component="span" sx={featureItemIconSx}>
                <Code2 size={16} aria-hidden="true" />
              </Box>
              A real editor with the official Rust Playground compiler.
            </Box>
            <Box component="li" sx={{ display: "flex", alignItems: "flex-start", gap: 1.5 }}>
              <Box component="span" sx={featureItemIconSx}>
                <Sparkles size={16} aria-hidden="true" />
              </Box>
              Earn XP for every lesson you complete.
            </Box>
            <Box component="li" sx={{ display: "flex", alignItems: "flex-start", gap: 1.5 }}>
              <Box component="span" sx={featureItemIconSx}>
                <Flame size={16} aria-hidden="true" />
              </Box>
              Build a daily streak and keep your momentum going.
            </Box>
          </Box>
        </Box>

        <Box
          component="pre"
          sx={{
            m: 0,
            maxWidth: "28rem",
            overflow: "hidden",
            borderRadius: "0.75rem",
            border: 1,
            borderColor: "auth.border",
            backgroundColor: "auth.surface",
            p: 2,
            fontSize: "0.75rem",
            lineHeight: "1rem",
            color: "auth.accentSoft",
            fontFamily: "var(--font-geist-mono)",
          }}
        >
          <code>{`fn main() {\n    let language = "Rust";\n    println!("Learn {language}!");\n}`}</code>
        </Box>
      </Box>

      <Box
        component="section"
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "background.default",
          px: { xs: 2, sm: 3 },
          py: 5,
        }}
      >
        <Box
          sx={{
            width: "100%",
            maxWidth: "28rem",
            borderRadius: "0.75rem",
            border: 1,
            borderColor: "divider",
            backgroundColor: "background.paper",
            p: { xs: 3, sm: 4 },
            boxShadow: 1,
          }}
        >
          <AppLink
            href="/"
            underline="hover"
            sx={{
              mb: 3,
              display: { xs: "inline-flex", lg: "none" },
              alignItems: "center",
              gap: 1,
              fontSize: "0.875rem",
              lineHeight: "1.25rem",
              fontWeight: 600,
              color: "primary.main",
              textUnderlineOffset: 4,
            }}
          >
            ← KaratRust
          </AppLink>
          {children}
        </Box>
      </Box>
    </Box>
  );
}
