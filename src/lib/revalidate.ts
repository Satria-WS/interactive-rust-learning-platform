import { revalidatePath, updateTag } from "next/cache";

import { CURRICULUM_TAG, userCacheTag } from "@/lib/cache-tags";

/** Busts every cached read that embeds curriculum structure. Server Actions only. */
export function invalidateCurriculumCaches() {
  updateTag(CURRICULUM_TAG);
}

/** Busts cached learner reads for one user. Server Actions only. */
export function invalidateUserCaches(userId: string) {
  updateTag(userCacheTag(userId));
}

export function revalidateLearnerSurfaces(lessonSlug?: string, userId?: string) {
  for (const path of ["/learn", "/courses", "/paths", "/profile"]) {
    revalidatePath(path);
  }
  if (lessonSlug) {
    revalidatePath(`/workspace/${lessonSlug}`);
  }
  if (userId) {
    invalidateUserCaches(userId);
  }
}

export function revalidateAdminSurfaces() {
  revalidatePath("/admin/courses");
  revalidatePath("/admin/paths");
  invalidateCurriculumCaches();
  revalidateLearnerSurfaces();
}
