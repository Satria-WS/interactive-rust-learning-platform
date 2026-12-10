"use client";

import { useCallback, useState, useSyncExternalStore, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, Play, RotateCcw, Send } from "lucide-react";
import Confetti from "canvas-confetti";
import { toast } from "sonner";

import {
  Panel,
  PanelGroup,
  PanelResizeHandle,
} from "react-resizable-panels";

import { Button } from "@/components/ui/button";
import { runRustCode } from "@/features/workspace/actions/run-rust-code";
import { submitLessonSolution } from "@/features/workspace/actions/submit-lesson-solution";
import { useAutoSaveCode } from "@/features/workspace/hooks/use-auto-save-code";
import InstructionPane from "@/features/workspace/components/instruction-pane";
import LessonNavigation from "@/features/workspace/components/lesson-navigation";
import type { LessonNavigation as LessonNavigationData } from "@/features/curriculum/queries/get-lesson-navigation";
import RustMonacoEditor from "@/features/workspace/components/rust-monaco-editor";
import RunnerSettings, {
  defaultRunnerForm,
  type RunnerFormState,
} from "@/features/workspace/components/runner-settings";
import TerminalOutputPane from "@/features/workspace/components/terminal-output-pane";
import type { RustExecutionResult } from "@/features/workspace/types/workspace.types";

const viewportQuery = "(max-width: 1023px)";

function subscribeToViewport(callback: () => void) {
  const mediaQuery = window.matchMedia(viewportQuery);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getIsMobileViewport() {
  return window.matchMedia(viewportQuery).matches;
}

function getServerViewport() {
  return false;
}

type PendingAction = "run" | "submit" | "reset" | null;

export default function WorkspaceShell({
  lesson,
  navigation,
}: {
  lesson: {
    slug: string;
    title: string;
    courseTitle: string;
    contentMarkdown: string;
    starterCode: string;
    initialCode: string;
    hints: string[];
    xpReward: number;
    status: string | null;
    attemptsCount: number;
  };
  navigation: LessonNavigationData;
}) {
  const router = useRouter();
  const isMobile = useSyncExternalStore(
    subscribeToViewport,
    getIsMobileViewport,
    getServerViewport,
  );
  const [code, setCode] = useState(lesson.initialCode);
  const [runner, setRunner] = useState<RunnerFormState>(defaultRunnerForm);
  const [pendingAction, setPendingAction] = useState<PendingAction>(null);
  const [output, setOutput] = useState<RustExecutionResult | null>(null);
  const [outputMode, setOutputMode] = useState<"run" | "submit" | null>(null);
  const autosave = useAutoSaveCode(code, lesson.slug);
  const [message, setMessage] = useState("");
  const [showConfetti, setShowConfetti] = useState(false);
  const [passed, setPassed] = useState(false);

  // Trigger confetti when tests pass
  useEffect(() => {
    if (showConfetti) {
      const duration = 3 * 1000;
      const animationEnd = Date.now() + duration;

      const interval = setInterval(() => {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          clearInterval(interval);
          return;
        }

        const particleCount = 50 * (timeLeft / duration);
        Confetti({
          particleCount,
          angle: 60,
          spread: 360,
          ticks: 60,
          startVelocity: 30,
          origin: { x: 0.6 },
        });
        Confetti({
          particleCount,
          angle: 120,
          spread: 360,
          ticks: 60,
          startVelocity: 30,
          origin: { x: 0.4 },
        });
      }, 250);

      const timeout = setTimeout(() => {
        setShowConfetti(false);
      }, duration);

      return () => {
        clearInterval(interval);
        clearTimeout(timeout);
      };
    }
  }, [showConfetti]);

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
    setPendingAction("run");
    setOutputMode("run");
    setMessage("");
    try {
      const response = await runRustCode(null, getFormData());
      setMessage(response.message);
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
  }, [getFormData]);

  const handleSubmit = useCallback(async () => {
    setPendingAction("submit");
    setOutputMode("submit");
    setMessage("");
    try {
      const response = await submitLessonSolution(null, getFormData());
      setMessage(response.message);
      setOutput(response.data ?? null);
      const didPass = Boolean(response.data?.passed);
      setPassed(didPass);

      if (didPass) {
        toast.success(response.message);
        setShowConfetti(true);
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      console.error("Could not submit lesson solution.", error);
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
  }, [getFormData]);

  // Keyboard shortcuts: Ctrl+Enter to run, Ctrl+Shift+Enter to submit
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
        event.preventDefault();
        if (event.shiftKey) {
          void handleSubmit();
        } else {
          void handleRun();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleRun, handleSubmit]);

  async function handleReset() {
    setPendingAction("reset");
    setMessage("");
    try {
      const response = await autosave.reset();
      setMessage(response.message);
      if (response.success) {
        setCode(lesson.starterCode);
        setOutput(null);
        setOutputMode(null);
        setPassed(false);
      }
    } catch (error) {
      console.error("Could not reset lesson code.", error);
      setMessage("Could not reset the code. Please try again.");
    } finally {
      setPendingAction(null);
    }
  }

  function renderEditor() {
    return (
      <div className="flex h-full min-h-0 flex-col">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 px-3 py-2">
          <div className="flex items-center gap-3 text-xs text-zinc-600" aria-live="polite">
            <span>
              {autosave.status === "saving"
                ? "Saving draft…"
                : autosave.status === "saved"
                  ? "Draft saved"
                  : autosave.status === "error"
                    ? "Draft save failed"
                    : "Draft autosave"}
            </span>
            {lesson.attemptsCount > 0 && (
              <span>{lesson.attemptsCount} previous attempts</span>
            )}
            <span className="hidden rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-600 sm:inline">
              {runner.channel} · {runner.edition} · {runner.mode}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <RunnerSettings value={runner} onChange={setRunner} />
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={pendingAction !== null}
              onClick={handleReset}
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
            >
              {pendingAction === "submit" ? (
                <Loader2 className="animate-spin" aria-hidden="true" />
              ) : (
                <Send aria-hidden="true" />
              )}
              Submit
            </Button>
          </div>
        </div>
        <div className="min-h-0 flex-1">
          <RustMonacoEditor
            code={code}
            onChange={setCode}
            path={`karatrust/workspace/${lesson.slug}.rs`}
          />
        </div>
        <div className="flex min-h-10 items-center justify-between gap-4 border-t border-zinc-200 px-3 py-2">
          <p role="status" className="text-sm text-zinc-700" aria-live="polite">
            {message ||
              (lesson.status === "COMPLETED"
                ? "Lesson completed"
                : `Complete the tests to earn ${lesson.xpReward} XP`)}
          </p>
          <div className="flex shrink-0 items-center gap-2">
            {lesson.status === "COMPLETED" && (
              <span className="text-xs font-semibold text-zinc-600">
                Already completed
              </span>
            )}
            {passed && navigation.next && (
              <Button asChild size="sm">
                <Link href={`/workspace/${navigation.next.slug}`}>
                  Next lesson →
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    );
  }

  function renderOutput() {
    return <TerminalOutputPane result={output} mode={outputMode} />;
  }

  function renderResizeHandle() {
    return (
      <PanelResizeHandle
        className="z-10 h-2 w-full bg-zinc-200 transition-colors hover:bg-orange-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-700 lg:h-full lg:w-2"
        hitAreaMargins={{ coarse: 15, fine: 5 }}
      />
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-zinc-50">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 bg-white px-4 py-3 sm:px-6">
        <div className="min-w-0">
          <p className="truncate text-xs text-zinc-600">{lesson.courseTitle}</p>
          <h1 className="truncate text-lg font-bold">{lesson.title}</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <LessonNavigation navigation={navigation} />
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => router.push("/learn")}
          >
            Exit
          </Button>
        </div>
      </header>

      <main className="flex flex-1">
        <PanelGroup
          autoSaveId={`workspace-${lesson.slug}`}
          direction={isMobile ? "vertical" : "horizontal"}
          className="h-[calc(100vh-4.5rem)] min-h-[42rem] flex-1 lg:min-h-0"
        >
          <Panel defaultSize={24} minSize={17}>
            <InstructionPane
              contentMarkdown={lesson.contentMarkdown}
              hints={lesson.hints}
              lessonSlug={lesson.slug}
            />
          </Panel>
          {renderResizeHandle()}
          <Panel defaultSize={52} minSize={30}>
            {renderEditor()}
          </Panel>
          {renderResizeHandle()}
          <Panel defaultSize={24} minSize={17}>
            {renderOutput()}
          </Panel>
        </PanelGroup>
      </main>
    </div>
  );
}
