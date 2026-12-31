import Box from "@mui/material/Box";

import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { AdminDeleteControl } from "@/features/admin-studio/components/admin-delete-control";
import { AdminDisclosure } from "@/features/admin-studio/components/admin-disclosure";
import LearningPathForm from "@/features/admin-studio/components/learning-path-form";
import { getAdminCourseOptions } from "@/features/admin-studio/queries/get-admin-course-options";
import { getAdminLearningPaths } from "@/features/admin-studio/queries/get-admin-learning-paths";

export const instant = false;

export const metadata = {
  title: "Learning paths · Admin studio",
};

export default async function AdminPathsPage() {
  const [paths, courses] = await Promise.all([
    getAdminLearningPaths(),
    getAdminCourseOptions(),
  ]);
  const nextOrder = Math.max(0, ...paths.map((path) => path.orderIndex)) + 1;
  const publishedPaths = paths.filter((path) => path.isPublished).length;

  return (
    <Box
      sx={{
        mx: "auto",
        width: "100%",
        maxWidth: "72rem",
        display: "flex",
        flexDirection: "column",
        gap: 4,
        px: { xs: 2, sm: 3 },
        py: 4,
      }}
    >
      <PageHeader
        title="Learning paths"
        description="Combine published courses into ordered learning journeys. Path progress is derived from lesson completion, so no progress counters need to be maintained."
        actions={
          <ButtonLink href="/admin/courses" variant="outline">
            Back to curriculum
          </ButtonLink>
        }
      />

      <Box
        component="section"
        aria-label="Learning path summary"
        sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}
      >
        <Badge variant="outline">
          {paths.length} path{paths.length === 1 ? "" : "s"}
        </Badge>
        <Badge variant="success">{publishedPaths} published</Badge>
        <Badge variant="secondary">{paths.length - publishedPaths} drafts</Badge>
        <Badge variant="outline">
          {courses.length} course{courses.length === 1 ? "" : "s"} available
        </Badge>
      </Box>

      <Card>
        <CardHeader>
          <CardTitle>Create learning path</CardTitle>
        </CardHeader>
        <CardContent>
          <LearningPathForm
            courses={courses}
            defaultOrderIndex={nextOrder}
          />
        </CardContent>
      </Card>

      <Box
        component="section"
        aria-label="Existing learning paths"
        sx={{ display: "flex", flexDirection: "column", gap: 2 }}
      >
        {paths.length > 0 ? (
          paths.map((path) => (
            <AdminDisclosure
              key={path.id}
              title={path.title}
              meta={`${path.slug} · ${path.courses.length} course${path.courses.length === 1 ? "" : "s"}`}
              badge={
                <Badge variant={path.isPublished ? "success" : "secondary"}>
                  {path.isPublished ? "Published" : "Draft"}
                </Badge>
              }
            >
              <LearningPathForm
                courses={courses}
                defaultOrderIndex={path.orderIndex}
                path={{
                  id: path.id,
                  slug: path.slug,
                  title: path.title,
                  description: path.description,
                  difficulty: path.difficulty,
                  orderIndex: path.orderIndex,
                  isPublished: path.isPublished,
                  courses: path.courses.map((entry) => entry.course),
                }}
              />
              <AdminDeleteControl kind="path" id={path.id} name={path.title} />
            </AdminDisclosure>
          ))
        ) : (
          <EmptyState
            title="No learning paths yet"
            description="Create a path above to connect courses into an ordered learning route."
          />
        )}
      </Box>
    </Box>
  );
}
