import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import AppLink from "@/components/layout/app-link";
import { RustCheatSheetCatalog } from "@/components/rust-cheatsheet-catalog";
import { PageContainer } from "@/components/ui/page-container";
import { PageHeader } from "@/components/ui/page-header";
import { rustCheatSheetCategories } from "@/lib/rust-cheatsheet";
import { rustCheatSheetCatalogCards } from "@/lib/rust-cheatsheet-routes";

export const metadata = {
  title: "Rust cheatsheets",
  description:
    "Browse Rust syntax quick references and practical explanations for common compiler errors.",
};

export default function CheatsheetPage() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="Rust reference"
        title="Cheatsheets"
        description="Quick references for Rust topics, with practical explanations for common compiler errors."
        actions={
          <AppLink
            href="/glossary"
            underline="hover"
            sx={{
              fontSize: "0.875rem",
              fontWeight: 600,
              color: "primary.main",
              textUnderlineOffset: 4,
            }}
          >
            Open the glossary
          </AppLink>
        }
      />

      <Box sx={{ mt: 4 }}>
        <RustCheatSheetCatalog
          categories={rustCheatSheetCategories}
          cards={rustCheatSheetCatalogCards}
        />
      </Box>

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
