import { db } from "@/lib/db";

export async function checkDatabaseConnection(): Promise<void> {
  await db.$queryRaw`SELECT 1`;
}
