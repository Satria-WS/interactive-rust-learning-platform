import { db } from "@/lib/db";
import { getCurrentSession } from "@/lib/get-current-session";

export async function getAdminLearningPaths() {
  const session = await getCurrentSession();
  if (!session) throw new Error("Unauthorized");

  if (session.user.role !== "ADMIN") {
    throw new Error("Admin access required");
  }

  return db.learningPath.findMany({
    orderBy: [{ orderIndex: "asc" }, { title: "asc" }],
    select: {
      id: true,
      slug: true,
      title: true,
      description: true,
      difficulty: true,
      orderIndex: true,
      isPublished: true,
      courses: {
        orderBy: { orderIndex: "asc" },
        select: {
          orderIndex: true,
          course: {
            select: {
              id: true,
              slug: true,
              title: true,
              isPublished: true,
            },
          },
        },
      },
    },
  });
}

export type AdminLearningPath = Awaited<
  ReturnType<typeof getAdminLearningPaths>
>[number];
