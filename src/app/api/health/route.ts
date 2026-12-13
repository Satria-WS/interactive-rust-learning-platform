import { NextResponse } from "next/server";

import { checkDatabaseConnection } from "@/lib/health-check";

export async function GET() {
  try {
    await checkDatabaseConnection();

    return NextResponse.json(
      { status: "ok", database: "ok" },
      { status: 200 },
    );
  } catch (error) {
    console.error("Health check failed", error);
    return NextResponse.json(
      {
        status: "unavailable",
        database: "unavailable",
      },
      { status: 503 },
    );
  }
}
