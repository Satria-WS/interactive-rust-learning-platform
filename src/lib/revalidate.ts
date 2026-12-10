import { revalidatePath } from "next/cache";

export function revalidateLearnerSurfaces(lessonSlug?: string) {
  for (const path of ["/learn", "/courses", "/paths", "/profile"]) {
    revalidatePath(path);
  }
  if (lessonSlug) {
    revalidatePath(`/workspace/${lessonSlug}`);
  }
}

export function revalidateAdminSurfaces() {
  revalidatePath("/admin/courses");
  revalidateLearnerSurfaces();
}
