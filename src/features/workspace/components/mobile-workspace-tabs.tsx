"use client";

import { Component, useEffect, useRef, useState, useTransition } from "react";
import type { ReactNode } from "react";
import dynamic from "next/dynamic";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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

/** Validates a Radix tab value before it is stored as the selected tab. */
export function isMobileWorkspaceTab(value: string): value is MobileWorkspaceTab {
  return MOBILE_WORKSPACE_TAB_VALUES.includes(value);
}

const LazyRustMonacoEditor = dynamic(
  () => import("@/features/workspace/components/rust-monaco-editor"),
  {
    ssr: false,
    loading: () => (
      <div
        className="h-full animate-pulse bg-zinc-900"
        aria-label="Loading code editor"
      />
    ),
  },
);

/**
 * Surfaces a failed lazy panel import instead of rendering an empty,
 * successful-looking panel. Retry remounts the dynamic component.
 */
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
        <div className="flex h-full min-h-0 flex-col items-center justify-center gap-3 p-4 text-center">
          <p className="text-sm text-danger">
            The code editor failed to load. Check your connection and try
            again.
          </p>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => this.setState({ failed: false })}
          >
            Try again
          </Button>
        </div>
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
  /**
   * Incremented by WorkspaceShell when a run or submit starts. The tabs
   * switch to the Output panel in response without owning run state.
   */
  outputRequestCount: number;
};

/**
 * Mobile Instructions / Code / Output tabs for the lesson workspace.
 * Owns only the selected-tab state so switching tabs never re-renders
 * WorkspaceShell. Run/submit, autosave, and code state stay in the parent.
 */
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
        <p className="text-xs text-warning">
          Preview mode — Run and Submit are disabled.
        </p>
      );
    }
    return (
      <div className="flex items-center gap-3 text-xs text-muted-foreground">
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
        <span className="hidden rounded border border-border bg-surface-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground sm:inline">
          {runner.channel} · {runner.edition} · {runner.mode}
        </span>
      </div>
    );
  }

  return (
    <Tabs
      value={activeTab}
      onValueChange={handleValueChange}
      className="flex min-h-0 flex-1 flex-col"
    >
      <div className="border-b border-border bg-surface px-2 py-2">
        <TabsList className="w-full">
          <TabsTrigger value="instructions" className="flex-1">
            Instructions
          </TabsTrigger>
          <TabsTrigger value="code" className="flex-1">
            Code
          </TabsTrigger>
          <TabsTrigger value="output" className="flex-1">
            Output
          </TabsTrigger>
        </TabsList>
      </div>
      <TabsContent
        value="instructions"
        className="mt-0 min-h-0 flex-1 overflow-hidden"
      >
        <InstructionPane
          contentMarkdown={contentMarkdown}
          hints={hints}
          lessonSlug={lessonSlug}
          hasRunResult={hasRunResult}
        />
      </TabsContent>
      <TabsContent value="code" className="mt-0 min-h-0 flex-1 overflow-hidden">
        <div className="flex h-full min-h-0 flex-col bg-surface">
          <div className="border-b border-border px-3 py-2">{renderSaveStatus()}</div>
          <div className="min-h-0 flex-1 bg-zinc-950">
            <DynamicPanelBoundary>
              <LazyRustMonacoEditor
                code={code}
                onChange={onCodeChange}
                path={editorPath}
                readOnly={editorReadOnly}
              />
            </DynamicPanelBoundary>
          </div>
        </div>
      </TabsContent>
      <TabsContent value="output" className="mt-0 min-h-0 flex-1 overflow-hidden">
        <TerminalOutputPane
          result={output}
          mode={outputMode}
          status={outputStatus}
          outcome={outcome}
        />
      </TabsContent>
    </Tabs>
  );
}