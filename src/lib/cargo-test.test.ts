import { describe, expect, it } from "vitest";

import {
  countTestResults,
  didAllTestsPass,
  parseCargoTestOutput,
} from "./cargo-test";

const CARGO_OUTPUT = `running 3 tests
test tests::adds ... ok
test tests::handles_empty ... ok
test tests::fails_on_purpose ... FAILED
test tests::ignored_case ... ignored

failures:

---- tests::fails_on_purpose stdout ----
thread 'tests::fails_on_purpose' panicked at src/main.rs:4:5
assertion \`left == right\` failed
  left: 1
 right: 2

failures:
    tests::fails_on_purpose

test result: FAILED. 2 passed; 1 failed; 1 ignored; 0 measured; 0 filtered out; finished in 0.00s
`;

describe("parseCargoTestOutput", () => {
  it("extracts the status of every test", () => {
    expect(parseCargoTestOutput(CARGO_OUTPUT)).toEqual([
      { name: "tests::adds", status: "passed" },
      { name: "tests::handles_empty", status: "passed" },
      { name: "tests::fails_on_purpose", status: "failed" },
      { name: "tests::ignored_case", status: "ignored" },
    ]);
  });

  it("ignores cargo summary and failure-detail lines", () => {
    expect(
      parseCargoTestOutput(
        "test result: ok. 1 passed; 0 failed; 0 ignored; finished in 0.00s\n",
      ),
    ).toEqual([]);
  });

  it("strips ANSI colour sequences", () => {
    expect(
      parseCargoTestOutput("\u001b[32mtest tests::green ... ok\u001b[0m\n"),
    ).toEqual([{ name: "tests::green", status: "passed" }]);
  });

  it("returns an empty list for empty output", () => {
    expect(parseCargoTestOutput("")).toEqual([]);
  });
});

describe("countTestResults", () => {
  it("counts each status", () => {
    expect(
      countTestResults([
        { name: "a", status: "passed" },
        { name: "b", status: "passed" },
        { name: "c", status: "failed" },
        { name: "d", status: "ignored" },
      ]),
    ).toEqual({ passed: 2, failed: 1, ignored: 1 });
  });
});

describe("didAllTestsPass", () => {
  it("returns true only when at least one test passed and none failed or were ignored", () => {
    expect(
      didAllTestsPass([
        { name: "a", status: "passed" },
        { name: "b", status: "passed" },
      ]),
    ).toBe(true);

    expect(
      didAllTestsPass([
        { name: "a", status: "passed" },
        { name: "b", status: "failed" },
      ]),
    ).toBe(false);

    expect(didAllTestsPass([{ name: "a", status: "ignored" }])).toBe(false);
    expect(didAllTestsPass([])).toBe(false);
  });
});
