"use client";

import { Component, useEffect, useRef, useState, useTransition } from "react";
import type { ReactNode } from "react";
import dynamic from "next/dynamic";
import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import Typography from "@mui/material/Typography";

import { Button } from "@/components/ui/button";
import InstructionPane from "@/features/workspace/components/instruction-pane";
import TerminalOutputPane from "@/features/workspace/components/terminal-output-pane";
import type { SaveStatus } from "@/features/workspace/hooks/use-auto-save-code";
import type { RunnerFormState } from "@/features/workspace/components/runner-settings";
import type { RustExecutionResult } from "@/types/rust-execution";

export type MobileWorkspaceTab = "instructions" | "code" | "output";

const MOBILE_WORKSPACE_TAB_VALUES: readonly string[] = [
  "instructions",
  "code",
  "output",
];

/** Validates a tab value before it is stored as the selected tab. */
export function isMobileWorkspaceTab(value: string): value is MobileWorkspaceTab {
  return MOBILE_WORKSPACE_TAB_VALUES.includes(value);
}

const LazyRustMonacoEditor = dynamic(
  () => import("@/features/workspace/components/rust-monaco-editor"),
  {
    ssr: false,
    loading: () => (
      <Skeleton
        variant="rectangular"
        animation="pulse"
        aria-label="Loading code editor"
        sx={{
          width: "100%",
          height: "100%",
          borderRadius: 0,
          bgcolor: "terminal.background",
        }}
      />
    ),
  },
);

class DynamicPanelBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError(): { failed: boolean } {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <Box
          sx={{
            display: "flex",
            height: "100%",
            minHeight: 0,
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 1.5,
            p: 2,
            textAlign: "center",
          }}
        >
          <Typography
            component="p"
            sx={{ fontSize: "0.875rem", lineHeight: "1.25rem", color: "error.main" }}
          >
            The code editor failed to load. Check your connection and try
            again.
          </Typography>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => this.setState({ failed: false })}
          >
            Try again
          </Button>
        </Box>
      );
    }
    return this.props.children;
  }
}

export type MobileWorkspaceTabsProps = {
  contentMarkdown: string;
  hints: string[];
  lessonSlug: string;
  hasRunResult: boolean;
  code: string;
  onCodeChange: (code: string) => void;
  editorPath: string;
  editorReadOnly: boolean;
  previewMode: boolean;
  saveStatus: SaveStatus;
  attemptsCount: number;
  runner: RunnerFormState;
  output: RustExecutionResult | null;
  outputMode: "run" | "submit" | null;
  outputStatus: "idle" | "run" | "submit";
  outcome: "idle" | "passed" | "failed";
  outputRequestCount: number;
};

export default function MobileWorkspaceTabs({
  contentMarkdown,
  hints,
  lessonSlug,
  hasRunResult,
  code,
  onCodeChange,
  editorPath,
  editorReadOnly,
  previewMode,
  saveStatus,
  attemptsCount,
  runner,
  output,
  outputMode,
  outputStatus,
  outcome,
  outputRequestCount,
}: MobileWorkspaceTabsProps) {
  const [, startTransition] = useTransition();
  const [activeTab, setActiveTab] = useState<MobileWorkspaceTab>("instructions");
  const handledOutputRequestRef = useRef(0);

  useEffect(() => {
    if (outputRequestCount <= handledOutputRequestRef.current) return;
    handledOutputRequestRef.current = outputRequestCount;
    startTransition(() => setActiveTab("output"));
  }, [outputRequestCount]);

  function handleValueChange(value: string) {
    if (!isMobileWorkspaceTab(value)) return;
    startTransition(() => setActiveTab(value));
  }

  function renderSaveStatus() {
    if (previewMode) {
      return (
        <Typography
          component="p"
          sx={{ fontSize: "0.75rem", lineHeight: "1rem", color: "warning.main" }}
        >
          Preview mode — Run and Submit are disabled.
        </Typography>
      );
    }
    return (
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          fontSize: "0.75rem",
          lineHeight: "1rem",
          color: "text.secondary",
        }}
      >
        <span aria-live="polite">
          {saveStatus === "saving"
            ? "Saving draft…"
            : saveStatus === "saved"
              ? "Draft saved"
              : saveStatus === "error"
                ? "Draft save failed"
                : "Draft autosave"}
        </span>
        {attemptsCount > 0 ? (
          <span>{attemptsCount} previous attempts</span>
        ) : null}
        <Box
          component="span"
          sx={{
            display: { xs: "none", sm: "inline" },
            borderRadius: "0.25rem",
            border: "1px solid",
            borderColor: "divider",
            bgcolor: "surfaceMuted",
            px: 1,
            py: 0.25,
            fontFamily: (theme) => theme.fontFamilyMono,
            fontSize: "11px",
            color: "text.secondary",
          }}
        >
          {runner.channel} · {runner.edition} · {runner.mode}
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ display: "flex", minHeight: 0, flex: 1, flexDirection: "column" }}>
      <Box
        sx={{
          borderBottom: "1px solid",
          borderColor: "divider",
          bgcolor: "background.paper",
          px: 1,
          py: 1,
        }}
      >
        <Tabs
          value={activeTab}
          onChange={(_event, value: string) => handleValueChange(value)}
          variant="fullWidth"
          sx={(theme) => ({
            width: "100%",
            minHeight: 40,
            p: 0.5,
            borderRadius: 2,
            bgcolor: theme.palette.surfaceMuted,
            color: theme.palette.text.secondary,
          })}
        >
          <Tab
            value="instructions"
            id="trigger-instructions"
            aria-controls="panel-instructions"
            label="Instructions"
            sx={{ flex: 1 }}
          />
          <Tab
            value="code"
            id="trigger-code"
            aria-controls="panel-code"
            label="Code"
            sx={{ flex: 1 }}
          />
          <Tab
            value="output"
            id="trigger-output"
            aria-controls="panel-output"
            label="Output"
            sx={{ flex: 1 }}
          />
        </Tabs>
      </Box>
      {activeTab === "instructions" ? (
        <Box
          role="tabpanel"
          id="panel-instructions"
          aria-labelledby="trigger-instructions"
          sx={{ mt: 0, minHeight: 0, flex: 1, overflow: "hidden" }}
        >
          <InstructionPane
            contentMarkdown={contentMarkdown}
            hints={hints}
            lessonSlug={lessonSlug}
            hasRunResult={hasRunResult}
          />
        </Box>
      ) : null}
      {activeTab === "code" ? (
        <Box
          role="tabpanel"
          id="panel-code"
          aria-labelledby="trigger-code"
          sx={{ mt: 0, minHeight: 0, flex: 1, overflow: "hidden" }}
        >
          <Box
            sx={{
              display: "flex",
              height: "100%",
              minHeight: 0,
              flexDirection: "column",
              bgcolor: "background.paper",
            }}
          >
            <Box
              sx={{
                borderBottom: "1px solid",
                borderColor: "divider",
                px: 1.5,
                py: 1,
              }}
            >
              {renderSaveStatus()}
            </Box>
            <Box sx={{ minHeight: 0, flex: 1, bgcolor: "terminal.background" }}>
              <DynamicPanelBoundary>
                <LazyRustMonacoEditor
                  code={code}
                  onChange={onCodeChange}
                  path={editorPath}
                  readOnly={editorReadOnly}
                />
              </DynamicPanelBoundary>
            </Box>
          </Box>
        </Box>
      ) : null}
      {activeTab === "output" ? (
        <Box
          role="tabpanel"
          id="panel-output"
          aria-labelledby="trigger-output"
          sx={{ mt: 0, minHeight: 0, flex: 1, overflow: "hidden" }}
        >
          <TerminalOutputPane
            result={output}
            mode={outputMode}
            status={outputStatus}
            outcome={outcome}
          />
        </Box>
      ) : null}
    </Box>
  );
}
