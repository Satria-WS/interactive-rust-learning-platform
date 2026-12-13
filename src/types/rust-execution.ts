import type { RustTestResult } from "@/lib/cargo-test";

export type RustRunnerEdition = "2015" | "2018" | "2021" | "2024";
export type RustRunnerChannel = "stable" | "beta" | "nightly";
export type RustRunnerMode = "debug" | "release";

export type RustRunnerOptions = {
  edition: RustRunnerEdition;
  channel: RustRunnerChannel;
  mode: RustRunnerMode;
  stdin: string;
  crates: string[];
};

export type RustExecutionResult = {
  stdout: string;
  stderr: string;
  success: boolean;
  executionTimeMs: number;
  exitDetail?: string;
  tests: RustTestResult[];
};

export type { RustTestResult, RustTestStatus } from "@/lib/cargo-test";
