"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Code2,
  Loader2,
  Play,
  RotateCcw,
  Send,
} from "lucide-react";
import Confetti from "canvas-confetti";
import { toast } from "sonner";
import {
  Panel,
  PanelGroup,
  PanelResizeHandle,
} from "react-resizable-panels";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Kbd } from "@/components/ui/kbd";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { runRustCode } from "@/features/workspace/actions/run-rust-code";
import { submitLessonSolution } from "@/features/workspace/actions/submit-lesson-solution";
import { useAutoSaveCode } from "@/features/workspace/hooks/use-auto-save-code";
import {
  usePrefersReducedMotion,
  useViewportMatch,
} from "@/features/workspace/hooks/use-viewport";
import InstructionPane from "@/features/workspace/components/instruction-pane";
import WorkspaceHeader from "@/features/workspace/components/workspace-header";
import RustMonacoEditor from "@/features/workspace/components/rust-monaco-editor";
import RunnerSettings, {
  defaultRunnerForm,
  type RunnerFormState,
} from "@/features/workspace/components/runner-settings";
import TerminalOutputPane from "@/features/workspace/components/terminal-output-pane";
import { getCodingBackHref } from "@/features/workspace/lib/workspace-navigation";
import type { AchievementAward } from "@/lib/gamification";
import type { LessonNavigation as LessonNavigationData } from "@/types/lesson-navigation";
import type { RustExecutionResult } from "@/types/rust-execution";
import { didAllTestsPass } from "@/lib/cargo-test";

type PendingAction = "run" | "submit" | "reset" | null;
type MobileTab = "instructions" | "code" | "output";

export default function WorkspaceShell({
  lesson,
  navigation,
  learner,
  stats,
  previewMode = false,
}: {
  lesson: {
    slug: string;
    title: string;
    courseTitle: string;
    moduleTitle: string;
    contentMarkdown: string;
    starterCode: string;
    initialCode: string;
    hints: string[];
    xpReward: number;
    status: string | null;
    attemptsCount: number;
    courseSlug?: string;
  };
  navigation: LessonNavigationData;
  learner: { name: string; role: string };
  stats: { totalXp: number; currentStreak: number };
  previewMode?: boolean;
}) {
  const router = useRouter();
  const { mounted, matches: isMobile } = useViewportMatch("(max-width: 1023px)");
  const reducedMotion = usePrefersReducedMotion();
  const [code, setCode] = useState(lesson.initialCode);
  const [runner, setRunner] = useState<RunnerFormState>(defaultRunnerForm);
  const [pendingAction, setPendingAction] = useState<PendingAction>(null);
  const [output, setOutput] = useState<RustExecutionResult | null>(null);
  const [outputMode, setOutputMode] = useState<"run" | "submit" | null>(null);
  const [outcome, setOutcome] = useState<"idle" | "passed" | "failed">("idle");
  const [message, setMessage] = useState("");
  const [passed, setPassed] = useState(false);
  const [xpEarned, setXpEarned] = useState(0);
  const [awardedBadges, setAwardedBadges] = useState<AchievementAward[]>([]);
  const [completionOpen, setCompletionOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<MobileTab>("instructions");
  const autosave = useAutoSaveCode(code, lesson.slug, {
    enabled: !previewMode,
  });

  const completed = Boolean(passed || lesson.status === "COMPLETED");

  useEffect(() => {
    const handlePageHide = () => {
      void autosave.flush();
    };
    window.addEventListener("pagehide", handlePageHide);
    return () => window.removeEventListener("pagehide", handlePageHide);
  }, [autosave]);

  useEffect(() => {
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      if (autosave.status !== "saving") return;
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [autosave.status]);

  const getFormData = useCallback(() => {
    const formData = new FormData();
    formData.set("lessonSlug", lesson.slug);
    formData.set("code", code);
    formData.set("edition", runner.edition);
    formData.set("channel", runner.channel);
    formData.set("mode", runner.mode);
    formData.set("stdin", runner.stdin);
    formData.set("crates", runner.crates);
    return formData;
  }, [code, lesson.slug, runner]);

  const handleRun = useCallback(async () => {
    if (pendingAction || previewMode) return;
    setPendingAction("run");
    setOutputMode("run");
    setOutput(null);
    setOutcome("idle");
    setMessage("");
    setActiveTab("output");
    try {
      const response = await runRustCode(null, getFormData());
      setMessage(response.message);
      const runTestsPassed =
        (response.data?.tests.length ?? 0) > 0
          ? didAllTestsPass(response.data?.tests ?? [])
          : response.data?.success;
      setOutcome(runTestsPassed ? "passed" : "failed");
      setOutput(
        response.data ?? {
          stdout: "",
          stderr: response.message,
          success: false,
          executionTimeMs: 0,
          tests: [],
        },
      );
    } catch (error) {
      console.error("Could not run lesson code.", error);
      setOutcome("failed");
      setMessage("Could not reach the Rust runner. Please try again.");
      setOutput({
        stdout: "",
        stderr: "The Rust runner request failed.",
        success: false,
        executionTimeMs: 0,
        tests: [],
      });
    } finally {
      setPendingAction(null);
    }
  }, [getFormData, pendingAction, previewMode]);

  const handleSubmit = useCallback(async () => {
    if (pendingAction || previewMode) return;
    setPendingAction("submit");
    setOutputMode("submit");
    setOutput(null);
    setOutcome("idle");
    setMessage("");
    setActiveTab("output");
    try {
      const response = await submitLessonSolution(null, getFormData());
      setMessage(response.message);
      setOutput(response.data ?? null);
      const didPass = Boolean(response.data?.passed);
      setOutcome(didPass ? "passed" : "failed");
      setPassed(didPass);
      if (didPass) {
        setXpEarned(response.data?.xpEarned ?? 0);
        setAwardedBadges(response.data?.awardedBadges ?? []);
        setCompletionOpen(true);
        toast.success(response.message);
        if (!reducedMotion) {
          void Confetti({
            particleCount: 90,
            spread: 85,
            origin: { y: 0.62 },
            colors: ["#c2410c", "#22c55e", "#f59e0b", "#3b82f6"],
          });
        }
        router.refresh();
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      console.error("Could not submit lesson solution.", error);
      setOutcome("failed");
      setMessage("Could not submit this solution. Please try again.");
      toast.error("Could not submit this solution. Please try again.");
      setPassed(false);
      setOutput({
        stdout: "",
        stderr: "The submission request failed.",
        success: false,
        executionTimeMs: 0,
        tests: [],
      });
    } finally {
      setPendingAction(null);
    }
  }, [getFormData, pendingAction, previewMode, router, reducedMotion]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!(event.ctrlKey || event.metaKey) || event.key !== "Enter") return;
      if (previewMode || pendingAction) return;
      if (document.querySelector("[role='dialog']")) return;

      const target = event.target as HTMLElement | null;
      const insideEditor = target?.closest(".monaco-editor");
      if (
        !insideEditor &&
        target?.closest("input, textarea, select, [contenteditable='true']")
      ) {
        return;
      }

      event.preventDefault();
      if (event.shiftKey) {
        void handleSubmit();
      } else {
        void handleRun();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleRun, handleSubmit, pendingAction, previewMode]);

  async function confirmReset() {
    setPendingAction("reset");
    setMessage("");
    try {
      const response = await autosave.reset();
      setMessage(response.message);
      if (response.success) {
        setCode(lesson.starterCode);
        setOutput(null);
        setOutputMode(null);
        setOutcome("idle");
        setPassed(false);
        toast.success("Code reset to the starter template.");
      }
    } catch (error) {
      console.error("Could not reset lesson code.", error);
      setMessage("Could not reset the code. Please try again.");
      toast.error("Could not reset the code. Please try again.");
    } finally {
      setPendingAction(null);
      setResetOpen(false);
    }
  }

  function renderActionBar(extraClassName?: string) {
    if (previewMode) return null;
    return (
      <div className={`flex flex-wrap items-center gap-2 ${extraClassName ?? ""}`}>
        <RunnerSettings value={runner} onChange={setRunner} />
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={pendingAction !== null}
          onClick={() => setResetOpen(true)}
        >
          {pendingAction === "reset" ? (
            <Loader2 className="animate-spin" aria-hidden="true" />
          ) : (
            <RotateCcw aria-hidden="true" />
          )}
          Reset
        </Button>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          disabled={pendingAction !== null}
          onClick={handleRun}
          aria-keyshortcuts="Control+Enter"
          title="Run code (Ctrl+Enter)"
        >
          {pendingAction === "run" ? (
            <Loader2 className="animate-spin" aria-hidden="true" />
          ) : (
            <Play aria-hidden="true" />
          )}
          Run
        </Button>
        <Button
          type="button"
          size="sm"
          disabled={pendingAction !== null}
          onClick={handleSubmit}
          aria-keyshortcuts="Control+Shift+Enter"
          title="Submit solution (Ctrl+Shift+Enter)"
        >
          {pendingAction === "submit" ? (
            <Loader2 className="animate-spin" aria-hidden="true" />
          ) : (
            <Send aria-hidden="true" />
          )}
          Submit
        </Button>
      </div>
    );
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
          {autosave.status === "saving"
            ? "Saving draft…"
            : autosave.status === "saved"
              ? "Draft saved"
              : autosave.status === "error"
                ? "Draft save failed"
                : "Draft autosave"}
        </span>
        {lesson.attemptsCount > 0 ? (
          <span>{lesson.attemptsCount} previous attempts</span>
        ) : null}
        <span className="hidden rounded border border-border bg-surface-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground sm:inline">
          {runner.channel} · {runner.edition} · {runner.mode}
        </span>
      </div>
    );
  }

  function renderEditor() {
    return (
      <div className="flex h-full min-h-0 flex-col bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-3 py-2">
          {renderSaveStatus()}
          <div className="hidden lg:flex">{renderActionBar()}</div>
        </div>
        <div className="flex min-h-0 flex-1 flex-col bg-zinc-950 px-3 py-2 text-sm text-zinc-400">
          <div className="flex items-center justify-between pb-2 text-xs">
            <span className="inline-flex items-center gap-1.5">
              <Code2 className="size-3.5" aria-hidden="true" />
              main.rs
            </span>
            <span className="hidden 2xl:inline text-zinc-500">
              <Kbd>Ctrl</Kbd> + <Kbd>Enter</Kbd>
            </span>
          </div>
          <div className="min-h-0 flex-1">
            <RustMonacoEditor
              code={code}
              onChange={setCode}
              path={`karatrust/workspace/${lesson.slug}.rs`}
              readOnly={previewMode}
            />
          </div>
        </div>
        <div className="flex min-h-11 flex-wrap items-center justify-between gap-3 border-t border-border px-3 py-2">
          <p role="status" className="text-sm text-foreground" aria-live="polite">
            {previewMode
              ? "Preview mode — publish the course to enable Run and Submit."
              : message ||
                (completed
                  ? "Lesson completed"
                  : `Complete the tests to earn ${lesson.xpReward} XP`)}
          </p>
          <div className="flex shrink-0 items-center gap-2">
            {completed ? (
              <Badge variant="success">
                <CheckCircle2 aria-hidden="true" />
                Completed
              </Badge>
            ) : null}
            {completed && navigation.next ? (
              <Button asChild size="sm">
                <Link href={`/workspace/${navigation.next.slug}`}>
                  Next lesson →
                </Link>
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    );
  }

  function renderDesktop() {
    return (
      <div className="flex min-h-0 flex-1">
        <PanelGroup
          autoSaveId={`workspace-${lesson.slug}`}
          direction="horizontal"
          className="min-h-0 flex-1"
        >
          <Panel defaultSize={26} minSize={18}>
            <InstructionPane
              contentMarkdown={lesson.contentMarkdown}
              hints={lesson.hints}
              lessonSlug={lesson.slug}
              hasRunResult={output !== null}
            />
          </Panel>
          <PanelResizeHandle
            aria-label="Resize instructions and editor panes"
            className="z-10 h-full w-2 bg-border transition-colors hover:bg-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            hitAreaMargins={{ coarse: 15, fine: 5 }}
          />
          <Panel defaultSize={48} minSize={30}>
            {renderEditor()}
          </Panel>
          <PanelResizeHandle
            aria-label="Resize editor and output panes"
            className="z-10 h-full w-2 bg-border transition-colors hover:bg-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            hitAreaMargins={{ coarse: 15, fine: 5 }}
          />
          <Panel defaultSize={26} minSize={18}>
            <TerminalOutputPane
              result={output}
              mode={outputMode}
              status={pendingAction === "run" || pendingAction === "submit" ? pendingAction : "idle"}
              outcome={outcome}
            />
          </Panel>
        </PanelGroup>
      </div>
    );
  }

  function renderMobile() {
    return (
      <div className="flex min-h-0 flex-1 flex-col">
        <Tabs
          value={activeTab}
          onValueChange={(value) => setActiveTab(value as MobileTab)}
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
          <TabsContent value="instructions" className="mt-0 min-h-0 flex-1 overflow-hidden">
            <InstructionPane
              contentMarkdown={lesson.contentMarkdown}
              hints={lesson.hints}
              lessonSlug={lesson.slug}
              hasRunResult={output !== null}
            />
          </TabsContent>
          <TabsContent value="code" className="mt-0 min-h-0 flex-1 overflow-hidden">
            <div className="flex h-full min-h-0 flex-col bg-surface">
              <div className="border-b border-border px-3 py-2">{renderSaveStatus()}</div>
              <div className="min-h-0 flex-1 bg-zinc-950">
                <RustMonacoEditor
                  code={code}
                  onChange={setCode}
                  path={`karatrust/workspace/${lesson.slug}.rs`}
                  readOnly={previewMode}
                />
              </div>
            </div>
          </TabsContent>
          <TabsContent value="output" className="mt-0 min-h-0 flex-1 overflow-hidden">
            <TerminalOutputPane
              result={output}
              mode={outputMode}
              status={pendingAction === "run" || pendingAction === "submit" ? pendingAction : "idle"}
              outcome={outcome}
            />
          </TabsContent>
        </Tabs>

        <div className="shrink-0 border-t border-border bg-surface p-3">
          <div className="mb-2 flex items-center justify-between gap-3">
            <p role="status" className="text-xs text-muted-foreground" aria-live="polite">
              {previewMode
                ? "Preview mode — Run and Submit are disabled."
                : message || (completed ? "Lesson completed" : `Earn ${lesson.xpReward} XP`)}
            </p>
            {completed && !previewMode ? (
              <Badge variant="success">
                <CheckCircle2 aria-hidden="true" />
                Completed
              </Badge>
            ) : null}
          </div>
          {renderActionBar()}
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-0 flex-col bg-background">
      <WorkspaceHeader
        learner={learner}
        stats={stats}
        courseTitle={lesson.courseTitle}
        moduleTitle={lesson.moduleTitle}
        lessonSlug={lesson.slug}
        lessonTitle={lesson.title}
        courseHref={getCodingBackHref(lesson.courseSlug, previewMode)}
        lessons={navigation.lessons}
        onLessonSelect={(slug) => router.push(`/workspace/${slug}`)}
      />

      {!mounted ? (
        <div className="flex min-h-0 flex-1 items-center justify-center">
          <Loader2 className="size-6 animate-spin text-brand" aria-label="Loading workspace" />
        </div>
      ) : isMobile ? (
        renderMobile()
      ) : (
        renderDesktop()
      )}

      <ConfirmDialog
        open={resetOpen && !previewMode}
        onOpenChange={setResetOpen}
        title="Reset code to starter?"
        description="This replaces the editor and the saved draft with the lesson starter code. Your completed lesson status is kept."
        confirmLabel="Reset code"
        destructive
        pending={pendingAction === "reset"}
        onConfirm={() => {
          void confirmReset();
        }}
      />

      <Dialog open={completionOpen && !previewMode} onOpenChange={setCompletionOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Lesson complete</DialogTitle>
            <DialogDescription>
              Tests passed. Your progress and XP have been recorded.
            </DialogDescription>
          </DialogHeader>
          <div className="rounded-lg bg-success-soft p-4 text-success">
            <p className="flex items-center gap-2 font-semibold">
              <CheckCircle2 aria-hidden="true" />
              +{xpEarned} XP earned
            </p>
            {awardedBadges.length > 0 ? (
              <ul className="mt-2 space-y-1 text-sm">
                {awardedBadges.map((badge) => (
                  <li key={badge.slug}>Badge unlocked: {badge.title}</li>
                ))}
              </ul>
            ) : null}
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setCompletionOpen(false)}>
              Stay here
            </Button>
            {navigation.next ? (
              <Button asChild>
                <Link href={`/workspace/${navigation.next.slug}`}>Next lesson →</Link>
              </Button>
            ) : (
              <Button asChild>
                <Link href="/learn">Back to Learn</Link>
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <div className="sr-only" aria-live="polite">
        {message}
      </div>
    </div>
  );
}
