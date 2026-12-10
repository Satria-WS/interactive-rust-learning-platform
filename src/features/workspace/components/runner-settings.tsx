"use client";

import { Settings2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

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

const selectClassName =
  "mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950";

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
            <span className="size-1.5 rounded-full bg-orange-600" aria-hidden="true" />
          )}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] max-w-xl overflow-y-auto">
        <div>
          <h2 className="text-lg font-bold">Runner settings</h2>
          <p className="mt-1 text-sm text-zinc-600">
            Configure how the Rust Playground compiles and runs your code.
            Changes apply to the next Run or Submit.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <label className="text-sm font-medium">
            Edition
            <select
              className={selectClassName}
              value={value.edition}
              onChange={(event) =>
                update("edition", event.target.value as RustRunnerEdition)
              }
            >
              <option value="2015">2015</option>
              <option value="2018">2018</option>
              <option value="2021">2021</option>
              <option value="2024">2024</option>
            </select>
          </label>

          <label className="text-sm font-medium">
            Channel
            <select
              className={selectClassName}
              value={value.channel}
              onChange={(event) =>
                update("channel", event.target.value as RustRunnerChannel)
              }
            >
              <option value="stable">stable</option>
              <option value="beta">beta</option>
              <option value="nightly">nightly</option>
            </select>
          </label>

          <label className="text-sm font-medium">
            Mode
            <select
              className={selectClassName}
              value={value.mode}
              onChange={(event) =>
                update("mode", event.target.value as RustRunnerMode)
              }
            >
              <option value="debug">debug</option>
              <option value="release">release</option>
            </select>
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
            className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950"
          />
          <p id="runner-stdin-help" className="mt-1 text-xs text-zinc-500">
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
            placeholder="rand, serde, regex"
            className="mt-1"
          />
          <p id="runner-crates-help" className="mt-1 text-xs text-zinc-500">
            Comma-separated crate names available in the Playground. For
            edition 2015 the runner adds the required `extern crate` lines.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 pt-4">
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
