import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div
      className="flex min-h-dvh items-center justify-center bg-background"
      role="status"
      aria-live="polite"
    >
      <Loader2 className="size-8 animate-spin text-brand" aria-hidden="true" />
      <span className="sr-only">Loading KaratRust…</span>
    </div>
  );
}
