"use client";

import { CheckCircle2, Copy, Loader2, MinusCircle, XCircle } from "lucide-react";

import RustErrorExplainer from "@/components/rust-error-explainer";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { countTestResults, didAllTestsPass } from "@/lib/cargo-test";
import type {
  RustExecutionResult,
  RustTestStatus,
} from "@/features/workspace/types/workspace.types";

type PendingStatus = "idle" | "run" | "submit";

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

function errorHeading(stderr: string) {
  return /\berror(\[E\d+\])?:/i.test(stderr) ? "Compiler output" : "Error output";
}

export default function TerminalOutputPane({
  result,
  status = "idle",
  outcome = "idle",
}: {
  result: RustExecutionResult | null;
  mode: "run" | "submit" | null;
  status?: PendingStatus;
  outcome?: "idle" | "passed" | "failed";
}) {
  const pending = status !== "idle";

  if (pending) {
    return (
      <div
        className="flex h-full min-h-0 flex-col p-3"
        aria-busy="true"
        aria-live="polite"
      >
        <h2 className="mb-3 text-sm font-bold">Output</h2>
        <div className="flex items-center gap-2 rounded-lg border border-border bg-surface-muted p-3 text-sm text-muted-foreground">
          <Loader2 className="size-4 animate-spin text-brand" aria-hidden="true" />
          {status === "submit" ? "Running tests…" : "Running code…"}
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="flex h-full min-h-0 flex-col p-3">
        <h2 className="mb-3 text-sm font-bold">Output</h2>
        <p className="text-sm text-muted-foreground">
          Run your code to see output here.
        </p>
      </div>
    );
  }

  const testCounts = countTestResults(result.tests);
  const hasTests = result.tests.length > 0;
  const hasOutput = Boolean(result.stdout || result.stderr);
  const testsPassed = didAllTestsPass(result.tests);

  async function copyOutput() {
    if (!result) return;
    const text = [result.stdout, result.stderr].filter(Boolean).join("\n\n");    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard access can be denied; the output remains selectable.
    }
  }

  return (
    <div
      className={`flex h-full min-h-0 flex-col p-3 ${
        outcome === "passed"
          ? "animate-[result-pop_450ms_ease-out]"
          : outcome === "failed"
            ? "animate-[result-shake_320ms_ease-out]"
            : ""
      }`}
      aria-live="polite"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-bold">Output</h2>
        {hasOutput ? (
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => void copyOutput()}
          >
            <Copy aria-hidden="true" />
            Copy
          </Button>
        ) : null}
      </div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm">
        <span>
          {hasTests ? "Tests" : "Execution"}:{" "}
          {hasTests
            ? testsPassed
              ? "Passed"
              : "Failed"
            : result.success
              ? "Passed"
              : "Failed"}
        </span>
        <span className="text-muted-foreground">{result.executionTimeMs} ms</span>
      </div>

      <div className="mb-2 max-h-40 shrink-0 overflow-y-auto">
        <RustErrorExplainer stderr={result.stderr} />
      </div>

      <ScrollArea className="min-h-0 flex-1 rounded-lg bg-zinc-950 p-4">
        {hasTests ? (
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
                {testCounts.failed > 0 ? ` · ${testCounts.failed} failed` : ""}
                {testCounts.ignored > 0 ? ` · ${testCounts.ignored} ignored` : ""}
              </span>
            </div>
            <ul className="space-y-1.5">
              {result.tests.map((test, index) => (
                <li
                  key={`${test.name}-${index}`}
                  className="flex items-start gap-2 text-sm"
                  style={{
                    animation: "test-row-in 280ms ease-out both",
                    animationDelay: `${Math.min(index * 55, 275)}ms`,
                  }}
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
        ) : null}

        <pre className="whitespace-pre-wrap font-mono text-sm text-zinc-100">
          {result.stdout ? (
            <>
              <span className="mb-1 block font-sans text-xs font-semibold text-zinc-400">
                Standard output
              </span>
              {result.stdout}
            </>
          ) : null}
          {result.stderr ? (
            <>
              <span className="mb-1 mt-4 block font-sans text-xs font-semibold text-zinc-400">
                {errorHeading(result.stderr)}
              </span>
              {result.stderr}
            </>
          ) : null}
          {result.exitDetail ? (
            <>
              <span className="mb-1 mt-4 block font-sans text-xs font-semibold text-zinc-400">
                Exit status
              </span>
              {result.exitDetail}
            </>
          ) : null}
          {!hasOutput && !result.exitDetail && !hasTests ? "No output." : null}
        </pre>
      </ScrollArea>
    </div>
  );
}
