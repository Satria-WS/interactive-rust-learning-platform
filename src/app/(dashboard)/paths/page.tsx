import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { PageContainer } from "@/components/ui/page-container";
import { PageHeader } from "@/components/ui/page-header";
import { auth } from "@/lib/auth";
import { LearningPathCard } from "@/features/learning-path/components/learning-path-card";
import { getLearningPaths } from "@/features/learning-path/queries/get-learning-paths";

export const instant = false;

export const metadata = {
  title: "Learning paths",
};

export default async function PathsPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) notFound();

  const paths = await getLearningPaths(session.user.id);

  return (
    <PageContainer className="space-y-8 py-10">
      <PageHeader
        title="Learning paths"
        description="Follow a curated sequence of courses. Path progress is calculated from the lessons you complete inside every course."
        actions={
          <Button asChild variant="outline">
            <Link href="/courses">Browse courses</Link>
          </Button>
        }
      />

      <section className="space-y-4" aria-label="Learning paths">
        {paths.map((path) => (
          <LearningPathCard key={path.id} path={path} />
        ))}
        {paths.length === 0 ? (
          <EmptyState
            title="No learning paths available"
            description="Paths are still being prepared. Browse the course catalog in the meantime."
            action={
              <Button asChild variant="outline">
                <Link href="/courses">Browse courses</Link>
              </Button>
            }
          />
        ) : null}
      </section>
    </PageContainer>
  );
}
