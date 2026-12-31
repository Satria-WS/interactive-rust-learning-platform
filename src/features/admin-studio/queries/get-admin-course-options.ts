import { db } from "@/lib/db";
import { getCurrentSession } from "@/lib/get-current-session";

export async function getAdminCourseOptions() {
  const session = await getCurrentSession();
  if (!session) throw new Error("Unauthorized");

  if (session.user.role !== "ADMIN") {
    throw new Error("Admin access required");
  }

  return db.course.findMany({
    orderBy: [{ orderIndex: "asc" }, { title: "asc" }],
    select: {
      id: true,
      slug: true,
      title: true,
      isPublished: true,
      orderIndex: true,
    },
  });
}

export type AdminCourseOption = Awaited<
  ReturnType<typeof getAdminCourseOptions>
>[number];
