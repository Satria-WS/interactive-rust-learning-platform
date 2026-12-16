import { Suspense } from "react";
import { notFound } from "next/navigation";
import Typography from "@mui/material/Typography";

import { RustCheatSheetBrowser } from "@/components/rust-cheatsheet-browser";
import { RustCheatSheetErrors } from "@/components/rust-cheatsheet-errors";
import { PageContainer } from "@/components/ui/page-container";
import { PageHeader } from "@/components/ui/page-header";
import { getRustCheatSheetDetail } from "@/lib/rust-cheatsheet-routes";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const detail = getRustCheatSheetDetail(slug);

  if (!detail) {
    return { title: "Cheatsheet not found" };
  }

  return {
    title:
      detail.kind === "errors"
        ? "Common compiler errors"
        : `${detail.category.title} cheatsheet`,
  };
}

export default async function CheatsheetDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <PageContainer sx={{ py: 5 }}>
          <Typography
            component="p"
            role="status"
            sx={{ fontSize: "0.875rem", color: "text.secondary" }}
          >
            Loading cheatsheet…
          </Typography>
        </PageContainer>
      }
    >
      <CheatsheetDetail params={params} />
    </Suspense>
  );
}

async function CheatsheetDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const detail = getRustCheatSheetDetail(slug);
  if (!detail) notFound();

  if (detail.kind === "errors") {
    return (
      <PageContainer sx={{ py: 5, display: "flex", flexDirection: "column", gap: 4 }}>
        <PageHeader
          breadcrumbs={[
            { label: "Cheatsheets", href: "/cheatsheet" },
            { label: "Common compiler errors" },
          ]}
          eyebrow="Rust reference"
          title="Common compiler errors"
          description="Understand frequent Rust compiler errors, their causes, and practical fixes."
        />
        <RustCheatSheetErrors />
      </PageContainer>
    );
  }

  return (
    <PageContainer sx={{ py: 5, display: "flex", flexDirection: "column", gap: 4 }}>
      <PageHeader
        breadcrumbs={[
          { label: "Cheatsheets", href: "/cheatsheet" },
          { label: detail.category.title },
        ]}
        eyebrow="Rust quick reference"
        title={detail.category.title}
        description={detail.category.description}
      />
      <RustCheatSheetBrowser
        category={detail.category}
        entries={detail.entries}
      />
    </PageContainer>
  );
}
