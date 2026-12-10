import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import TerminalOutputPane from "./terminal-output-pane";
import type { RustExecutionResult } from "@/features/workspace/types/workspace.types";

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

    expect(html).toContain("Test results");
    expect(html).toContain("tests::adds");
    expect(html).toContain("tests::fails");
    expect(html).toContain("tests::ignored");
    expect(html).toContain("passed");
    expect(html).toContain("failed");
    expect(html).toContain("ignored");
    expect(html).toContain("Tests:");
    expect(html).toContain("Failed");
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

    expect(html).toContain("Tests:");
    expect(html).toContain("Passed");
    expect(html).toContain("tests::greeting_is_correct");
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
    expect(html).toContain("/cheatsheet#borrow-checker");
  });
});
