"use client";

import { CheckCircle2, Copy, Loader2, MinusCircle, XCircle } from "lucide-react";

import RustErrorExplainer from "@/components/rust-error-explainer";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { countTestResults, didAllTestsPass } from "@/lib/cargo-test";
import type {
  RustExecutionResult,
  RustTestStatus,
} from "@/types/rust-execution";

type PendingStatus = "idle" | "run" | "submit";

function statusLabel(status: RustTestStatus): string {
  if (status === "passed") return "passed";
  if (status === "ignored") return "ignored";
  return "failed";
}

function formatTestName(name: string): string {
  const lastSegment = name.split("::").at(-1) ?? name;
  return lastSegment
    .replace(/_/g, " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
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
  const testsPassed = result.success && didAllTestsPass(result.tests);
  const testSummary = testsPassed
    ? "All test cases passed"
    : testCounts.failed > 0
      ? "Some test cases failed"
      : testCounts.ignored > 0
        ? "Some test cases were ignored"
        : "Tests did not pass";
  const testTone = testsPassed
    ? "success"
    : testCounts.failed > 0 || !result.success
      ? "danger"
      : "warning";
  const testToneClasses =
    testTone === "success"
      ? {
          card: "border-success/30 bg-success-soft",
          text: "text-success",
        }
      : testTone === "danger"
        ? {
            card: "border-danger/30 bg-danger-soft",
            text: "text-danger",
          }
        : {
            card: "border-warning/30 bg-warning-soft",
            text: "text-warning",
          };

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
      {hasTests ? (
        <section aria-label="Test results" className="mb-3 space-y-3">
          <div
            className={`rounded-lg border p-4 ${testToneClasses.card}`}
          >
            <div className="flex items-start gap-3">
              {testsPassed ? (
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" aria-hidden="true" />
              ) : testTone === "warning" ? (
                <MinusCircle className="mt-0.5 size-5 shrink-0 text-warning" aria-hidden="true" />
              ) : (
                <XCircle className="mt-0.5 size-5 shrink-0 text-danger" aria-hidden="true" />
              )}
              <div className="min-w-0 flex-1">
                <p className={`font-semibold ${testToneClasses.text}`}>
                  {testSummary}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {testCounts.passed}/{result.tests.length} test cases passed
                  {testCounts.failed > 0 ? ` · ${testCounts.failed} failed` : ""}
                  {testCounts.ignored > 0 ? ` · ${testCounts.ignored} ignored` : ""}
                </p>
              </div>
              <span className="shrink-0 text-xs text-muted-foreground">
                {result.executionTimeMs} ms
              </span>
            </div>
            <div
              role="meter"
              aria-label="Test case outcomes"
              aria-valuemin={0}
              aria-valuemax={result.tests.length}
              aria-valuenow={testCounts.passed}
              aria-valuetext={`${testCounts.passed} passed, ${testCounts.failed} failed, ${testCounts.ignored} ignored`}
              className="mt-3 flex h-2 overflow-hidden rounded-full bg-surface-muted"
            >
              {testCounts.passed > 0 ? (
                <span
                  aria-hidden="true"
                  className="bg-success transition-[width]"
                  style={{ width: `${(testCounts.passed / result.tests.length) * 100}%` }}
                />
              ) : null}
              {testCounts.failed > 0 ? (
                <span
                  aria-hidden="true"
                  className="bg-danger transition-[width]"
                  style={{ width: `${(testCounts.failed / result.tests.length) * 100}%` }}
                />
              ) : null}
              {testCounts.ignored > 0 ? (
                <span
                  aria-hidden="true"
                  className="bg-muted-foreground/50 transition-[width]"
                  style={{ width: `${(testCounts.ignored / result.tests.length) * 100}%` }}
                />
              ) : null}
            </div>
          </div>

          <ul className="overflow-hidden rounded-lg border border-border bg-surface">
            {result.tests.map((test, index) => (
              <li
                key={`${test.name}-${index}`}
                className="flex items-center gap-3 border-b border-border px-3 py-3 last:border-b-0"
                style={{
                  animation: "test-row-in 280ms ease-out both",
                  animationDelay: `${Math.min(index * 55, 275)}ms`,
                }}
              >
                {statusIcon(test.status)}
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-foreground">
                    Test Case {index + 1}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-muted-foreground">
                    {formatTestName(test.name)}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2 py-1 text-xs font-semibold ${
                    test.status === "passed"
                      ? "bg-success-soft text-success"
                      : test.status === "ignored"
                        ? "bg-surface-muted text-muted-foreground"
                        : "bg-danger-soft text-danger"
                  }`}
                >
                  {statusLabel(test.status)}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm">
          <span>
            Execution: {result.success ? "Passed" : "Failed"}
          </span>
          <span className="text-muted-foreground">{result.executionTimeMs} ms</span>
        </div>
      )}

      <ScrollArea className="min-h-0 flex-1 rounded-lg bg-zinc-950 p-4">
        {result.stderr ? (
          <div className="mb-3">
            <RustErrorExplainer stderr={result.stderr} />
          </div>
        ) : null}
        <details className="group">
          <summary className="cursor-pointer text-xs font-semibold text-zinc-400 hover:text-zinc-200">
            View execution details
          </summary>
          <pre className="mt-3 whitespace-pre-wrap font-mono text-sm text-zinc-100">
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
        </details>
      </ScrollArea>
    </div>
  );
}
