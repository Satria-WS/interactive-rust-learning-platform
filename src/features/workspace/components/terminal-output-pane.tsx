"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import type { RustExecutionResult } from "@/features/workspace/types/workspace.types";

export default function TerminalOutputPane({
  result,
  mode,
}: {
  result: RustExecutionResult | null;
  mode: "run" | "submit" | null;
}) {
  return (
    <div className="flex h-full min-h-0 flex-col p-3">
      <h2 className="mb-3 text-sm font-bold">Output</h2>
      {!result ? (
        <p className="text-sm text-zinc-600">Run your code to see output here.</p>
      ) : (
        <>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm">
            <span aria-live="polite">
              {mode === "submit" ? "Tests" : "Execution"}:{" "}
              {result.success ? "Passed" : "Failed"}
            </span>
            <span className="text-zinc-600">{result.executionTimeMs} ms</span>
          </div>
          <ScrollArea className="min-h-0 flex-1 rounded-lg bg-zinc-950 p-4">
            <pre className="whitespace-pre-wrap font-mono text-sm text-zinc-100">
              {result.stdout && (
                <>
                  <span className="mb-1 block font-sans text-xs font-semibold text-zinc-400">
                    Standard output
                  </span>
                  {result.stdout}
                </>
              )}
              {result.stderr && (
                <>
                  <span className="mb-1 mt-4 block font-sans text-xs font-semibold text-zinc-400">
                    Compiler output
                  </span>
                  {result.stderr}
                </>
              )}
              {!result.stdout && !result.stderr && "No output."}
            </pre>
          </ScrollArea>
        </>
      )}
    </div>
  );
}