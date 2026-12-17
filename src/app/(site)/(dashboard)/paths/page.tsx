import Box from "@mui/material/Box";

import { ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { PageContainer } from "@/components/ui/page-container";
import { PageHeader } from "@/components/ui/page-header";
import { requireCurrentSession } from "@/lib/get-current-session";
import { LearningPathCard } from "@/features/learning-path/components/learning-path-card";
import { getLearningPaths } from "@/features/learning-path/queries/get-learning-paths";

export const instant = false;

export const metadata = {
  title: "Learning paths",
};

export default async function PathsPage() {
  const session = await requireCurrentSession();

  const paths = await getLearningPaths(session.user.id);

  return (
    <PageContainer>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 4, py: 1 }}>
        <PageHeader
          title="Learning paths"
          description="Follow a curated sequence of courses. Path progress is calculated from the lessons you complete inside every course."
          actions={
            <ButtonLink href="/courses" variant="outline">
              Browse courses
            </ButtonLink>
          }
        />

        <Box
          component="section"
          aria-label="Learning paths"
          sx={{ display: "flex", flexDirection: "column", gap: 2 }}
        >
          {paths.map((path) => (
            <LearningPathCard key={path.id} path={path} />
          ))}
          {paths.length === 0 ? (
            <EmptyState
              title="No learning paths available"
              description="Paths are still being prepared. Browse the course catalog in the meantime."
              action={
                <ButtonLink href="/courses" variant="outline">
                  Browse courses
                </ButtonLink>
              }
            />
          ) : null}
        </Box>
      </Box>
    </PageContainer>
  );
}
