import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import AppLink from "@/components/layout/app-link";

const footerLinks = [
  { href: "/syllabus", label: "Syllabus" },
  { href: "/cheatsheet", label: "Cheatsheet" },
  { href: "/glossary", label: "Glossary" },
];

const linkSx = {
  fontSize: "0.875rem",
  color: "text.secondary",
  textDecoration: "none",
  "&:hover": { color: "primary.main" },
} as const;

export function PublicFooter({ isAuthed = false }: { isAuthed?: boolean }) {
  return (
    <Box
      component="footer"
      sx={{
        borderTop: 1,
        borderColor: "divider",
        backgroundColor: "background.paper",
      }}
    >
      <Box
        sx={{
          mx: "auto",
          display: "flex",
          width: "100%",
          maxWidth: 1152,
          flexDirection: { xs: "column", md: "row" },
          alignItems: { md: "center" },
          justifyContent: { md: "space-between" },
          gap: 2,
          px: { xs: 2, sm: 3 },
          py: 4,
        }}
      >
        <Box>
          <Typography
            component="p"
            sx={{
              fontWeight: 900,
              letterSpacing: "-0.025em",
              color: "primary.main",
            }}
          >
            KaratRust
          </Typography>
          <Typography
            component="p"
            sx={{ mt: 0.5, fontSize: "0.875rem", color: "text.secondary" }}
          >
            Learn Rust by writing and testing real code.
          </Typography>
        </Box>
        <Box
          component="nav"
          aria-label="Footer navigation"
          sx={{ display: "flex", flexWrap: "wrap", gap: 2, fontSize: "0.875rem" }}
        >
          {footerLinks.map((link) => (
            <AppLink
              key={link.href}
              href={link.href}
              underline="none"
              sx={linkSx}
            >
              {link.label}
            </AppLink>
          ))}
          <AppLink
            href={isAuthed ? "/learn" : "/login"}
            underline="none"
            sx={linkSx}
          >
            {isAuthed ? "Continue learning" : "Sign in"}
          </AppLink>
        </Box>
      </Box>
    </Box>
  );
}
