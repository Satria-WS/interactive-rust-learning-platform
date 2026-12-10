import type {
  RustExecutionResult,
  RustRunnerOptions,
} from "@/features/workspace/types/workspace.types";
import { parseCargoTestOutput } from "@/lib/cargo-test";

const RUST_RUNNER_URL =
  (typeof process !== "undefined" && process.env.RUST_RUNNER_URL) ||
  "https://play.rust-lang.org/execute";
const RUST_RUNNER_WS_URL =
  (typeof process !== "undefined" && process.env.RUST_RUNNER_WS_URL) ||
  "wss://play.rust-lang.org/websocket";
const RUNNER_TIMEOUT_MS = 12_000;

export const DEFAULT_RUNNER_OPTIONS: RustRunnerOptions = {
  edition: "2021",
  channel: "stable",
  mode: "debug",
  stdin: "",
  crates: [],
};

type WireResult = {
  stdout: string;
  stderr: string;
  success: boolean;
  exitDetail?: string;
};

/**
 * The Playground bundles a large set of crates. Edition 2015 needs an
 * `extern crate` declaration before those crates can be named, so append the
 * declarations the caller requested after the user's code (which keeps the
 * user's line numbers intact).
 */
function appendCrateDeclarations(
  code: string,
  options: RustRunnerOptions,
): string {
  if (options.edition !== "2015" || options.crates.length === 0) {
    return code;
  }

  const declarations = [
    ...new Set(
      options.crates
        .filter((name) => /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(name))
        .map((name) => name.replace(/-/g, "_")),
    ),
  ]
    .filter(
      (name) =>
        !new RegExp(`\\bextern\\s+crate\\s+${escapeRegExp(name)}\\b`).test(code),
    )
    .map((name) => `extern crate ${name};`);

  return declarations.length > 0
    ? `${code}\n\n${declarations.join("\n")}`
    : code;
}

export function ensureMainFunction(code: string): string {
  if (/\bfn\s+main\s*\(/m.test(code)) {
    return code;
  }

  return `${code}\n\nfn main() {\n    // Playground entry point\n}\n`;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Executes Rust code through the official Playground HTTP API. The HTTP API
 * cannot deliver stdin, so a non-empty stdin uses the Playground WebSocket API
 * instead (see `executeViaWebSocket`).
 */
export async function executeRustCode(
  code: string,
  tests: boolean,
  options: RustRunnerOptions,
): Promise<RustExecutionResult> {
  const startedAt = Date.now();
  const effectiveCode = ensureMainFunction(
    appendCrateDeclarations(code, options),
  );

  const result =
    options.stdin.length > 0
      ? await executeViaWebSocket(effectiveCode, tests, options)
      : await executeViaHttp(effectiveCode, tests, options);

  return {
    ...result,
    executionTimeMs: Date.now() - startedAt,
    tests: tests ? parseCargoTestOutput(result.stdout) : [],
  };
}

async function executeViaHttp(
  code: string,
  tests: boolean,
  options: RustRunnerOptions,
): Promise<WireResult> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), RUNNER_TIMEOUT_MS);

  try {
    const response = await fetch(RUST_RUNNER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        channel: options.channel,
        mode: options.mode,
        edition: options.edition,
        crateType: "bin",
        code,
        tests,
        backtrace: false,
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`Rust runner returned ${response.status}`);
    }

    const data: unknown = await response.json();
    if (!isRecord(data)) {
      throw new Error("Rust runner returned an invalid response.");
    }

    const stdout = data.stdout ?? "";
    const stderr = data.stderr ?? "";
    if (typeof stdout !== "string" || typeof stderr !== "string") {
      throw new Error("Rust runner returned invalid compiler output.");
    }

    if (
      data.success !== undefined &&
      typeof data.success !== "boolean"
    ) {
      throw new Error("Rust runner returned an invalid success status.");
    }
    if (data.exitCode !== undefined && typeof data.exitCode !== "number") {
      throw new Error("Rust runner returned an invalid exit code.");
    }
    if (
      typeof data.success !== "boolean" &&
      typeof data.exitCode !== "number"
    ) {
      throw new Error("Rust runner did not return an execution status.");
    }

    return {
      stdout,
      stderr,
      success:
        typeof data.success === "boolean"
          ? data.success
          : data.exitCode === 0,
      exitDetail:
        typeof data.exitDetail === "string" ? data.exitDetail : undefined,
    };
  } finally {
    clearTimeout(timeout);
  }
}

type WebSocketExecutePayload = {
  success?: unknown;
  exitDetail?: unknown;
};

/**
 * Uses the (explicitly unsupported) Playground WebSocket API because it is the
 * only playground transport that accepts stdin. Requests follow the same
 * protocol as the Playground frontend: handshake, execute request, optional
 * stdin packets, then `wsExecuteEnd` with streamed stdout/stderr.
 */
function executeViaWebSocket(
  code: string,
  tests: boolean,
  options: RustRunnerOptions,
): Promise<WireResult> {
  if (typeof WebSocket === "undefined") {
    throw new Error("WebSocket is not available in this runtime.");
  }

  return new Promise<WireResult>((resolve, reject) => {
    const socket = new WebSocket(RUST_RUNNER_WS_URL);
    const sequenceNumber = 1;
    let stdout = "";
    let stderr = "";
    let settled = false;

    const cleanup = () => {
      clearTimeout(timer);
      if (
        socket.readyState === WebSocket.OPEN ||
        socket.readyState === WebSocket.CONNECTING
      ) {
        socket.close();
      }
    };

    const fail = (error: Error) => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(error);
    };

    const succeed = (payload: WebSocketExecutePayload) => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve({
        stdout,
        stderr,
        success: payload.success === true,
        exitDetail:
          typeof payload.exitDetail === "string"
            ? payload.exitDetail
            : undefined,
      });
    };

    const timer = setTimeout(
      () => fail(new Error("Rust execution timed out.")),
      RUNNER_TIMEOUT_MS,
    );

    socket.addEventListener("open", () => {
      socket.send(
        JSON.stringify({
          type: "websocket/connected",
          payload: { iAcceptThisIsAnUnsupportedApi: true },
          meta: { websocket: true, sequenceNumber: 0 },
        }),
      );
    });

    socket.addEventListener("message", (event) => {
      let message: unknown;
      try {
        message = JSON.parse(String(event.data));
      } catch {
        return;
      }

      if (!isRecord(message) || typeof message.type !== "string") return;

      switch (message.type) {
        case "websocket/connected": {
          socket.send(
            JSON.stringify({
              type: "output/execute/wsExecuteRequest",
              payload: {
                channel: options.channel,
                mode: options.mode,
                edition: options.edition,
                crateType: "bin",
                tests,
                backtrace: false,
                code,
              },
              meta: { websocket: true, sequenceNumber },
            }),
          );

          if (options.stdin.length > 0) {
            socket.send(
              JSON.stringify({
                type: "output/execute/wsExecuteStdin",
                payload: options.stdin,
                meta: { websocket: true, sequenceNumber },
              }),
            );
            socket.send(
              JSON.stringify({
                type: "output/execute/wsExecuteStdinClose",
                meta: { websocket: true, sequenceNumber },
              }),
            );
          }
          break;
        }

        case "output/execute/wsExecuteStdout":
          if (typeof message.payload === "string") stdout += message.payload;
          break;

        case "output/execute/wsExecuteStderr":
          if (typeof message.payload === "string") stderr += message.payload;
          break;

        case "output/execute/wsExecuteEnd":
          succeed(
            isRecord(message.payload)
              ? { success: message.payload.success, exitDetail: message.payload.exitDetail }
              : {},
          );
          break;

        case "websocket/error":
          fail(
            new Error(
              isRecord(message.payload) &&
                typeof message.payload.error === "string"
                ? message.payload.error
                : "The Rust runner reported an error.",
            ),
          );
          break;

        default:
          break;
      }
    });

    socket.addEventListener("error", () => {
      fail(new Error("Could not reach the Rust runner WebSocket."));
    });

    socket.addEventListener("close", () => {
      if (!settled) {
        fail(
          new Error(
            "Rust runner WebSocket closed before execution finished.",
          ),
        );
      }
    });
  });
}
