"use client";

import { useEffect } from "react";

import { ErrorState } from "@/components/ui/error-state";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Root error", error);
  }, [error]);

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-background px-6 py-12">
      <ErrorState
        title="Application error"
        description="Something went wrong before the page could render. Try again, or go back to the dashboard."
        reset={reset}
        backHref="/"
        backLabel="Go home"
      />
    </div>
  );
}
