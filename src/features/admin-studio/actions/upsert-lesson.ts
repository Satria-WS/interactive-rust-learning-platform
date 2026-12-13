"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { adminLessonSchema } from "@/features/admin-studio/schemas/admin-curriculum-schema";
import type { ActionResponse } from "@/types/action-response";

export async function upsertLesson(
  _state: ActionResponse | null,
  formData: FormData,
): Promise<ActionResponse> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  if (session.user.role !== "ADMIN") {
    return {
      success: false,
      message: "Admin access required.",
    };
  }

  const input = {
    id: String(formData.get("id") ?? "") || undefined,
    moduleId: String(formData.get("moduleId") ?? ""),
    slug: String(formData.get("slug") ?? ""),
    title: String(formData.get("title") ?? ""),
    lessonType: String(formData.get("lessonType") ?? ""),
    contentMarkdown: String(formData.get("contentMarkdown") ?? ""),
    starterCode: String(formData.get("starterCode") ?? ""),
    solutionCode: String(formData.get("solutionCode") ?? ""),
    testHarnessCode: String(formData.get("testHarnessCode") ?? ""),
    expectedOutput: String(formData.get("expectedOutput") ?? "") || null,
    hintsJson: (() => {
      try {
        return JSON.parse(String(formData.get("hintsJson") ?? "[]"));
      } catch {
        return null;
      }
    })(),
    xpReward: Number(formData.get("xpReward") ?? 10),
    estimatedMinutes: Number(formData.get("estimatedMinutes") ?? 5),
    quizPassingScore: Number(formData.get("quizPassingScore") ?? 70),
    orderIndex: Number(formData.get("orderIndex") ?? 1),
  };

  const parsed = adminLessonSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      message: "Please correct the highlighted fields.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  const { id, moduleId, ...lessonData } = parsed.data;
  const oldLesson = id
    ? await db.lesson.findUnique({
        where: { id },
        select: { slug: true },
      })
    : null;

  if (id && !oldLesson) {
    return { success: false, message: "Lesson not found." };
  }

  if (id) {
    await db.lesson.update({
      where: { id },
      data: { ...lessonData, module: { connect: { id: moduleId } } },
    });
  } else {
    await db.lesson.create({
      data: { ...lessonData, module: { connect: { id: moduleId } } },
    });
  }

  revalidatePath("/admin/courses");
  revalidatePath("/learn");
  if (oldLesson) revalidatePath(`/workspace/${oldLesson.slug}`);
  revalidatePath(`/workspace/${lessonData.slug}`);
  return {
    success: true,
    message: "Lesson saved.",
  };
}