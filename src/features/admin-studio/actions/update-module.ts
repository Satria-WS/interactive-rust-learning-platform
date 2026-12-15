"use server";

import { revalidatePath } from "next/cache";

import { requireCurrentSession } from "@/lib/get-current-session";
import { db } from "@/lib/db";
import { invalidateCurriculumCaches, revalidateLearnerSurfaces } from "@/lib/revalidate";
import { updateModuleSchema } from "@/features/admin-studio/schemas/admin-curriculum-schema";
import type { ActionResponse } from "@/types/action-response";

export async function updateModule(
  _state: ActionResponse | null,
  formData: FormData,
): Promise<ActionResponse> {
  const session = await requireCurrentSession();

  if (session.user.role !== "ADMIN") {
    return { success: false, message: "Admin access required." };
  }

  const parsed = updateModuleSchema.safeParse({
    id: String(formData.get("id") ?? ""),
    title: String(formData.get("title") ?? ""),
    description: String(formData.get("description") ?? ""),
    orderIndex: Number(formData.get("orderIndex") ?? 0),
  });
  if (!parsed.success) {
    return {
      success: false,
      message: "Please correct the highlighted fields.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  const { id, ...data } = parsed.data;
  const existingModule = await db.module.findUnique({
    where: { id },
    select: { id: true },
  });
  if (!existingModule) return { success: false, message: "Module not found." };

  await db.module.update({ where: { id }, data });
  revalidatePath("/admin/courses");
  revalidatePath("/learn");
  revalidateLearnerSurfaces();
  invalidateCurriculumCaches();
  return { success: true, message: "Module updated." };
}
