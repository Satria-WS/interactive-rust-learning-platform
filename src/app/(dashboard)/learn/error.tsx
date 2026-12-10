"use client";

import { useEffect } from "react";

import { ErrorState } from "@/components/ui/error-state";

export default function LearnError({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error("Learn page error", error);
  }, [error]);

  return (
    <ErrorState
      title="Could not load your dashboard"
      description="Your progress is safe. Try loading the page again."
      reset={reset}
      backHref="/courses"
      backLabel="Browse courses"
    />
  );
}
