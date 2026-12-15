import Link from "next/link";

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
          <Link
            href="/glossary"
            className="text-sm font-semibold text-brand underline-offset-4 hover:underline"
          >
            Open the glossary
          </Link>
        }
      />

      <div className="mt-8">
        <RustCheatSheetCatalog
          categories={rustCheatSheetCategories}
          cards={rustCheatSheetCatalogCards}
        />
      </div>

      <p className="mt-10 text-sm text-muted-foreground">
        Ready to practice?{" "}
        <Link
          href="/learn"
          className="font-medium text-brand underline underline-offset-2 hover:text-brand-hover"
        >
          Open the learning roadmap
        </Link>
        .
      </p>
    </PageContainer>
  );
}
