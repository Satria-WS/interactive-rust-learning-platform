import { Skeleton } from "@/components/ui/skeleton";

export default function WorkspaceLoading() {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-border bg-surface px-4 py-3 sm:px-6">
        <div className="space-y-2">
          <Skeleton className="h-3 w-40" />
          <Skeleton className="h-5 w-56" />
        </div>
        <Skeleton className="h-9 w-28" />
      </div>
      <div className="grid min-h-0 flex-1 gap-2 p-2 lg:grid-cols-[26%_1fr_26%]">
        <div className="rounded-xl border border-border bg-surface p-4">
          <Skeleton className="h-4 w-40" />
          <div className="mt-4 space-y-2">
            {Array.from({ length: 8 }).map((_, index) => (
              <Skeleton key={index} className="h-3 w-full" />
            ))}
          </div>
        </div>
        <div className="hidden rounded-xl border border-border bg-surface p-2 lg:block">
          <Skeleton className="h-full w-full bg-zinc-900" />
        </div>
        <div className="hidden rounded-xl border border-border bg-surface p-4 lg:block">
          <Skeleton className="h-4 w-24" />
          <div className="mt-4 space-y-2">
            {Array.from({ length: 5 }).map((_, index) => (
              <Skeleton key={index} className="h-3 w-full" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
