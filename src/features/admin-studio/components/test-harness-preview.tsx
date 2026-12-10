"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

import { executeRustCode, DEFAULT_RUNNER_OPTIONS } from "@/lib/rust-runner";

export default function TestHarnessPreview({
  code,
}: {
  code: string;
}) {
  const [open, setOpen] = useState(false);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<{ stdout: string; stderr: string } | null>(null);

  async function handleRun() {
    setRunning(true);
    try {
      const res = await executeRustCode(code, true, DEFAULT_RUNNER_OPTIONS);
      setResult({ stdout: res.stdout, stderr: res.stderr });
    } catch (error) {
      setResult({
        stdout: "",
        stderr: error instanceof Error ? error.message : "Failed to run the test harness.",
      });
    } finally {
      setRunning(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" onClick={() => setOpen(true)}>
          Preview test harness
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[80vh]">
        <Button type="button" onClick={handleRun} disabled={running}>
          {running ? "Running..." : "Run test harness"}
        </Button>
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
          </div>
        ) : (
          <p className="text-sm text-zinc-600">
            Click the button to run the test harness against the Rust Playground.
          </p>
        )}
      </DialogContent>
    </Dialog>
  );
}