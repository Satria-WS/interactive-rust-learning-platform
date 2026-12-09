"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { z } from "zod";
import type { ActionResponse } from "@/types/action-response";

const courseSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  difficulty: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED"]),
  orderIndex: z.number().int().min(1),
  isPublished: z.boolean(),
});

export async function createCourse(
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
    slug: String(formData.get("slug") ?? ""),
    title: String(formData.get("title") ?? ""),
    description: String(formData.get("description") ?? ""),
    difficulty: String(formData.get("difficulty") ?? "BEGINNER"),
    orderIndex: Number(formData.get("orderIndex") ?? 1),
    isPublished: String(formData.get("isPublished") ?? "true") === "true",
  };

  const parsed = courseSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      message: "Please correct the highlighted fields.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    await db.course.create({ data: parsed.data });
    revalidatePath("/learn");
    return {
      success: true,
      message: "Course created.",
    };
  } catch {
    return {
      success: false,
      message: "Failed to create course.",
    };
  }
}