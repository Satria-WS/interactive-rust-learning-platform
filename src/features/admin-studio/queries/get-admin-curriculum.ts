import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function getAdminCurriculum() {
  const session = await auth.api.getSession({ headers: await headers() });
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