"use server";

import { requireCurrentSession } from "@/lib/get-current-session";
import { db } from "@/lib/db";
import { revalidateAdminSurfaces } from "@/lib/revalidate";
import {
  createLearningPathSchema,
  updateLearningPathSchema,
} from "@/features/admin-studio/schemas/admin-curriculum-schema";
import type { ActionResponse } from "@/types/action-response";

function readCourseIds(formData: FormData): string[] | null {
  try {
    const value: unknown = JSON.parse(
      String(formData.get("courseIdsJson") ?? "[]"),
    );
    if (
      !Array.isArray(value) ||
      !value.every((courseId): courseId is string => typeof courseId === "string")
    ) {
      return null;
    }
    return value;
  } catch {
    return null;
  }
}

export async function upsertLearningPath(
  _state: ActionResponse | null,
  formData: FormData,
): Promise<ActionResponse> {
  const session = await requireCurrentSession();

  if (session.user.role !== "ADMIN") {
    return { success: false, message: "Admin access required." };
  }

  const courseIds = readCourseIds(formData);
  if (!courseIds) {
    return {
      success: false,
      message: "The course order is invalid. Add at least one course.",
    };
  }

  const id = String(formData.get("id") ?? "").trim();
  const input = {
    slug: String(formData.get("slug") ?? ""),
    title: String(formData.get("title") ?? ""),
    description: String(formData.get("description") ?? ""),
    difficulty: String(formData.get("difficulty") ?? ""),
    orderIndex: Number(formData.get("orderIndex") ?? 0),
    isPublished: String(formData.get("isPublished") ?? "") === "true",
    courseIds,
  };
  const parsed = createLearningPathSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      message: "Please correct the highlighted fields.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  if (id) {
    const updateParsed = updateLearningPathSchema.safeParse({
      ...parsed.data,
      id,
    });
    if (!updateParsed.success) {
      return {
        success: false,
        message: "Please correct the highlighted fields.",
        errors: updateParsed.error.flatten().fieldErrors,
      };
    }
  }

  const availableCourses = await db.course.findMany({
    where: { id: { in: parsed.data.courseIds } },
    select: { id: true },
  });
  if (availableCourses.length !== parsed.data.courseIds.length) {
    return {
      success: false,
      message: "One or more selected courses no longer exist.",
    };
  }

  try {
    if (id) {
      const existing = await db.learningPath.findUnique({
        where: { id },
        select: { id: true },
      });
      if (!existing) {
        return { success: false, message: "Learning path not found." };
      }

      await db.$transaction(async (transaction) => {
        await transaction.learningPath.update({
          where: { id },
          data: {
            slug: parsed.data.slug,
            title: parsed.data.title,
            description: parsed.data.description,
            difficulty: parsed.data.difficulty,
            orderIndex: parsed.data.orderIndex,
            isPublished: parsed.data.isPublished,
          },
        });
        await transaction.pathCourse.deleteMany({
          where: { pathId: id },
        });
        await transaction.pathCourse.createMany({
          data: parsed.data.courseIds.map((courseId, index) => ({
            pathId: id,
            courseId,
            orderIndex: index + 1,
          })),
        });
      });
    } else {
      await db.learningPath.create({
        data: {
          slug: parsed.data.slug,
          title: parsed.data.title,
          description: parsed.data.description,
          difficulty: parsed.data.difficulty,
          orderIndex: parsed.data.orderIndex,
          isPublished: parsed.data.isPublished,
          courses: {
            create: parsed.data.courseIds.map((courseId, index) => ({
              courseId,
              orderIndex: index + 1,
            })),
          },
        },
      });
    }
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2002"
    ) {
      return {
        success: false,
        message: "A learning path with this slug already exists.",
      };
    }
    console.error("Could not save learning path.", error);
    return { success: false, message: "Could not save the learning path." };
  }

  revalidateAdminSurfaces();
  return {
    success: true,
    message: id ? "Learning path updated." : "Learning path created.",
  };
}
