import Link from "next/link";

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
          <Link
            href="/cheatsheet"
            className="text-sm font-semibold text-brand underline-offset-4 hover:underline"
          >
            Open the cheatsheet
          </Link>
        }
      />

      <GlossaryBrowser entries={rustGlossary} />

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
