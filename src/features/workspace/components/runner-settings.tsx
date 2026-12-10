"use client";

import { Settings2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

import type {
  RustRunnerChannel,
  RustRunnerEdition,
  RustRunnerMode,
} from "@/features/workspace/types/workspace.types";

export type RunnerFormState = {
  edition: RustRunnerEdition;
  channel: RustRunnerChannel;
  mode: RustRunnerMode;
  stdin: string;
  crates: string;
};

export const defaultRunnerForm: RunnerFormState = {
  edition: "2021",
  channel: "stable",
  mode: "debug",
  stdin: "",
  crates: "",
};

function cratesError(crates: string): string | undefined {
  const entries = crates
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);
  if (entries.length > 10) return "Use at most 10 crates.";
  const invalid = entries.find(
    (entry) => !/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(entry),
  );
  return invalid ? `"${invalid}" is not a valid crate name.` : undefined;
}

export default function RunnerSettings({
  value,
  onChange,
}: {
  value: RunnerFormState;
  onChange: (next: RunnerFormState) => void;
}) {
  function update<K extends keyof RunnerFormState>(
    key: K,
    nextValue: RunnerFormState[K],
  ) {
    onChange({ ...value, [key]: nextValue });
  }

  const hasExtras = value.stdin.length > 0 || value.crates.trim().length > 0;
  const error = cratesError(value.crates);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          type="button"
          size="sm"
          variant="outline"
          aria-label={`Runner settings: ${value.channel}, edition ${value.edition}, ${value.mode}`}
          title={`${value.channel} · ${value.edition} · ${value.mode}`}
        >
          <Settings2 aria-hidden="true" />
          <span className="hidden sm:inline">Runner</span>
          {hasExtras && (
            <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
          )}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] max-w-xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Runner settings</DialogTitle>
          <DialogDescription>
            Configure how the Rust Playground compiles and runs your code. Changes
            apply to the next Run or Submit.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-3 sm:grid-cols-3">
          <label className="space-y-1.5 text-sm font-medium">
            <span>Edition</span>
            <Select
              value={value.edition}
              onChange={(event) =>
                update("edition", event.target.value as RustRunnerEdition)
              }
            >
              <option value="2015">2015</option>
              <option value="2018">2018</option>
              <option value="2021">2021</option>
              <option value="2024">2024</option>
            </Select>
          </label>

          <label className="space-y-1.5 text-sm font-medium">
            <span>Channel</span>
            <Select
              value={value.channel}
              onChange={(event) =>
                update("channel", event.target.value as RustRunnerChannel)
              }
            >
              <option value="stable">stable</option>
              <option value="beta">beta</option>
              <option value="nightly">nightly</option>
            </Select>
          </label>

          <label className="space-y-1.5 text-sm font-medium">
            <span>Mode</span>
            <Select
              value={value.mode}
              onChange={(event) =>
                update("mode", event.target.value as RustRunnerMode)
              }
            >
              <option value="debug">debug</option>
              <option value="release">release</option>
            </Select>
          </label>
        </div>

        <div>
          <label htmlFor="runner-stdin" className="text-sm font-medium">
            Standard input
          </label>
          <textarea
            id="runner-stdin"
            rows={4}
            value={value.stdin}
            onChange={(event) => update("stdin", event.target.value)}
            aria-describedby="runner-stdin-help"
            placeholder="Text passed to std::io::stdin()"
            className="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2 font-mono text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          />
          <p id="runner-stdin-help" className="mt-1 text-xs text-muted-foreground">
            Non-empty input switches the run to the Playground WebSocket API,
            which can deliver stdin.
          </p>
        </div>

        <div>
          <label htmlFor="runner-crates" className="text-sm font-medium">
            Crates
          </label>
          <Input
            id="runner-crates"
            value={value.crates}
            onChange={(event) => update("crates", event.target.value)}
            aria-describedby="runner-crates-help"
            aria-invalid={Boolean(error)}
            error={error}
            placeholder="rand, serde, regex"
            className="mt-1"
          />
          <p id="runner-crates-help" className="mt-1 text-xs text-muted-foreground">
            Comma-separated crate names available in the Playground (maximum 10).
          </p>
          {error ? (
            <p className="mt-1 text-sm text-danger" role="alert">
              {error}
            </p>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => onChange(defaultRunnerForm)}
          >
            Reset to defaults
          </Button>
          <DialogClose asChild>
            <Button type="button" size="sm">
              Done
            </Button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}
