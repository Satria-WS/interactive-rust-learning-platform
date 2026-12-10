"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { adminQuizQuestionsSchema } from "@/features/admin-studio/schemas/admin-curriculum-schema";
import type { ActionResponse } from "@/types/action-response";

export async function upsertQuizQuestions(
  _state: ActionResponse | null,
  formData: FormData,
): Promise<ActionResponse> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  if (session.user.role !== "ADMIN") {
    return { success: false, message: "Admin access required." };
  }

  const lessonId = String(formData.get("lessonId") ?? "");
  const questionsJson = String(formData.get("questionsJson") ?? "");

  if (!lessonId) {
    return { success: false, message: "Lesson id is required." };
  }

  let rawQuestions: unknown;
  try {
    rawQuestions = JSON.parse(questionsJson);
  } catch {
    return { success: false, message: "Quiz questions must be valid JSON." };
  }

  const parsed = adminQuizQuestionsSchema.safeParse(rawQuestions);
  if (!parsed.success) {
    return {
      success: false,
      message: "Please correct the quiz questions.",
      errors: {
        questions: parsed.error.issues.map((issue) => issue.message),
      },
    };
  }

  const lesson = await db.lesson.findUnique({
    where: { id: lessonId },
    select: { id: true, slug: true, lessonType: true },
  });
  if (!lesson) {
    return { success: false, message: "Lesson not found." };
  }
  if (lesson.lessonType !== "QUIZ") {
    return { success: false, message: "This lesson is not a quiz." };
  }

  await db.$transaction(async (transaction) => {
    await transaction.quizQuestion.deleteMany({ where: { lessonId } });
    await transaction.quizQuestion.createMany({
      data: parsed.data.map((question, index) => ({
        lessonId,
        prompt: question.prompt,
        type: question.type,
        optionsJson: question.options,
        correctJson: question.correct,
        explanation: question.explanation || null,
        orderIndex: index + 1,
      })),
    });
  });

  revalidatePath("/admin/courses");
  revalidatePath(`/workspace/${lesson.slug}`);

  return { success: true, message: "Quiz questions saved." };
}
