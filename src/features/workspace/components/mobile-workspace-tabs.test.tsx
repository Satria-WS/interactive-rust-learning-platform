import { describe, expect, it } from "vitest";

import { renderWithThemeProvider } from "@/lib/test-utils";
import MobileWorkspaceTabs, {
  isMobileWorkspaceTab,
  type MobileWorkspaceTabsProps,
} from "./mobile-workspace-tabs";
import { defaultRunnerForm } from "./runner-settings";

function makeProps(
  overrides: Partial<MobileWorkspaceTabsProps> = {},
): MobileWorkspaceTabsProps {
  return {
    contentMarkdown: "# Printing Hello World\n\nUse `println!` to print text.",
    hints: ["Remember the exclamation mark after println."],
    lessonSlug: "rust-hello-world",
    hasRunResult: false,
    code: "fn main() {\n    println!(\"hi\");\n}",
    onCodeChange: () => {},
    editorPath: "karatrust/workspace/rust-hello-world.rs",
    editorReadOnly: false,
    previewMode: false,
    saveStatus: "idle",
    attemptsCount: 0,
    runner: defaultRunnerForm,
    output: null,
    outputMode: null,
    outputStatus: "idle",
    outcome: "idle",
    outputRequestCount: 0,
    ...overrides,
  };
}

describe("isMobileWorkspaceTab", () => {
  it("accepts the three workspace tab values", () => {
    expect(isMobileWorkspaceTab("instructions")).toBe(true);
    expect(isMobileWorkspaceTab("code")).toBe(true);
    expect(isMobileWorkspaceTab("output")).toBe(true);
  });

  it("rejects unknown values so the selected tab never changes", () => {
    expect(isMobileWorkspaceTab("settings")).toBe(false);
    expect(isMobileWorkspaceTab("")).toBe(false);
    expect(isMobileWorkspaceTab("Instructions")).toBe(false);
  });
});

describe("MobileWorkspaceTabs", () => {
  it("renders the three tab triggers with accessible roles", () => {
    const html = renderWithThemeProvider(<MobileWorkspaceTabs {...makeProps()} />);

    expect(html).toContain(">Instructions<");
    expect(html).toContain(">Code<");
    expect(html).toContain(">Output<");
    expect(html).toContain('role="tab"');
    expect(html).toContain('role="tablist"');
  });

  it("starts on the Instructions tab with it selected and its content mounted", () => {
    const html = renderWithThemeProvider(<MobileWorkspaceTabs {...makeProps()} />);

    expect(html).toContain("trigger-instructions");
    expect(html).toContain('aria-selected="true"');
    expect(html).toContain('role="tabpanel"');
    expect(html).toContain("Printing Hello World");
  });

  it("reaches the instruction panel with lesson data and hint trigger", () => {
    const html = renderWithThemeProvider(
      <MobileWorkspaceTabs
        {...makeProps({ hints: ["Use let bindings."], hasRunResult: true })}
      />,
    );

    expect(html).toContain("Lesson instructions");
    // Hints are summarized behind the hint drawer trigger.
    expect(html).toContain("Show hints");
  });

  it("does not mount the code or output panels while Instructions is selected", () => {
    const html = renderWithThemeProvider(<MobileWorkspaceTabs {...makeProps()} />);

    // Inactive panel content is not mounted.
    expect(html).not.toContain("Run your code to see output here.");
    expect(html).not.toContain("Loading code editor");
  });
});
