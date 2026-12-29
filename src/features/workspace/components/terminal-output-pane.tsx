"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { alpha, type Theme } from "@mui/material/styles";
import { CheckCircle2, Copy, Loader2, MinusCircle, XCircle } from "lucide-react";

import {
  LEARN_DISPLAY_FONT,
  learnMix,
  learnToken,
} from "@/components/learn/learn-styles";
import RustErrorExplainer from "@/components/rust-error-explainer";
import { Button } from "@/components/ui/button";
import { countTestResults, didAllTestsPass } from "@/lib/cargo-test";
import type {
  RustExecutionResult,
  RustTestStatus,
} from "@/types/rust-execution";
import {
  workspaceClayButton,
  workspaceClayInset,
  workspaceClaySurface,
} from "@/features/workspace/components/workspace-styles";

type PendingStatus = "idle" | "run" | "submit";
type TestTone = "success" | "danger" | "warning";

const headingSx = {
  fontFamily: LEARN_DISPLAY_FONT,
  fontSize: "1.05rem",
  lineHeight: 1.2,
  fontWeight: 700,
  letterSpacing: "-0.01em",
  color: learnToken("ink"),
} as const;

const paneSx = {
  display: "flex",
  height: "100%",
  minHeight: 0,
  flexDirection: "column",
  gap: 1.25,
  p: { xs: 1.25, md: 1 },
} as const;

function statusLabel(status: RustTestStatus) {
  if (status === "passed") return "passed";
  if (status === "ignored") return "ignored";
  return "failed";
}

function formatTestName(name: string) {
  const lastSegment = name.split("::").at(-1) ?? name;
  return lastSegment
    .replace(/_/g, " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

function toneColor(theme: Theme, tone: TestTone) {
  if (tone === "success") return theme.palette.success.main;
  if (tone === "danger") return theme.palette.error.main;
  return theme.palette.warning.main;
}

function toneSurface(tone: TestTone) {
  if (tone === "success") return "mint" as const;
  if (tone === "danger") return "coral" as const;
  return "butter" as const;
}

function errorHeading(stderr: string) {
  return /\berror(\[E\d+\])?:/i.test(stderr) ? "Compiler output" : "Error output";
}

const terminalTextMuted = (theme: Theme) => alpha(theme.palette.common.white, 0.6);
const terminalTextStrong = (theme: Theme) => alpha(theme.palette.common.white, 0.87);

function statusIcon(status: RustTestStatus) {
  const icon =
    status === "passed" ? (
      <CheckCircle2 size={16} aria-hidden="true" />
    ) : status === "ignored" ? (
      <MinusCircle size={16} aria-hidden="true" />
    ) : (
      <XCircle size={16} aria-hidden="true" />
    );
  return (
    <Box
      component="span"
      sx={{
        display: "inline-flex",
        mt: "2px",
        flexShrink: 0,
        color:
          status === "passed"
            ? "terminal.green"
            : status === "ignored"
              ? "grey.400"
              : "terminal.red",
      }}
    >
      {icon}
    </Box>
  );
}

export default function TerminalOutputPane({
  result,
  status = "idle",
  outcome = "idle",
}: {
  result: RustExecutionResult | null;
  mode: "run" | "submit" | null;
  status?: PendingStatus;
  outcome?: "idle" | "passed" | "failed";
}) {
  if (status !== "idle") {
    return (
      <Box
        sx={paneSx}
        aria-busy="true"
        aria-live="polite"
      >
        <Typography component="h2" sx={{ ...headingSx, px: 0.5 }}>
          Output
        </Typography>
        <Box
          sx={{
            ...workspaceClaySurface("surface"),
            display: "flex",
            alignItems: "center",
            gap: 1,
            borderRadius: "18px",
            p: 1.75,
            fontSize: "0.875rem",
            lineHeight: "1.25rem",
            color: learnToken("ink-soft"),
          }}
        >
          <Box
            component="span"
            sx={{
              display: "inline-flex",
              color: learnToken("tangerine"),
              animation: "spin 1s linear infinite",
            }}
          >
            <Loader2 size={16} aria-hidden="true" />
          </Box>
          {status === "submit" ? "Running tests…" : "Running code…"}
        </Box>
      </Box>
    );
  }

  if (!result) {
    return (
      <Box sx={paneSx}>
        <Typography component="h2" sx={{ ...headingSx, px: 0.5 }}>
          Output
        </Typography>
        <Box
          sx={{
            ...workspaceClaySurface("surface"),
            display: "flex",
            minHeight: 120,
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "22px",
            p: 2,
            textAlign: "center",
          }}
        >
          <Typography
            component="p"
            sx={{
              maxWidth: "16rem",
              fontSize: "0.875rem",
              lineHeight: 1.6,
              fontWeight: 500,
              color: learnToken("ink-soft"),
            }}
          >
            Run your code to see output here.
          </Typography>
        </Box>
      </Box>
    );
  }

  const testCounts = countTestResults(result.tests);
  const hasTests = result.tests.length > 0;
  const hasOutput = Boolean(result.stdout || result.stderr);
  const testsPassed = result.success && didAllTestsPass(result.tests);
  const testSummary = testsPassed
    ? "All test cases passed"
    : testCounts.failed > 0
      ? "Some test cases failed"
      : testCounts.ignored > 0
        ? "Some test cases were ignored"
        : "Tests did not pass";
  const testTone: TestTone = testsPassed
    ? "success"
    : testCounts.failed > 0 || !result.success
      ? "danger"
      : "warning";

  async function copyOutput() {
    if (!result) return;
    const text = [result.stdout, result.stderr].filter(Boolean).join("\n\n");
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard access can be denied; the output remains selectable.
    }
  }

  return (
    <Box
      sx={{
        ...paneSx,
        animation:
          outcome === "passed"
            ? "result-pop 450ms ease-out"
            : outcome === "failed"
              ? "result-shake 320ms ease-out"
              : undefined,
      }}
      aria-live="polite"
    >
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1,
          px: 0.5,
        }}
      >
        <Typography component="h2" sx={headingSx}>
          Output
        </Typography>
        {hasOutput ? (
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => void copyOutput()}
            sx={{
              ...workspaceClayButton({ secondary: true }),
              minHeight: 30,
              px: 1.25,
              py: 0.5,
              fontSize: "0.75rem",
            }}
          >
            <Copy size={16} aria-hidden="true" />
            Copy
          </Button>
        ) : null}
      </Box>
      {hasTests ? (
        <Box
          component="section"
          aria-label="Test results"
          sx={{ display: "flex", flexDirection: "column", gap: 1.25 }}
        >
          <Box
            sx={{
              ...workspaceClaySurface(toneSurface(testTone)),
              borderRadius: "20px",
              p: 1.75,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5 }}>
              <Box
                component="span"
                sx={(theme) => ({
                  display: "inline-flex",
                  mt: "2px",
                  flexShrink: 0,
                  color: toneColor(theme, testTone),
                })}
              >
                {testsPassed ? (
                  <CheckCircle2 size={20} aria-hidden="true" />
                ) : testTone === "warning" ? (
                  <MinusCircle size={20} aria-hidden="true" />
                ) : (
                  <XCircle size={20} aria-hidden="true" />
                )}
              </Box>
              <Box sx={{ minWidth: 0, flex: 1 }}>
                <Typography
                  component="p"
                  sx={(theme) => ({
                    fontWeight: 700,
                    color: toneColor(theme, testTone),
                  })}
                >
                  {testSummary}
                </Typography>
                <Typography
                  component="p"
                  sx={{
                    mt: 0.5,
                    fontSize: "0.875rem",
                    lineHeight: "1.25rem",
                    color: learnToken("ink-soft"),
                  }}
                >
                  {testCounts.passed}/{result.tests.length} test cases passed
                  {testCounts.failed > 0 ? ` · ${testCounts.failed} failed` : ""}
                  {testCounts.ignored > 0 ? ` · ${testCounts.ignored} ignored` : ""}
                </Typography>
              </Box>
              <Box
                component="span"
                sx={{
                  flexShrink: 0,
                  fontSize: "0.75rem",
                  lineHeight: "1rem",
                  fontWeight: 600,
                  color: learnToken("ink-soft"),
                }}
              >
                {result.executionTimeMs} ms
              </Box>
            </Box>
            <Box
              role="meter"
              aria-label="Test case outcomes"
              aria-valuemin={0}
              aria-valuemax={result.tests.length}
              aria-valuenow={testCounts.passed}
              aria-valuetext={`${testCounts.passed} passed, ${testCounts.failed} failed, ${testCounts.ignored} ignored`}
              sx={{
                mt: 1.5,
                display: "flex",
                height: 10,
                overflow: "hidden",
                borderRadius: "9999px",
                border: `2px solid ${learnMix("surface", 55)}`,
                bgcolor: learnMix("surface", 72),
              }}
            >
              {testCounts.passed > 0 ? (
                <Box
                  component="span"
                  aria-hidden="true"
                  className="test-bar-segment"
                  sx={{ bgcolor: "success.main" }}
                  style={{ width: `${(testCounts.passed / result.tests.length) * 100}%` }}
                />
              ) : null}
              {testCounts.failed > 0 ? (
                <Box
                  component="span"
                  aria-hidden="true"
                  className="test-bar-segment"
                  sx={{ bgcolor: "error.main" }}
                  style={{ width: `${(testCounts.failed / result.tests.length) * 100}%` }}
                />
              ) : null}
              {testCounts.ignored > 0 ? (
                <Box
                  component="span"
                  aria-hidden="true"
                  className="test-bar-segment"
                  sx={(theme) => ({ bgcolor: alpha(theme.palette.text.secondary, 0.5) })}
                  style={{ width: `${(testCounts.ignored / result.tests.length) * 100}%` }}
                />
              ) : null}
            </Box>
          </Box>

          <Box
            component="ul"
            sx={{
              ...workspaceClayInset,
              m: 0,
              p: 0,
              listStyle: "none",
              overflow: "hidden",
            }}
          >
            {result.tests.map((test, index) => (
              <Box
                component="li"
                key={`${test.name}-${index}`}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  borderBottom: `1px solid ${learnMix("outline", 62)}`,
                  px: 1.5,
                  py: 1.25,
                  "&:last-child": { borderBottom: 0 },
                }}
                style={{
                  animation: "test-row-in 280ms ease-out both",
                  animationDelay: `${Math.min(index * 55, 275)}ms`,
                }}
              >
                {statusIcon(test.status)}
                <Box sx={{ minWidth: 0, flex: 1 }}>
                  <Typography
                    component="p"
                    sx={{
                      fontSize: "0.875rem",
                      lineHeight: "1.25rem",
                      fontWeight: 700,
                      color: learnToken("ink"),
                    }}
                  >
                    Test Case {index + 1}
                  </Typography>
                  <Typography
                    component="p"
                    sx={{
                      mt: 0.25,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      fontSize: "0.75rem",
                      lineHeight: "1rem",
                      color: learnToken("ink-soft"),
                    }}
                  >
                    {formatTestName(test.name)}
                  </Typography>
                </Box>
                <Box
                  component="span"
                  sx={(theme) => ({
                    flexShrink: 0,
                    borderRadius: "9999px",
                    px: 1.25,
                    py: 0.4,
                    fontSize: "0.75rem",
                    lineHeight: "1rem",
                    fontWeight: 700,
                    border: "2px solid color-mix(in srgb, currentColor 22%, transparent)",
                    boxShadow: `inset 1px 1px 2px ${learnMix("surface", 70)}`,
                    ...(test.status === "passed"
                      ? { bgcolor: theme.palette.successSoft, color: theme.palette.success.main }
                      : test.status === "ignored"
                        ? { bgcolor: theme.palette.surfaceMuted, color: theme.palette.text.secondary }
                        : { bgcolor: theme.palette.dangerSoft, color: theme.palette.error.main }),
                  })}
                >
                  {statusLabel(test.status)}
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      ) : (
        <Box
          sx={{
            ...workspaceClaySurface("surface"),
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1,
            borderRadius: "16px",
            px: 1.75,
            py: 1.25,
            fontSize: "0.875rem",
            lineHeight: "1.25rem",
            fontWeight: 600,
            color: learnToken("ink"),
          }}
        >
          <span>Execution: {result.success ? "Passed" : "Failed"}</span>
          <Box component="span" sx={{ color: learnToken("ink-soft"), fontWeight: 500 }}>
            {result.executionTimeMs} ms
          </Box>
        </Box>
      )}

      <Box
        sx={(theme) => ({
          position: "relative",
          minHeight: 0,
          flex: 1,
          width: "100%",
          overflow: "auto",
          borderRadius: "18px",
          border: `2px solid ${learnMix("ink", 22)}`,
          bgcolor: "terminal.background",
          p: 2,
          boxShadow: `inset 0 4px 12px ${alpha(theme.palette.common.black, 0.35)}`,
        })}
      >
        {result.stderr ? (
          <Box sx={{ mb: 1.5 }}>
            <RustErrorExplainer stderr={result.stderr} />
          </Box>
        ) : null}
        <Box component="details">
          <Box
            component="summary"
            sx={{
              cursor: "pointer",
              fontSize: "0.75rem",
              lineHeight: "1rem",
              fontWeight: 600,
              color: terminalTextMuted,
              "&:hover": { color: terminalTextStrong },
            }}
          >
            View execution details
          </Box>
          <Box
            component="pre"
            sx={{
              m: 0,
              mt: 1.5,
              whiteSpace: "pre-wrap",
              fontFamily: (theme) => theme.fontFamilyMono,
              fontSize: "0.875rem",
              lineHeight: "1.25rem",
              color: terminalTextStrong,
            }}
          >
            {result.stdout ? (
              <>
                <Box
                  component="span"
                  sx={{
                    mb: 0.5,
                    display: "block",
                    fontFamily: (theme) => theme.typography.fontFamily,
                    fontSize: "0.75rem",
                    lineHeight: "1rem",
                    fontWeight: 600,
                    color: terminalTextMuted,
                  }}
                >
                  Standard output
                </Box>
                {result.stdout}
              </>
            ) : null}
            {result.stderr ? (
              <>
                <Box
                  component="span"
                  sx={{
                    mb: 0.5,
                    mt: 2,
                    display: "block",
                    fontFamily: (theme) => theme.typography.fontFamily,
                    fontSize: "0.75rem",
                    lineHeight: "1rem",
                    fontWeight: 600,
                    color: terminalTextMuted,
                  }}
                >
                  {errorHeading(result.stderr)}
                </Box>
                {result.stderr}
              </>
            ) : null}
            {result.exitDetail ? (
              <>
                <Box
                  component="span"
                  sx={{
                    mb: 0.5,
                    mt: 2,
                    display: "block",
                    fontFamily: (theme) => theme.typography.fontFamily,
                    fontSize: "0.75rem",
                    lineHeight: "1rem",
                    fontWeight: 600,
                    color: terminalTextMuted,
                  }}
                >
                  Exit status
                </Box>
                {result.exitDetail}
              </>
            ) : null}
            {!hasOutput && !result.exitDetail && !hasTests ? "No output." : null}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
