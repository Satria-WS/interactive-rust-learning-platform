import Link from "next/link";
import { Compass } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function WorkspaceNotFound() {
  return (
    <div className="flex h-full min-h-dvh flex-col items-center justify-center bg-background px-6 py-12 text-center">
      <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-brand-soft text-brand">
        <Compass className="size-6" aria-hidden="true" />
      </div>
      <h1 className="text-xl font-bold text-foreground">Lesson not found</h1>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        This lesson does not exist or is no longer published. Your other drafts
        are safe.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Button asChild>
          <Link href="/learn">Back to Learn</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/courses">Browse courses</Link>
        </Button>
      </div>
    </div>
  );
}
