"use client";

import { Component, useEffect, useRef, useState, useTransition } from "react";
import type { ReactNode } from "react";
import dynamic from "next/dynamic";
import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import Typography from "@mui/material/Typography";

import { learnMix, learnToken } from "@/components/learn/learn-styles";
import { Button } from "@/components/ui/button";
import InstructionPane from "@/features/workspace/components/instruction-pane";
import TerminalOutputPane from "@/features/workspace/components/terminal-output-pane";
import {
  workspaceClayButton,
  workspaceClaySurface,
} from "@/features/workspace/components/workspace-styles";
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
            sx={workspaceClayButton({ secondary: true })}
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
          sx={{ fontSize: "0.75rem", lineHeight: "1rem", fontWeight: 600, color: "warning.main" }}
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
          color: learnToken("ink-soft"),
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
            borderRadius: "999px",
            border: `2px solid ${learnMix("outline", 68)}`,
            backgroundColor: learnMix("surface", 86),
            px: 1.25,
            py: 0.25,
            fontFamily: (theme) => theme.fontFamilyMono,
            fontSize: "11px",
            fontWeight: 600,
            color: learnToken("ink-soft"),
            boxShadow: `inset 1px 1px 2px ${learnMix("surface", 95)}`,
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
          backgroundColor: learnToken("canvas"),
          px: 1,
          py: 1,
        }}
      >
        <Tabs
          value={activeTab}
          onChange={(_event, value: string) => handleValueChange(value)}
          variant="fullWidth"
          sx={{
            width: "100%",
            minHeight: 44,
            p: 0.5,
            borderRadius: "999px",
            border: `2px solid ${learnMix("outline", 68)}`,
            backgroundColor: learnMix("surface", 78),
            color: learnToken("ink-soft"),
            boxShadow: [
              `inset 2px 2px 5px ${learnMix("surface", 95)}`,
              `inset -2px -2px 5px ${learnMix("tangerine-dark", 8)}`,
              `4px 5px 0 ${learnMix("ink", 6)}`,
            ].join(", "),
            "& .MuiTabs-indicator": { display: "none" },
          }}
        >
          <Tab
            value="instructions"
            id="trigger-instructions"
            aria-controls="panel-instructions"
            label="Instructions"
            sx={{
              flex: 1,
              minHeight: 36,
              borderRadius: "999px",
              fontWeight: 700,
              fontSize: "0.8rem",
              textTransform: "none",
              color: learnToken("ink-soft"),
              transition:
                "background-color 150ms, color 150ms, box-shadow 150ms",
              "&.Mui-selected": {
                color: learnToken("ink"),
                backgroundColor: learnToken("surface"),
                boxShadow: [
                  `inset 0 2px 0 ${learnMix("surface", 95)}`,
                  `inset 0 -3px 0 ${learnMix("tangerine-dark", 8)}`,
                  `0 3px 0 ${learnMix("outline", 95)}`,
                  `0 6px 10px -8px ${learnMix("ink", 35)}`,
                ].join(", "),
              },
              "&:focus-visible": {
                outline: `3px solid ${learnToken("tangerine-dark")}`,
                outlineOffset: 2,
              },
            }}
          />
          <Tab
            value="code"
            id="trigger-code"
            aria-controls="panel-code"
            label="Code"
            sx={{
              flex: 1,
              minHeight: 36,
              borderRadius: "999px",
              fontWeight: 700,
              fontSize: "0.8rem",
              textTransform: "none",
              color: learnToken("ink-soft"),
              transition:
                "background-color 150ms, color 150ms, box-shadow 150ms",
              "&.Mui-selected": {
                color: learnToken("ink"),
                backgroundColor: learnToken("surface"),
                boxShadow: [
                  `inset 0 2px 0 ${learnMix("surface", 95)}`,
                  `inset 0 -3px 0 ${learnMix("tangerine-dark", 8)}`,
                  `0 3px 0 ${learnMix("outline", 95)}`,
                  `0 6px 10px -8px ${learnMix("ink", 35)}`,
                ].join(", "),
              },
              "&:focus-visible": {
                outline: `3px solid ${learnToken("tangerine-dark")}`,
                outlineOffset: 2,
              },
            }}
          />
          <Tab
            value="output"
            id="trigger-output"
            aria-controls="panel-output"
            label="Output"
            sx={{
              flex: 1,
              minHeight: 36,
              borderRadius: "999px",
              fontWeight: 700,
              fontSize: "0.8rem",
              textTransform: "none",
              color: learnToken("ink-soft"),
              transition:
                "background-color 150ms, color 150ms, box-shadow 150ms",
              "&.Mui-selected": {
                color: learnToken("ink"),
                backgroundColor: learnToken("surface"),
                boxShadow: [
                  `inset 0 2px 0 ${learnMix("surface", 95)}`,
                  `inset 0 -3px 0 ${learnMix("tangerine-dark", 8)}`,
                  `0 3px 0 ${learnMix("outline", 95)}`,
                  `0 6px 10px -8px ${learnMix("ink", 35)}`,
                ].join(", "),
              },
              "&:focus-visible": {
                outline: `3px solid ${learnToken("tangerine-dark")}`,
                outlineOffset: 2,
              },
            }}
          />
        </Tabs>
      </Box>
      {activeTab === "instructions" ? (
        <Box
          role="tabpanel"
          id="panel-instructions"
          aria-labelledby="trigger-instructions"
          sx={{
            mt: 0,
            minHeight: 0,
            flex: 1,
            overflow: "hidden",
            backgroundColor: learnToken("canvas"),
          }}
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
          sx={{
            mt: 0,
            minHeight: 0,
            flex: 1,
            overflow: "hidden",
            backgroundColor: learnToken("canvas"),
            p: 1,
          }}
        >
          <Box
            sx={{
              ...workspaceClaySurface("surface"),
              display: "flex",
              height: "100%",
              minHeight: 0,
              flexDirection: "column",
              overflow: "hidden",
              borderRadius: "22px",
            }}
          >
            <Box
              sx={{
                borderBottom: `2px solid ${learnMix("outline", 62)}`,
                backgroundColor: learnMix("butter", 16),
                px: 1.5,
                py: 1.25,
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
          sx={{
            mt: 0,
            minHeight: 0,
            flex: 1,
            overflow: "hidden",
            backgroundColor: learnToken("canvas"),
          }}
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
