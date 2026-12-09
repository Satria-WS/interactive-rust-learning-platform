import { z } from "zod";

export const runRustCodeSchema = z.object({
  code: z.string().min(1, "Code is required"),
});

export const submitLessonSolutionSchema = z.object({
  code: z.string().min(1, "Code is required"),
});

export const saveDraftCodeSchema = z.object({
  code: z.string().min(1, "Code is required"),
});

export const resetLessonCodeSchema = z.object({
  code: z.string().min(1, "Code is required"),
});