import path from "node:path";

import { PrismaClient } from "@prisma/client";

function databaseUrl() {
  if (process.env.DATABASE_URL) return process.env.DATABASE_URL;

  return `file:${path
    .resolve(process.cwd(), "prisma", "dev.db")
    .replaceAll("\\", "/")}`;
}

export const testDb = new PrismaClient({
  datasources: { db: { url: databaseUrl() } },
});
