"use client";

import { useEffect } from "react";

import { ErrorState } from "@/components/ui/error-state";

export default function WorkspaceError({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error("Workspace error", error);
  }, [error]);

  return (
    <ErrorState
      title="Workspace error"
      description="This lesson could not be loaded. Your saved draft is still stored if the lesson exists."
      reset={reset}
      backHref="/learn"
      backLabel="Back to Learn"
    />
  );
}
