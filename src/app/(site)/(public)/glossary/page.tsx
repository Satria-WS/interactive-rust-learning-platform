import Typography from "@mui/material/Typography";

import AppLink from "@/components/layout/app-link";
import { GlossaryBrowser } from "@/components/glossary-browser";
import { PageContainer } from "@/components/ui/page-container";
import { PageHeader } from "@/components/ui/page-header";
import { rustGlossary } from "@/lib/rust-glossary";

export const metadata = {
  title: "Rust glossary",
  description:
    "Plain-language definitions of Rust terms: ownership, borrowing, lifetimes, traits, and more.",
};

export default function GlossaryPage() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="Rust reference"
        title="Glossary"
        description="Short, practical definitions of the Rust concepts you meet while working through the lessons."
        actions={
          <AppLink
            href="/cheatsheet"
            underline="hover"
            sx={{
              fontSize: "0.875rem",
              fontWeight: 600,
              color: "primary.main",
              textUnderlineOffset: 4,
            }}
          >
            Open the cheatsheet
          </AppLink>
        }
      />

      <GlossaryBrowser entries={rustGlossary} />

      <Typography component="p" sx={{ mt: 5, fontSize: "0.875rem", color: "text.secondary" }}>
        Ready to practice?{" "}
        <AppLink
          href="/learn"
          underline="always"
          sx={{
            fontWeight: 500,
            color: "primary.main",
            textUnderlineOffset: 2,
            "&:hover": { color: "primary.dark" },
          }}
        >
          Open the learning roadmap
        </AppLink>
        .
      </Typography>
    </PageContainer>
  );
}
