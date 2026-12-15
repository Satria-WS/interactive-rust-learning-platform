import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import TerminalOutputPane from "./terminal-output-pane";
import type { RustExecutionResult } from "@/types/rust-execution";

function makeResult(
  overrides: Partial<RustExecutionResult> = {},
): RustExecutionResult {
  return {
    stdout: "",
    stderr: "",
    success: false,
    executionTimeMs: 42,
    tests: [],
    ...overrides,
  };
}

describe("TerminalOutputPane", () => {
  it("shows the empty state before a run", () => {
    const html = renderToStaticMarkup(
      <TerminalOutputPane result={null} mode={null} />,
    );

    expect(html).toContain("Run your code to see output here.");
  });

  it("renders per-test results for submissions", () => {
    const html = renderToStaticMarkup(
      <TerminalOutputPane
        mode="submit"
        result={makeResult({
          stdout: "test tests::adds ... ok",
          tests: [
            { name: "tests::adds", status: "passed" },
            { name: "tests::fails", status: "failed" },
            { name: "tests::ignored", status: "ignored" },
          ],
        })}
      />,
    );

    expect(html).toContain("Some test cases failed");
    expect(html).toContain("1/3 test cases passed");
    expect(html).toContain("Test Case 1");
    expect(html).toContain("Adds");
    expect(html).toContain("Fails");
    expect(html).toContain("Ignored");
    expect(html).toContain("passed");
    expect(html).toContain("failed");
    expect(html).toContain("ignored");
    expect(html).toContain('aria-valuetext="1 passed, 1 failed, 1 ignored"');
    expect(html).toContain("bg-success");
    expect(html).toContain("bg-danger");
    expect(html).toContain("bg-muted-foreground/50");
    expect(html).toContain("test-bar-segment");
  });

  it("shows test checklist results during run", () => {
    const html = renderToStaticMarkup(
      <TerminalOutputPane
        mode="run"
        result={makeResult({
          success: true,
          stdout: "test tests::greeting_is_correct ... ok",
          tests: [
            { name: "tests::greeting_is_correct", status: "passed" },
          ],
        })}
      />,
    );

    expect(html).toContain("All test cases passed");
    expect(html).toContain("1/1 test cases passed");
    expect(html).toContain("tests::greeting_is_correct");
  });

  it("shows a passing checklist item for an output-checked submission", () => {
    const html = renderToStaticMarkup(
      <TerminalOutputPane
        mode="submit"
        outcome="passed"
        result={makeResult({
          success: true,
          stdout: "Halo, Rust!\n",
          tests: [{ name: "expected_output", status: "passed" }],
        })}
      />,
    );

    expect(html).toContain("All test cases passed");
    expect(html).toContain("1/1 test cases passed");
    expect(html).toContain("Expected Output");
    expect(html).toContain("passed");
    expect(html).toContain('aria-valuetext="1 passed, 0 failed, 0 ignored"');
    expect(html).toContain("bg-success");
    expect(html).toContain("test-bar-segment");
    expect(html).toContain("animate-[result-pop_450ms_ease-out]");
  });

  it("shows a failed checklist item when output does not match", () => {
    const html = renderToStaticMarkup(
      <TerminalOutputPane
        mode="run"
        outcome="failed"
        result={makeResult({
          success: false,
          stdout: "Hai!\n",
          tests: [{ name: "expected_output", status: "failed" }],
        })}
      />,
    );

    expect(html).toContain("Some test cases failed");
    expect(html).toContain("0/1 test cases passed");
    expect(html).toContain("Expected Output");
    expect(html).toContain("failed");
    expect(html).toContain('aria-valuetext="0 passed, 1 failed, 0 ignored"');
    expect(html).toContain("bg-danger");
    expect(html).toContain("test-bar-segment");
    expect(html).toContain("animate-[result-shake_320ms_ease-out]");
  });

  it("does not label ignored tests as failed", () => {
    const html = renderToStaticMarkup(
      <TerminalOutputPane
        mode="submit"
        result={makeResult({
          success: true,
          tests: [{ name: "tests::not_ready", status: "ignored" }],
        })}
      />,
    );

    expect(html).toContain("Some test cases were ignored");
    expect(html).not.toContain("Some test cases failed");
    expect(html).toContain("bg-muted-foreground/50");
    expect(html).toContain("border-warning/30 bg-warning-soft");
    expect(html).toContain("text-warning");
  });

  it("links compiler error codes to rustc --explain", () => {
    const html = renderToStaticMarkup(
      <TerminalOutputPane
        mode="run"
        result={makeResult({
          stderr:
            "error[E0502]: cannot borrow `values` as mutable because it is also borrowed as immutable",
        })}
      />,
    );

    expect(html).toContain("Compiler help");
    expect(html).toContain("rustc --explain E0502");
    expect(html).toContain(
      "https://doc.rust-lang.org/error_codes/E0502.html",
    );
    expect(html).toContain("/cheatsheet/common-errors#borrow-checker");
  });
});
