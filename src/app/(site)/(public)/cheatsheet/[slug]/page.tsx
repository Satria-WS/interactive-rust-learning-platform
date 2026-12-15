import { Suspense } from "react";
import { notFound } from "next/navigation";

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
        <PageContainer className="py-10">
          <p role="status" className="text-sm text-muted-foreground">
            Loading cheatsheet…
          </p>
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
      <PageContainer className="space-y-8 py-10">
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
    <PageContainer className="space-y-8 py-10">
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
