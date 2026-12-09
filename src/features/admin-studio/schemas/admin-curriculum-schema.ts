import { z } from "zod";

export const hintsJsonSchema = z.array(z.string()).min(1);

export const adminLessonSchema = z.object({
  id: z.string().optional(),
  moduleId: z.string().min(1),
  slug: z.string().min(1),
  title: z.string().min(1),
  lessonType: z.enum(["CODING", "QUIZ", "ARTICLE"]),
  contentMarkdown: z.string().min(1),
  starterCode: z.string().min(1),
  solutionCode: z.string().min(1),
  testHarnessCode: z.string().min(1),
  hintsJson: hintsJsonSchema,
  xpReward: z.number().int().min(1),
  orderIndex: z.number().int().min(1),
});

export const adminCourseSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  difficulty: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED"]),
  orderIndex: z.number().int().min(1),
  isPublished: z.boolean(),
});