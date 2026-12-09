"use client";

import { useCallback, useEffect, useState } from "react";

import { saveDraftCode } from "@/features/workspace/actions/save-draft-code";
import { resetLessonCode } from "@/features/workspace/actions/reset-lesson-code";

export function useAutoSaveCode(value: string) {
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");

  const save = useCallback(async (code: string) => {
    const formData = new FormData();
    formData.set("code", code);
    setStatus("saving");
    const result = await saveDraftCode(null, formData);
    setStatus(result.success ? "saved" : "error");
    return result;
  }, []);

  const reset = useCallback(async (code: string) => {
    const formData = new FormData();
    formData.set("code", code);
    setStatus("saving");
    const result = await resetLessonCode(null, formData);
    setStatus(result.success ? "saved" : "error");
    return result;
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      void save(value).catch((error: unknown) => {
        console.error("Failed to save draft code.", error);
        setStatus("error");
      });
    }, 500);
    return () => clearTimeout(timer);
  }, [value, save]);

  return { status, save, reset };
}