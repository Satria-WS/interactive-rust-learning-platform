"use client";

import { CheckCircle2, MinusCircle, XCircle } from "lucide-react";

import RustErrorExplainer from "@/components/rust-error-explainer";
import { ScrollArea } from "@/components/ui/scroll-area";
import { countTestResults } from "@/lib/cargo-test";
import type {
  RustExecutionResult,
  RustTestStatus,
} from "@/features/workspace/types/workspace.types";

function statusLabel(status: RustTestStatus): string {
  if (status === "passed") return "passed";
  if (status === "ignored") return "ignored";
  return "failed";
}

function statusClass(status: RustTestStatus): string {
  if (status === "passed") return "text-green-400";
  if (status === "ignored") return "text-zinc-400";
  return "text-red-400";
}

function statusIcon(status: RustTestStatus) {
  if (status === "passed") {
    return (
      <CheckCircle2
        className="mt-0.5 size-4 shrink-0 text-green-400"
        aria-hidden="true"
      />
    );
  }
  if (status === "ignored") {
    return (
      <MinusCircle
        className="mt-0.5 size-4 shrink-0 text-zinc-400"
        aria-hidden="true"
      />
    );
  }
  return (
    <XCircle
      className="mt-0.5 size-4 shrink-0 text-red-400"
      aria-hidden="true"
    />
  );
}

export default function TerminalOutputPane({
  result,
  mode,
}: {
  result: RustExecutionResult | null;
  mode: "run" | "submit" | null;
}) {
  if (!result) {
    return (
      <div className="flex h-full min-h-0 flex-col p-3">
        <h2 className="mb-3 text-sm font-bold">Output</h2>
        <p className="text-sm text-zinc-600">
          Run your code to see output here.
        </p>
      </div>
    );
  }

  const testCounts = countTestResults(result.tests);
  const hasTests = result.tests.length > 0;

  return (
    <div className="flex h-full min-h-0 flex-col p-3">
      <h2 className="mb-3 text-sm font-bold">Output</h2>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm">
        <span aria-live="polite">
          {mode === "submit" ? "Tests" : "Execution"}:{" "}
          {result.success ? "Passed" : "Failed"}
        </span>
        <span className="text-zinc-600">{result.executionTimeMs} ms</span>
      </div>
      <RustErrorExplainer stderr={result.stderr} />
      <ScrollArea className="min-h-0 flex-1 rounded-lg bg-zinc-950 p-4">
        {hasTests && (
          <section
            aria-label="Test results"
            className="mb-4 rounded-lg border border-zinc-700 p-3"
          >
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wide text-zinc-400">
              <span>Test results</span>
              <span
                className={
                  testCounts.failed > 0 ? "text-red-400" : "text-green-400"
                }
              >
                {testCounts.passed} passed
                {testCounts.failed > 0
                  ? ` · ${testCounts.failed} failed`
                  : ""}
                {testCounts.ignored > 0
                  ? ` · ${testCounts.ignored} ignored`
                  : ""}
              </span>
            </div>
            <ul className="space-y-1.5">
              {result.tests.map((test, index) => (
                <li
                  key={`${test.name}-${index}`}
                  className="flex items-start gap-2 text-sm"
                >
                  {statusIcon(test.status)}
                  <span className="min-w-0 flex-1 break-all font-mono text-zinc-100">
                    {test.name}
                  </span>
                  <span
                    className={`shrink-0 text-xs font-semibold uppercase ${statusClass(test.status)}`}
                  >
                    {statusLabel(test.status)}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}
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
    </div>
  );
}
