import { afterEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  checkDatabaseConnection: vi.fn(),
}));

vi.mock("@/lib/health-check", () => ({
  checkDatabaseConnection: mocks.checkDatabaseConnection,
}));

import { GET } from "./route";

afterEach(() => {
  vi.clearAllMocks();
  vi.restoreAllMocks();
});

describe("GET /api/health", () => {
  it("reports only generic availability when the database is reachable", async () => {
    mocks.checkDatabaseConnection.mockResolvedValue(undefined);

    const response = await GET();

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ status: "ok" });
    expect(response.headers.get("cache-control")).toContain("no-store");
  });

  it("hides database details and logs the error when the check fails", async () => {
    mocks.checkDatabaseConnection.mockRejectedValue(new Error("connection lost"));
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    const response = await GET();

    expect(response.status).toBe(503);
    const body = await response.json();
    expect(body).toEqual({ status: "unavailable" });
    expect(JSON.stringify(body)).not.toContain("database");
    expect(response.headers.get("cache-control")).toContain("no-store");
    expect(errorSpy).toHaveBeenCalled();
  });
});
