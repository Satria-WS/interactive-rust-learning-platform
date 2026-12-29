"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import {
  CheckCircle2,
  Code2,
  Loader2,
  Play,
  RotateCcw,
  Send,
} from "lucide-react";
import Confetti from "canvas-confetti";
import {
  Panel,
  PanelGroup,
  PanelResizeHandle,
} from "react-resizable-panels";

import { learnMix, learnToken } from "@/components/learn/learn-styles";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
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
import { toast } from "@/components/ui/toast";
import { runRustCode } from "@/features/workspace/actions/run-rust-code";
import { submitLessonSolution } from "@/features/workspace/actions/submit-lesson-solution";
import { useAutoSaveCode } from "@/features/workspace/hooks/use-auto-save-code";
import {
  usePrefersReducedMotion,
  useViewportMatch,
} from "@/features/workspace/hooks/use-viewport";
import InstructionPane from "@/features/workspace/components/instruction-pane";
import MobileWorkspaceTabs from "@/features/workspace/components/mobile-workspace-tabs";
import WorkspaceHeader from "@/features/workspace/components/workspace-header";
import RustMonacoEditor from "@/features/workspace/components/rust-monaco-editor";
import RunnerSettings, {
  defaultRunnerForm,
  type RunnerFormState,
} from "@/features/workspace/components/runner-settings";
import TerminalOutputPane from "@/features/workspace/components/terminal-output-pane";
import {
  workspaceClayBadge,
  workspaceClayButton,
  workspaceClaySurface,
} from "@/features/workspace/components/workspace-styles";
import { getCodingBackHref } from "@/features/workspace/lib/workspace-navigation";
import type { AchievementAward } from "@/lib/gamification";
import type { LessonNavigation as LessonNavigationData } from "@/types/lesson-navigation";
import type { RustExecutionResult } from "@/types/rust-execution";
import { didAllTestsPass } from "@/lib/cargo-test";

type PendingAction = "run" | "submit" | "reset" | null;

const StyledPanelGroup = styled(PanelGroup)({
  minHeight: 0,
  flex: 1,
});

const StyledResizeHandle = styled(PanelResizeHandle)({
  position: "relative",
  zIndex: 10,
  height: "100%",
  width: 14,
  backgroundColor: "transparent",
  "&::before": {
    content: '""',
    position: "absolute",
    top: "50%",
    left: "50%",
    width: 5,
    height: "min(56px, 30%)",
    transform: "translate(-50%, -50%)",
    borderRadius: 999,
    backgroundColor: "var(--landing-outline)",
    boxShadow:
      "2px 2px 0 color-mix(in srgb, var(--landing-ink) 8%, transparent)",
    transition: "background-color 150ms",
  },
  "&:hover::before": {
    backgroundColor: "var(--landing-orange)",
  },
  "&:focus-visible": {
    outline: "2px solid",
    outlineColor: "var(--landing-tangerine-dark)",
    outlineOffset: -3,
    borderRadius: 999,
  },
});

const visuallyHidden = {
  border: 0,
  clip: "rect(0 0 0 0)",
  height: "1px",
  margin: "-1px",
  overflow: "hidden",
  padding: 0,
  position: "absolute",
  whiteSpace: "nowrap",
  width: "1px",
} as const;

function SpinnerIcon() {
  return (
    <Box
      component="span"
      aria-hidden="true"
      sx={{
        display: "inline-flex",
        animation: "spin 1s linear infinite",
      }}
    >
      <Loader2 size={16} aria-hidden="true" />
    </Box>
  );
}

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
  // Bumped when a run/submit starts so the mobile tabs switch to Output
  // without WorkspaceShell owning the selected-tab state.
  const [outputRequestCount, setOutputRequestCount] = useState(0);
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
    setOutputRequestCount((count) => count + 1);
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
    setOutputRequestCount((count) => count + 1);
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

  function renderActionBar() {
    if (previewMode) return null;
    return (
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 1,
        }}
      >
        <RunnerSettings value={runner} onChange={setRunner} />
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={pendingAction !== null}
          onClick={() => setResetOpen(true)}
          sx={workspaceClayButton({ secondary: true })}
        >
          {pendingAction === "reset" ? (
            <SpinnerIcon />
          ) : (
            <RotateCcw size={16} aria-hidden="true" />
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
          sx={workspaceClayButton({ secondary: true })}
        >
          {pendingAction === "run" ? (
            <SpinnerIcon />
          ) : (
            <Play size={16} aria-hidden="true" />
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
          sx={workspaceClayButton()}
        >
          {pendingAction === "submit" ? (
            <SpinnerIcon />
          ) : (
            <Send size={16} aria-hidden="true" />
          )}
          Submit
        </Button>
      </Box>
    );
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

  function renderEditor() {
    return (
      <Box
        sx={{
          display: "flex",
          height: "100%",
          minHeight: 0,
          flexDirection: "column",
          p: { md: 1 },
        }}
      >
        <Box
          sx={{
            ...workspaceClaySurface("surface"),
            display: "flex",
            minHeight: 0,
            flex: 1,
            flexDirection: "column",
            overflow: "hidden",
            borderRadius: "24px",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 1,
              borderBottom: `2px solid ${learnMix("outline", 62)}`,
              backgroundColor: learnMix("butter", 16),
              px: 1.5,
              py: 1.25,
            }}
          >
            {renderSaveStatus()}
            <Box sx={{ display: { xs: "none", lg: "flex" } }}>{renderActionBar()}</Box>
          </Box>
          <Box
            sx={{
              display: "flex",
              minHeight: 0,
              flex: 1,
              flexDirection: "column",
              bgcolor: "terminal.background",
              px: 1.5,
              py: 1,
              fontSize: "0.875rem",
              lineHeight: "1.25rem",
              color: "terminal.border",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                pb: 1,
                fontSize: "0.75rem",
                lineHeight: "1rem",
              }}
            >
              <Box
                component="span"
                sx={{ display: "inline-flex", alignItems: "center", gap: 0.75, fontWeight: 600 }}
              >
                <Code2 size={14} aria-hidden="true" />
                main.rs
              </Box>
              <Box
                component="span"
                sx={{
                  display: { xs: "none", sm: "inline" },
                  color: "grey.600",
                }}
              >
                <Kbd>Ctrl</Kbd> + <Kbd>Enter</Kbd>
              </Box>
            </Box>
            <Box sx={{ minHeight: 0, flex: 1 }}>
              <RustMonacoEditor
                code={code}
                onChange={setCode}
                path={`karatrust/workspace/${lesson.slug}.rs`}
                readOnly={previewMode}
              />
            </Box>
          </Box>
          <Box
            sx={{
              display: "flex",
              minHeight: 48,
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 1.5,
              borderTop: `2px solid ${learnMix("outline", 62)}`,
              backgroundColor: learnToken("surface"),
              px: 1.5,
              py: 1.25,
            }}
          >
            <Typography
              component="p"
              role="status"
              sx={{
                fontSize: "0.875rem",
                lineHeight: "1.25rem",
                fontWeight: 500,
                color: learnToken("ink"),
              }}
              aria-live="polite"
            >
              {previewMode
                ? "Preview mode — publish the course to enable Run and Submit."
                : message ||
                  (completed
                    ? "Lesson completed"
                    : `Complete the tests to earn ${lesson.xpReward} XP`)}
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexShrink: 0,
                alignItems: "center",
                gap: 1,
              }}
            >
              {completed ? (
                <Badge
                  variant="success"
                  sx={{
                    ...workspaceClayBadge("mint"),
                    color: "success.main",
                    borderColor: learnMix("mint", 55),
                  }}
                >
                  <CheckCircle2 size={14} aria-hidden="true" />
                  Completed
                </Badge>
              ) : null}
              {completed && navigation.next ? (
                <ButtonLink
                  size="sm"
                  href={`/workspace/${navigation.next.slug}`}
                  sx={workspaceClayButton()}
                >
                  Next lesson →
                </ButtonLink>
              ) : null}
            </Box>
          </Box>
        </Box>
      </Box>
    );
  }

  function renderDesktop() {
    return (
      <Box sx={{ display: "flex", minHeight: 0, flex: 1 }}>
        <StyledPanelGroup
          autoSaveId={`workspace-${lesson.slug}`}
          direction="horizontal"
        >
          <Panel defaultSize={26} minSize={18}>
            <InstructionPane
              contentMarkdown={lesson.contentMarkdown}
              hints={lesson.hints}
              lessonSlug={lesson.slug}
              hasRunResult={output !== null}
            />
          </Panel>
          <StyledResizeHandle
            aria-label="Resize instructions and editor panes"
            hitAreaMargins={{ coarse: 15, fine: 5 }}
          />
          <Panel defaultSize={48} minSize={30}>
            {renderEditor()}
          </Panel>
          <StyledResizeHandle
            aria-label="Resize editor and output panes"
            hitAreaMargins={{ coarse: 15, fine: 5 }}
          />
          <Panel defaultSize={26} minSize={18}>
            <TerminalOutputPane
              result={output}
              mode={outputMode}
              status={
                pendingAction === "run" || pendingAction === "submit"
                  ? pendingAction
                  : "idle"
              }
              outcome={outcome}
            />
          </Panel>
        </StyledPanelGroup>
      </Box>
    );
  }

  function renderMobile() {
    return (
      <Box sx={{ display: "flex", minHeight: 0, flex: 1, flexDirection: "column" }}>
        <MobileWorkspaceTabs
          contentMarkdown={lesson.contentMarkdown}
          hints={lesson.hints}
          lessonSlug={lesson.slug}
          hasRunResult={output !== null}
          code={code}
          onCodeChange={setCode}
          editorPath={`karatrust/workspace/${lesson.slug}.rs`}
          editorReadOnly={previewMode}
          previewMode={previewMode}
          saveStatus={autosave.status}
          attemptsCount={lesson.attemptsCount}
          runner={runner}
          output={output}
          outputMode={outputMode}
          outputStatus={
            pendingAction === "run" || pendingAction === "submit"
              ? pendingAction
              : "idle"
          }
          outcome={outcome}
          outputRequestCount={outputRequestCount}
        />

        <Box
          sx={{
            flexShrink: 0,
            borderTop: `2px solid ${learnMix("outline", 72)}`,
            backgroundColor: learnToken("surface"),
            boxShadow: `0 -4px 0 ${learnMix("ink", 5)}`,
            p: 1.5,
          }}
        >
          <Box
            sx={{
              mb: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 1.5,
            }}
          >
            <Typography
              component="p"
              role="status"
              sx={{
                fontSize: "0.75rem",
                lineHeight: "1rem",
                fontWeight: 600,
                color: learnToken("ink-soft"),
              }}
              aria-live="polite"
            >
              {previewMode
                ? "Preview mode — Run and Submit are disabled."
                : message ||
                  (completed ? "Lesson completed" : `Earn ${lesson.xpReward} XP`)}
            </Typography>
            {completed && !previewMode ? (
              <Badge
                variant="success"
                sx={{
                  ...workspaceClayBadge("mint"),
                  color: "success.main",
                  borderColor: learnMix("mint", 55),
                }}
              >
                <CheckCircle2 size={14} aria-hidden="true" />
                Completed
              </Badge>
            ) : null}
          </Box>
          {renderActionBar()}
        </Box>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: "flex",
        height: "100%",
        minHeight: 0,
        flexDirection: "column",
        backgroundColor: learnToken("canvas"),
        color: learnToken("ink"),
      }}
    >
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
        <Box sx={{ display: "flex", minHeight: 0, flex: 1, gap: 1 }}>
          <Box
            sx={{
              flex: 26,
              minWidth: 0,
              p: 2,
              display: "flex",
              flexDirection: "column",
              gap: 1.5,
            }}
          >
            <Skeleton animation="pulse" variant="rounded" sx={{ height: 12, width: 96 }} />
            <Skeleton animation="pulse" variant="rounded" sx={{ height: 32, width: "80%" }} />
            <Skeleton animation="pulse" variant="rounded" sx={{ height: 16, width: "100%" }} />
            <Skeleton animation="pulse" variant="rounded" sx={{ height: 16, width: "100%" }} />
            <Skeleton animation="pulse" variant="rounded" sx={{ height: 128, width: "100%", borderRadius: "16px" }} />
          </Box>
          <Box
            sx={{
              flex: 48,
              minWidth: 0,
              p: 2,
              display: "flex",
              flexDirection: "column",
              gap: 1.5,
            }}
          >
            <Skeleton animation="pulse" variant="rounded" sx={{ height: 12, width: 96 }} />
            <Skeleton animation="pulse" variant="rounded" sx={{ height: "100%", width: "100%", borderRadius: "16px" }} />
          </Box>
          <Box
            sx={{
              flex: 26,
              minWidth: 0,
              p: 2,
              display: "flex",
              flexDirection: "column",
              gap: 1.5,
            }}
          >
            <Skeleton animation="pulse" variant="rounded" sx={{ height: 12, width: 96 }} />
            <Skeleton animation="pulse" variant="rounded" sx={{ height: 96, width: "100%", borderRadius: "16px" }} />
          </Box>
        </Box>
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
        <DialogContent
          sx={{
            ...workspaceClaySurface("surface"),
            maxWidth: "32rem",
            borderRadius: "28px",
            p: 3,
          }}
        >
          <DialogHeader>
            <DialogTitle>Lesson complete</DialogTitle>
            <DialogDescription>
              Tests passed. Your progress and XP have been recorded.
            </DialogDescription>
          </DialogHeader>
          <Box
            sx={{
              ...workspaceClaySurface("mint"),
              borderRadius: "18px",
              p: 2,
              color: "success.main",
            }}
          >
            <Typography
              component="p"
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                fontWeight: 600,
              }}
            >
              <CheckCircle2 size={16} aria-hidden="true" />
              +{xpEarned} XP earned
            </Typography>
            {awardedBadges.length > 0 ? (
              <Box
                component="ul"
                sx={{
                  m: 0,
                  mt: 1,
                  pl: 2.5,
                  display: "flex",
                  flexDirection: "column",
                  gap: 0.5,
                  fontSize: "0.875rem",
                  lineHeight: "1.25rem",
                }}
              >
                {awardedBadges.map((badge) => (
                  <li key={badge.slug}>Badge unlocked: {badge.title}</li>
                ))}
              </Box>
            ) : null}
          </Box>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setCompletionOpen(false)}
              sx={workspaceClayButton({ secondary: true })}
            >
              Stay here
            </Button>
            {navigation.next ? (
              <ButtonLink
                href={`/workspace/${navigation.next.slug}`}
                sx={workspaceClayButton()}
              >
                Next lesson →
              </ButtonLink>
            ) : (
              <ButtonLink href="/learn" sx={workspaceClayButton()}>
                Back to Learn
              </ButtonLink>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Box sx={visuallyHidden} aria-live="polite">
        {message}
      </Box>
    </Box>
  );
}
