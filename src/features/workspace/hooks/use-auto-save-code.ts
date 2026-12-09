"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { saveDraftCode } from "@/features/workspace/actions/save-draft-code";
import { resetLessonCode } from "@/features/workspace/actions/reset-lesson-code";

type SaveStatus = "idle" | "saving" | "saved" | "error";

export function useAutoSaveCode(value: string, lessonSlug: string) {
  const [status, setStatus] = useState<SaveStatus>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const initialValue = useRef(value);
  const initialLessonSlug = useRef(lessonSlug);

  const save = useCallback(async () => {
    const formData = new FormData();
    formData.set("lessonSlug", lessonSlug);
    formData.set("code", value);
    setStatus("saving");
    const result = await saveDraftCode(null, formData);
    setStatus(result.success ? "saved" : "error");
    return result;
  }, [lessonSlug, value]);

  const reset = useCallback(async () => {
    if (timer.current) clearTimeout(timer.current);
    const formData = new FormData();
    formData.set("lessonSlug", lessonSlug);
    setStatus("saving");
    try {
      const result = await resetLessonCode(null, formData);
      setStatus(result.success ? "saved" : "error");
      return result;
    } catch (error) {
      setStatus("error");
      throw error;
    }
  }, [lessonSlug]);

  useEffect(() => {
    if (
      value === initialValue.current &&
      lessonSlug === initialLessonSlug.current
    ) {
      return;
    }

    timer.current = setTimeout(() => {
      void save().catch((error: unknown) => {
        console.error("Failed to save draft code.", error);
        setStatus("error");
      });
    }, 500);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [value, lessonSlug, save]);

  return { status, reset };
}
