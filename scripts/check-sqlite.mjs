import { spawnSync } from "node:child_process";

const sqliteEnv = { ...process.env, DATABASE_URL: "file:./dev.db" };

function run(command, args, env = process.env) {
  const result = spawnSync(command, args, {
    env,
    stdio: "inherit",
    shell: process.platform === "win32",
  });
  return result.status ?? 1;
}

async function portInUse(port) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 1000);
  try {
    await fetch(`http://127.0.0.1:${port}`, { signal: controller.signal });
    return true;
  } catch {
    return false;
  } finally {
    clearTimeout(timeout);
  }
}

if (await portInUse(3000)) {
  console.error(
    "A dev server is running on port 3000. Stop it before running `npm run check:sqlite` so switching the generated Prisma client cannot disrupt the server.",
  );
  process.exit(1);
}

let exitCode = 1;

try {
  exitCode = run("npx", ["prisma", "generate"], sqliteEnv);
  if (exitCode === 0) {
    exitCode = run("npm", ["run", "check"], sqliteEnv);
  }
} finally {
  const restoreCode = run(
    "npx",
    ["prisma", "generate", "--schema", "prisma/postgres/schema.prisma"],
    sqliteEnv,
  );
  if (exitCode === 0) {
    exitCode = restoreCode;
  }
}

process.exit(exitCode);
