import { z } from "zod";

export const hintsJsonSchema = z.array(z.string());

export const adminLessonSchema = z
  .object({
    id: z.string().optional(),
    moduleId: z.string().min(1),
    slug: z.string().min(1),
    title: z.string().min(1),
    lessonType: z.enum(["CODING", "QUIZ", "ARTICLE"]),
    contentMarkdown: z.string().min(1),
    starterCode: z.string(),
    solutionCode: z.string(),
    testHarnessCode: z.string(),
    expectedOutput: z
      .string()
      .nullable()
      .optional()
      .transform((value) => value?.trim() || null),
    hintsJson: hintsJsonSchema,
    xpReward: z.number().int().min(1),
    estimatedMinutes: z.number().int().min(1),
    quizPassingScore: z.number().int().min(1).max(100),
    orderIndex: z.number().int().min(1),
  })
  .superRefine((lesson, ctx) => {
    if (lesson.lessonType !== "CODING") return;

    const requiredFields = [
      ["starterCode", "Starter code is required for coding lessons."],
      ["solutionCode", "Solution code is required for coding lessons."],
    ] as const;

    for (const [field, message] of requiredFields) {
      if (lesson[field].trim().length === 0) {
        ctx.addIssue({ code: "custom", path: [field], message });
      }
    }

    if (lesson.expectedOutput === null && lesson.testHarnessCode.trim().length === 0) {
      ctx.addIssue({
        code: "custom",
        path: ["testHarnessCode"],
        message: "A test harness or expected output is required for coding lessons.",
      });
    }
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
export const adminQuizQuestionSchema = z
  .object({
    prompt: z.string().trim().min(1),
    type: z.enum(["SINGLE", "MULTIPLE"]),
    options: z.array(z.string().trim().min(1)).min(2).max(8),
    correct: z.array(z.number().int().min(0)).min(1),
    explanation: z.string().trim().optional().default(""),
  })
  .superRefine((question, ctx) => {
    const uniqueCorrect = new Set(question.correct);
    if (uniqueCorrect.size !== question.correct.length) {
      ctx.addIssue({
        code: "custom",
        message: "Correct answers must be unique.",
        path: ["correct"],
      });
    }
    if (question.correct.some((index) => index >= question.options.length)) {
      ctx.addIssue({
        code: "custom",
        message: "Correct answer index is out of range.",
        path: ["correct"],
      });
    }
    if (question.type === "SINGLE" && question.correct.length !== 1) {
      ctx.addIssue({
        code: "custom",
        message: "Single-choice questions need exactly one correct answer.",
        path: ["correct"],
      });
    }
  });

export const adminQuizQuestionsSchema = z
  .array(adminQuizQuestionSchema)
  .min(1)
  .max(50);

const learningPathFieldsSchema = z.object({
  slug: z.string().trim().min(1),
  title: z.string().trim().min(1),
  description: z.string().trim().min(1),
  difficulty: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED"]),
  orderIndex: z.number().int().min(1),
  isPublished: z.boolean(),
  courseIds: z.array(z.string().min(1)).min(1).max(100),
});

function validateUniqueCourseIds(
  path: { courseIds: string[] },
  ctx: z.RefinementCtx,
) {
  if (new Set(path.courseIds).size !== path.courseIds.length) {
    ctx.addIssue({
      code: "custom",
      path: ["courseIds"],
      message: "A learning path cannot contain the same course twice.",
    });
  }
}

export const createLearningPathSchema = learningPathFieldsSchema.superRefine(
  validateUniqueCourseIds,
);

export const updateLearningPathSchema = learningPathFieldsSchema
  .extend({ id: z.string().min(1) })
  .superRefine(validateUniqueCourseIds);
