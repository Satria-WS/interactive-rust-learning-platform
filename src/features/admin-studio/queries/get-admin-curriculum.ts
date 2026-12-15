import { db } from "@/lib/db";
import { getCurrentSession } from "@/lib/get-current-session";

export async function getAdminCurriculum() {
  const session = await getCurrentSession();
  if (!session) throw new Error("Unauthorized");

  if (session.user.role !== "ADMIN") {
    throw new Error("Admin access required");
  }

  return db.course.findMany({
    orderBy: { orderIndex: "asc" },
    include: {
      modules: {
        orderBy: { orderIndex: "asc" },
        include: {
          lessons: {
            orderBy: { orderIndex: "asc" },
            include: {
              quizQuestions: { orderBy: { orderIndex: "asc" } },
            },
          },
        },
      },
    },
  });
}