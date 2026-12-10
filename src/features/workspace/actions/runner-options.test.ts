import { describe, expect, it } from "vitest";

import { runRustCodeSchema } from "../schemas/workspace-schema";
import { readRunnerOptions } from "./runner-options";

describe("readRunnerOptions", () => {
  it("reads runner fields from FormData and validates them", () => {
    const formData = new FormData();
    formData.set("edition", "2024");
    formData.set("channel", "nightly");
    formData.set("mode", "release");
    formData.set("stdin", "42\n");
    formData.set("crates", "rand, serde");

    const parsed = runRustCodeSchema.safeParse({
      lessonSlug: "hello-rust",
      code: "fn main() {}",
      runner: readRunnerOptions(formData),
    });

    expect(parsed.success).toBe(true);
    if (!parsed.success) return;
    expect(parsed.data.runner).toEqual({
      edition: "2024",
      channel: "nightly",
      mode: "release",
      stdin: "42\n",
      crates: ["rand", "serde"],
    });
  });

  it("falls back to stable 2021 debug when fields are missing", () => {
    const parsed = runRustCodeSchema.safeParse({
      lessonSlug: "hello-rust",
      code: "fn main() {}",
      runner: readRunnerOptions(new FormData()),
    });

    expect(parsed.success).toBe(true);
    if (!parsed.success) return;
    expect(parsed.data.runner).toEqual({
      edition: "2021",
      channel: "stable",
      mode: "debug",
      stdin: "",
      crates: [],
    });
  });
});
