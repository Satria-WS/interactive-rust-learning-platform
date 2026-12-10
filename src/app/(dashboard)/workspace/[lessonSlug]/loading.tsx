import { Card } from "@/components/ui/card";

export default function WorkspaceLoading() {
  return (
    <div className="flex h-screen flex-col gap-3">
      {/* Top bar placeholder */}
      <header className="flex h-16 items-center justify-between border-b border-zinc-200 bg-white px-4">
        <div className="space-y-2">
          <div className="h-5 w-48 rounded bg-zinc-200" />
          <div className="h-4 w-32 rounded bg-zinc-100" />
        </div>
        <div className="flex items-center gap-3">
          <div className="h-9 w-24 rounded bg-zinc-200" />
        </div>
      </header>

      {/* Main content - 3 pane layout */}
      <div className="flex h-full flex-col p-4 gap-3">
        {/* Left pane - Instructions */}
        <div className="h-1/2 rounded-lg border border-zinc-200 bg-white p-4">
          <div className="space-y-2">
            <div className="h-5 w-40 rounded bg-zinc-200" />
            <div className="space-y-1.5">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="h-3 w-full rounded bg-zinc-100" />
              ))}
            </div>
          </div>
        </div>

        {/* Middle pane - Code Editor */}
        <div className="flex h-1/2 flex-col gap-3 rounded-lg border border-zinc-200 bg-white p-2">
          <div className="flex h-8 items-center justify-between rounded px-2">
            <div className="h-4 w-20 rounded bg-zinc-200" />
          </div>
          <div className="flex-1 rounded bg-zinc-900 p-2">
            <div className="grid grid-cols-[50px_1fr] gap-2 p-2">
              {[...Array(20)].map((_, i) => (
                <div key={i} className="h-4 w-full rounded bg-zinc-800" />
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            <div className="h-9 flex-1 rounded-lg bg-zinc-100" />
            <div className="h-9 w-24 rounded-lg bg-zinc-100" />
          </div>
        </div>

        {/* Right pane - Terminal Output */}
        <div className="flex h-1/2 flex-col gap-3 rounded-lg border border-zinc-200 bg-white p-4">
          <div className="space-y-1.5">
            <div className="h-3 w-full rounded bg-zinc-100" />
            <div className="h-3 w-5/6 rounded bg-zinc-100" />
          </div>
          <div className="mt-auto flex gap-2">
            <div className="h-9 w-48 rounded-lg bg-zinc-100" />
            <div className="h-9 w-24 rounded-lg bg-zinc-100" />
          </div>
        </div>
      </div>
    </div>
  );
}
