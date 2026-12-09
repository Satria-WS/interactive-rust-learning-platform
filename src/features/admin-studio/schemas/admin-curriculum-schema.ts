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
  slug: z.string().trim().min(1),
  title: z.string().trim().min(1),
  description: z.string().trim().min(1),
  difficulty: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED"]),
  orderIndex: z.number().int().min(1),
  isPublished: z.boolean(),
});

export const adminModuleSchema = z.object({
  courseId: z.string().min(1),
  title: z.string().trim().min(1),
  description: z.string().trim().min(1),
  orderIndex: z.number().int().min(1),
});

export const updateCourseSchema = adminCourseSchema.extend({
  id: z.string().min(1),
});

export const updateModuleSchema = adminModuleSchema
  .omit({ courseId: true })
  .extend({ id: z.string().min(1) });

export const deleteLessonSchema = z.object({
  id: z.string().min(1, "Lesson id is required."),
});