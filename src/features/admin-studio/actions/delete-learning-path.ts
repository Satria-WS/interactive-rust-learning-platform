"use server";

import { z } from "zod";

import { requireCurrentSession } from "@/lib/get-current-session";
import { db } from "@/lib/db";
import { revalidateAdminSurfaces } from "@/lib/revalidate";
import type { ActionResponse } from "@/types/action-response";

const schema = z.object({ id: z.string().min(1) });

export async function deleteLearningPath(
  _state: ActionResponse | null,
  formData: FormData,
): Promise<ActionResponse> {
  const session = await requireCurrentSession();
  if (session.user.role !== "ADMIN") {
    return { success: false, message: "Admin access required." };
  }

  const parsed = schema.safeParse({ id: String(formData.get("id") ?? "") });
  if (!parsed.success) {
    return { success: false, message: "Learning path id is required." };
  }

  const path = await db.learningPath.findUnique({
    where: { id: parsed.data.id },
    select: { title: true },
  });
  if (!path) {
    return { success: false, message: "Learning path not found." };
  }

  await db.learningPath.delete({ where: { id: parsed.data.id } });
  revalidateAdminSurfaces();
  return {
    success: true,
    message: `Learning path "${path.title}" was deleted.`,
  };
}
