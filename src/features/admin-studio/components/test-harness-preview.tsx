"use client";

import { useState } from "react";
import { Loader2, Play } from "lucide-react";

import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { runAdminTestHarness } from "@/features/admin-studio/actions/run-admin-test-harness";
import type { RustExecutionResult } from "@/features/workspace/types/workspace.types";

export default function TestHarnessPreview({
  lessonId,
  code,
}: {
  lessonId: string;
  code: string;
}) {
  const [open, setOpen] = useState(false);
  const [running, setRunning] = useState(false);
  const [message, setMessage] = useState("");
  const [result, setResult] = useState<RustExecutionResult | null>(null);

  async function handleRun() {
    setRunning(true);
    setMessage("");
    try {
      const response = await runAdminTestHarness(lessonId);
      setMessage(response.message);
      setResult(response.data ?? null);
    } finally {
      setRunning(false);
    }
  }

  if (!code.trim()) return null;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button type="button" variant="outline" size="sm">
          Preview test harness
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Preview test harness</DialogTitle>
          <DialogDescription>
            Runs the saved solution plus the hidden test harness through the Rust
            Playground. Use this to check that the tests compile and pass.
          </DialogDescription>
        </DialogHeader>

        <Button type="button" onClick={() => void handleRun()} disabled={running}>
          {running ? (
            <Loader2 className="animate-spin" aria-hidden="true" />
          ) : (
            <Play aria-hidden="true" />
          )}
          {running ? "Running…" : "Run test harness"}
        </Button>

        <div aria-live="polite">
          {message ? (
            <Alert variant={result?.success ? "success" : "warning"}>{message}</Alert>
          ) : (
            <p className="text-sm text-muted-foreground">
              The preview uses the last saved lesson code. Save your changes
              before running it.
            </p>
          )}
        </div>

        {result ? (
          <div className="space-y-4">
            <div>
              <h4 className="mb-2 text-sm font-semibold">Output</h4>
              <pre className="max-h-40 overflow-auto rounded-lg bg-zinc-950 p-3 text-sm text-orange-200">
                {result.stdout || "No output"}
              </pre>
            </div>
            <div>
              <h4 className="mb-2 text-sm font-semibold">Errors</h4>
              <pre className="max-h-40 overflow-auto rounded-lg bg-zinc-950 p-3 text-sm text-red-200">
                {result.stderr || "No errors"}
              </pre>
            </div>
            {result.tests.length > 0 ? (
              <div>
                <h4 className="mb-2 text-sm font-semibold">Tests</h4>
                <ul className="space-y-1 text-sm">
                  {result.tests.map((test, index) => (
                    <li key={`${test.name}-${index}`} className="flex justify-between gap-3">
                      <span className="break-all font-mono">{test.name}</span>
                      <span
                        className={
                          test.status === "passed"
                            ? "text-success"
                            : "text-danger"
                        }
                      >
                        {test.status}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
