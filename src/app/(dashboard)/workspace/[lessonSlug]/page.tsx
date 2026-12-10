import { notFound } from "next/navigation";
import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import { getLessonBySlug } from "@/features/curriculum/queries/get-lesson-by-slug";
import WorkspaceShell from "@/features/workspace/components/workspace-shell";
import { workspaceHintsSchema } from "@/features/workspace/schemas/workspace-schema";

export const instant = false;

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

  const hints = workspaceHintsSchema.parse(lesson.hintsJson);
  const progress = lesson.lessonProgress[0];

  return (
    <WorkspaceShell
      lesson={{
        slug: lesson.slug,
        title: lesson.title,
        courseTitle: lesson.module.course.title,
        contentMarkdown: lesson.contentMarkdown,
        starterCode: lesson.starterCode,
        initialCode: progress?.savedCode ?? lesson.starterCode,
        hints,
        xpReward: lesson.xpReward,
        status: progress?.status ?? null,
        attemptsCount: progress?.attemptsCount ?? 0,
      }}
    />
  );
}
