"use server";

import { z } from "zod";

import { requireCurrentSession } from "@/lib/get-current-session";
import { db } from "@/lib/db";
import { revalidateAdminSurfaces } from "@/lib/revalidate";
import type { ActionResponse } from "@/types/action-response";

const schema = z.object({ id: z.string().min(1) });

export async function deleteCourse(
  _state: ActionResponse | null,
  formData: FormData,
): Promise<ActionResponse> {
  const session = await requireCurrentSession();
  if (session.user.role !== "ADMIN") {
    return { success: false, message: "Admin access required." };
  }

  const parsed = schema.safeParse({ id: String(formData.get("id") ?? "") });
  if (!parsed.success) {
    return { success: false, message: "Course id is required." };
  }

  const course = await db.course.findUnique({
    where: { id: parsed.data.id },
    select: { title: true },
  });
  if (!course) {
    return { success: false, message: "Course not found." };
  }

  await db.course.delete({ where: { id: parsed.data.id } });
  revalidateAdminSurfaces();
  return {
    success: true,
    message: `Course "${course.title}" and all of its modules, lessons, and learner progress were deleted.`,
  };
}
