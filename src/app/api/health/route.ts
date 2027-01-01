import { NextResponse } from "next/server";

import { checkDatabaseConnection } from "@/lib/health-check";

const NO_STORE = {
  "Cache-Control": "no-cache, no-store, max-age=0, must-revalidate",
};

export async function GET() {
  try {
    await checkDatabaseConnection();

    return NextResponse.json(
      { status: "ok" },
      { status: 200, headers: NO_STORE },
    );
  } catch (error) {
    console.error("Health check failed", error);
    return NextResponse.json(
      { status: "unavailable" },
      { status: 503, headers: NO_STORE },
    );
  }
}
