"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { saveDraftCode } from "@/features/workspace/actions/save-draft-code";
import { resetLessonCode } from "@/features/workspace/actions/reset-lesson-code";

export type SaveStatus = "idle" | "saving" | "saved" | "error";

export function useAutoSaveCode(
  value: string,
  lessonSlug: string,
  options: { enabled?: boolean } = {},
) {
  const enabled = options.enabled ?? true;
  const [status, setStatus] = useState<SaveStatus>("idle");
  const [savedAt, setSavedAt] = useState<Date | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const latestRequest = useRef(0);
  const valueRef = useRef(value);
  const lastSavedValue = useRef(value);
  const initialValue = useRef(value);
  const initialLessonSlug = useRef(lessonSlug);

  useEffect(() => {
    valueRef.current = value;
  }, [value]);

  const save = useCallback(
    async (nextValue = valueRef.current) => {
      if (!enabled) return null;
      const requestId = ++latestRequest.current;
      const formData = new FormData();
      formData.set("lessonSlug", lessonSlug);
      formData.set("code", nextValue);
      setStatus("saving");
      try {
        const result = await saveDraftCode(null, formData);
        if (requestId === latestRequest.current) {
          setStatus(result.success ? "saved" : "error");
          if (result.success) {
            lastSavedValue.current = nextValue;
            setSavedAt(new Date());
          }
        }
        return result;
      } catch (error) {
        if (requestId === latestRequest.current) {
          setStatus("error");
        }
        throw error;
      }
    },
    [enabled, lessonSlug],
  );

  const flush = useCallback(async () => {
    if (timer.current) {
      clearTimeout(timer.current);
      timer.current = null;
    }
    if (!enabled) return;
    if (valueRef.current === lastSavedValue.current) return;
    await save(valueRef.current);
  }, [enabled, save]);

  const reset = useCallback(async () => {
    if (!enabled) {
      return { success: false, message: "Draft changes are disabled in preview." };
    }
    if (timer.current) {
      clearTimeout(timer.current);
      timer.current = null;
    }
    setStatus("saving");
    const formData = new FormData();
    formData.set("lessonSlug", lessonSlug);
    try {
      const result = await resetLessonCode(null, formData);
      setStatus(result.success ? "saved" : "error");
      if (result.success) {
        lastSavedValue.current = valueRef.current;
        setSavedAt(new Date());
      }
      return result;
    } catch (error) {
      setStatus("error");
      throw error;
    }
  }, [enabled, lessonSlug]);

  useEffect(() => {
    if (!enabled) return;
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
  }, [enabled, value, lessonSlug, save]);

  return { status, savedAt, reset, flush };
}
