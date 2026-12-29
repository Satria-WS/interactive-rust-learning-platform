"use client";

import Box from "@mui/material/Box";
import OutlinedInput from "@mui/material/OutlinedInput";
import Typography from "@mui/material/Typography";
import { Settings2 } from "lucide-react";

import {
  learnFieldLabelSx,
  learnFieldSx,
  learnMix,
  learnSelectFieldSx,
  learnToken,
} from "@/components/learn/learn-styles";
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
import {
  workspaceClayButton,
  workspaceClaySurface,
} from "@/features/workspace/components/workspace-styles";

import type {
  RustRunnerChannel,
  RustRunnerEdition,
  RustRunnerMode,
} from "@/types/rust-execution";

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

const fieldLabelSx = {
  ...learnFieldLabelSx,
  mb: 0,
} as const;

const helpTextSx = {
  mt: 0.75,
  fontSize: "0.75rem",
  lineHeight: 1.4,
  color: learnToken("ink-soft"),
} as const;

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
          sx={workspaceClayButton({ secondary: true })}
        >
          <Settings2 size={16} aria-hidden="true" />
          <Box component="span" sx={{ display: { xs: "none", sm: "inline" } }}>
            Runner
          </Box>
          {hasExtras && (
            <Box
              component="span"
              sx={{
                display: "inline-block",
                width: 6,
                height: 6,
                borderRadius: "9999px",
                bgcolor: learnToken("tangerine"),
              }}
              aria-hidden="true"
            />
          )}
        </Button>
      </DialogTrigger>
      <DialogContent
        sx={{
          ...workspaceClaySurface("surface"),
          maxHeight: "90vh",
          maxWidth: "36rem",
          overflowY: "auto",
          borderRadius: "28px",
        }}
      >
        <DialogHeader>
          <DialogTitle>Runner settings</DialogTitle>
          <DialogDescription>
            Configure how the Rust Playground compiles and runs your code. Changes
            apply to the next Run or Submit.
          </DialogDescription>
        </DialogHeader>

        <Box
          sx={{
            display: "grid",
            gap: 1.5,
            gridTemplateColumns: { xs: "1fr", sm: "repeat(3, minmax(0, 1fr))" },
          }}
        >
          <Box component="label" sx={{ display: "flex", flexDirection: "column", gap: 0.75 }}>
            <Typography component="span" sx={fieldLabelSx}>
              Edition
            </Typography>
            <Select
              value={value.edition}
              onChange={(event) =>
                update("edition", event.target.value as RustRunnerEdition)
              }
              sx={learnSelectFieldSx}
            >
              <option value="2015">2015</option>
              <option value="2018">2018</option>
              <option value="2021">2021</option>
              <option value="2024">2024</option>
            </Select>
          </Box>

          <Box component="label" sx={{ display: "flex", flexDirection: "column", gap: 0.75 }}>
            <Typography component="span" sx={fieldLabelSx}>
              Channel
            </Typography>
            <Select
              value={value.channel}
              onChange={(event) =>
                update("channel", event.target.value as RustRunnerChannel)
              }
              sx={learnSelectFieldSx}
            >
              <option value="stable">stable</option>
              <option value="beta">beta</option>
              <option value="nightly">nightly</option>
            </Select>
          </Box>

          <Box component="label" sx={{ display: "flex", flexDirection: "column", gap: 0.75 }}>
            <Typography component="span" sx={fieldLabelSx}>
              Mode
            </Typography>
            <Select
              value={value.mode}
              onChange={(event) =>
                update("mode", event.target.value as RustRunnerMode)
              }
              sx={learnSelectFieldSx}
            >
              <option value="debug">debug</option>
              <option value="release">release</option>
            </Select>
          </Box>
        </Box>

        <Box>
          <Typography component="label" htmlFor="runner-stdin" sx={fieldLabelSx}>
            Standard input
          </Typography>
          <OutlinedInput
            id="runner-stdin"
            multiline
            minRows={4}
            value={value.stdin}
            onChange={(event) => update("stdin", event.target.value)}
            aria-describedby="runner-stdin-help"
            placeholder="Text passed to std::io::stdin()"
            sx={{
              ...learnFieldSx,
              mt: 0.5,
              width: "100%",
              borderRadius: "16px",
              fontFamily: (theme) => theme.fontFamilyMono,
              fontSize: "0.875rem",
              "& .MuiOutlinedInput-notchedOutline": {
                borderRadius: "16px",
                borderColor: learnMix("outline", 95),
                borderWidth: 2,
              },
            }}
          />
          <Typography component="p" id="runner-stdin-help" sx={helpTextSx}>
            Non-empty input switches the run to the Playground WebSocket API,
            which can deliver stdin.
          </Typography>
        </Box>

        <Box>
          <Typography component="label" htmlFor="runner-crates" sx={fieldLabelSx}>
            Crates
          </Typography>
          <Input
            id="runner-crates"
            value={value.crates}
            onChange={(event) => update("crates", event.target.value)}
            aria-describedby="runner-crates-help"
            aria-invalid={Boolean(error)}
            error={error}
            placeholder="rand, serde, regex"
            sx={{ ...learnFieldSx, mt: 0.5 }}
          />
          <Typography component="p" id="runner-crates-help" sx={helpTextSx}>
            Comma-separated crate names available in the Playground (maximum 10).
          </Typography>
          {error ? (
            <Typography
              component="p"
              sx={{
                mt: 0.5,
                fontSize: "0.875rem",
                lineHeight: "1.25rem",
                color: "error.main",
              }}
              role="alert"
            >
              {error}
            </Typography>
          ) : null}
        </Box>

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1.5,
            borderTop: `2px solid ${learnMix("outline", 68)}`,
            pt: 2,
          }}
        >
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => onChange(defaultRunnerForm)}
            sx={workspaceClayButton({ secondary: true })}
          >
            Reset to defaults
          </Button>
          <DialogClose asChild>
            <Button type="button" size="sm" sx={workspaceClayButton()}>
              Done
            </Button>
          </DialogClose>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
