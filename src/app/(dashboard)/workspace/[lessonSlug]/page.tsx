import { notFound } from "next/navigation";
import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import { getLessonBySlug } from "@/features/curriculum/queries/get-lesson-by-slug";
import WorkspaceShell from "@/features/workspace/components/workspace-shell";

export default async function WorkspacePage({
  params,
}: {
  params: Promise<{ lessonSlug: string }>;
}) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) notFound();

  const { lessonSlug } = await params;
  const lesson = await getLessonBySlug(session.user.id, lessonSlug);
  if (!lesson) notFound();

  return (
    <WorkspaceShell
      lesson={{
        ...lesson,
      }}
    />
  );
}