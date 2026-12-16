import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import ts from "typescript";
import { describe, expect, it } from "vitest";

const sourceRoot = path.resolve(process.cwd(), "src");

function sourceFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return sourceFiles(entryPath);
    return /\.(ts|tsx)$/.test(entry.name) ? [entryPath] : [];
  });
}

function moduleSpecifiers(filePath: string): string[] {
  const source = ts.createSourceFile(
    filePath,
    readFileSync(filePath, "utf8"),
    ts.ScriptTarget.Latest,
    true,
  );

  return source.statements.flatMap((statement) => {
    if (
      (ts.isImportDeclaration(statement) ||
        ts.isExportDeclaration(statement)) &&
      statement.moduleSpecifier &&
      ts.isStringLiteral(statement.moduleSpecifier)
    ) {
      return [statement.moduleSpecifier.text];
    }

    return [];
  });
}

function resolvedImportPath(
  fromFile: string,
  moduleSpecifier: string,
): string | null {
  if (moduleSpecifier.startsWith("@/")) {
    return path.resolve(sourceRoot, moduleSpecifier.slice(2));
  }
  if (moduleSpecifier.startsWith(".")) {
    return path.resolve(path.dirname(fromFile), moduleSpecifier);
  }
  return null;
}

function featureName(filePath: string): string | null {
  const relativePath = path.relative(sourceRoot, filePath);
  const segments = relativePath.split(path.sep);
  return segments[0] === "features" ? segments[1] ?? null : null;
}

describe("architecture boundaries", () => {
  it("prevents features from importing sibling feature internals", () => {
    const featureFiles = sourceFiles(path.join(sourceRoot, "features"));
    const violations: string[] = [];

    for (const filePath of featureFiles) {
      const owner = featureName(filePath);
      for (const specifier of moduleSpecifiers(filePath)) {
        const target = resolvedImportPath(filePath, specifier);
        const dependency = target ? featureName(target) : null;
        if (owner && dependency && owner !== dependency) {
          violations.push(
            `${path.relative(sourceRoot, filePath)} imports ${specifier}`,
          );
        }
      }
    }

    expect(violations).toEqual([]);
  });

  it("keeps shared components independent of feature and route code", () => {
    const componentFiles = sourceFiles(path.join(sourceRoot, "components"));
    const violations: string[] = [];

    for (const filePath of componentFiles) {
      for (const specifier of moduleSpecifiers(filePath)) {
        const target = resolvedImportPath(filePath, specifier);
        if (!target) continue;
        const [topLevelDirectory] = path
          .relative(sourceRoot, target)
          .split(path.sep);
        if (topLevelDirectory === "features" || topLevelDirectory === "app") {
          violations.push(
            `${path.relative(sourceRoot, filePath)} imports ${specifier}`,
          );
        }
      }
    }

    expect(violations).toEqual([]);
  });

  it("keeps features out of the App Router", () => {
    const featureFiles = sourceFiles(path.join(sourceRoot, "features"));
    const violations: string[] = [];

    for (const filePath of featureFiles) {
      for (const specifier of moduleSpecifiers(filePath)) {
        const target = resolvedImportPath(filePath, specifier);
        if (!target) continue;
        const [topLevelDirectory] = path
          .relative(sourceRoot, target)
          .split(path.sep);
        if (topLevelDirectory === "app") {
          violations.push(
            `${path.relative(sourceRoot, filePath)} imports ${specifier}`,
          );
        }
      }
    }

    expect(violations).toEqual([]);
  });

  it("centralizes request session reads", () => {
    const allowed = new Set([
      path.join("lib", "get-current-session.ts"),
      "proxy.ts",
    ]);
    const sessionReads = sourceFiles(sourceRoot)
      .filter((filePath) => !/\.test\.(ts|tsx)$/.test(filePath))
      .filter((filePath) =>
        readFileSync(filePath, "utf8").includes("auth.api.getSession"),
      )
      .map((filePath) => path.relative(sourceRoot, filePath));

    expect(sessionReads.sort()).toEqual([...allowed].sort());
  });

  it("keeps Prisma access out of App Router modules", () => {
    const appFiles = sourceFiles(path.join(sourceRoot, "app"));
    const violations: string[] = [];

    for (const filePath of appFiles) {
      for (const specifier of moduleSpecifiers(filePath)) {
        const target = resolvedImportPath(filePath, specifier);
        if (
          specifier === "@prisma/client" ||
          (target && path.relative(sourceRoot, target) === path.join("lib", "db"))
        ) {
          violations.push(
            `${path.relative(sourceRoot, filePath)} imports ${specifier}`,
          );
        }
      }
    }

    expect(violations).toEqual([]);
  });

  it("keeps completion side effects inside database transactions", () => {
    const completionActions = [
      "features/workspace/actions/submit-lesson-solution.ts",
      "features/workspace/actions/submit-quiz-attempt.ts",
      "features/workspace/actions/complete-article-lesson.ts",
    ];

    for (const relativePath of completionActions) {
      const filePath = path.join(sourceRoot, relativePath);
      const source = ts.createSourceFile(
        filePath,
        readFileSync(filePath, "utf8"),
        ts.ScriptTarget.Latest,
        true,
      );
      let usesTransaction = false;

      function visit(node: ts.Node) {
        if (
          ts.isCallExpression(node) &&
          ts.isPropertyAccessExpression(node.expression) &&
          ts.isIdentifier(node.expression.expression) &&
          node.expression.expression.text === "db" &&
          node.expression.name.text === "$transaction"
        ) {
          usesTransaction = true;
        }
        ts.forEachChild(node, visit);
      }

      visit(source);
      expect(usesTransaction, relativePath).toBe(true);
    }
  });

  it("keeps removed styling and UI dependencies out of source imports", () => {
    const forbidden = [
      /^tailwindcss$/,
      /^@tailwindcss\//,
      /^tailwind-merge$/,
      /^clsx$/,
      /^class-variance-authority$/,
      /^sonner$/,
      /^@radix-ui\//,
      /^@mui\/material$/,
    ];
    const violations: string[] = [];

    for (const filePath of sourceFiles(sourceRoot)) {
      if (/\.test\.(ts|tsx)$/.test(filePath)) continue;
      for (const specifier of moduleSpecifiers(filePath)) {
        if (forbidden.some((pattern) => pattern.test(specifier))) {
          violations.push(
            `${path.relative(sourceRoot, filePath)} imports ${specifier}`,
          );
        }
      }
    }

    expect(violations).toEqual([]);
  });

  it("does not reintroduce Tailwind utilities or config", () => {
    const violations: string[] = [];
    const utilityPattern =
      /\b(?:flex|grid|hidden|block|inline-flex|rounded(?:-[a-z0-9]+)?|border(?:-[a-z0-9/]+)?|bg-[a-z0-9-]+|text-[a-z0-9-]+|px-[0-9.]+|py-[0-9.]+|mt-[0-9.]+|mb-[0-9.]+|gap-[0-9.]+|size-[0-9.]+|animate-[a-z0-9[\]_-]+|truncate|sr-only|space-[xy]-[0-9.]+|hover:[a-z0-9-]+|focus-visible:[a-z0-9-]+|sm:[a-z0-9-]+|md:[a-z0-9-]+|lg:[a-z0-9-]+)\b/;

    for (const filePath of sourceFiles(sourceRoot)) {
      if (!filePath.endsWith(".tsx") || /\.test\.tsx$/.test(filePath)) continue;
      const source = readFileSync(filePath, "utf8");
      const classNameLiterals = source.matchAll(/className=(?:"([^"]*)"|\{`([^`]*)`\})/g);
      for (const match of classNameLiterals) {
        const value = match[1] ?? match[2] ?? "";
        const cleaned = value
          .replace(/\$\{[^}]*\}/g, "")
          .replace(/\b(?:markdown-content|test-bar-segment)\b/g, "");
        if (utilityPattern.test(cleaned)) {
          violations.push(
            `${path.relative(sourceRoot, filePath)}: className="${value}"`,
          );
        }
      }
    }

    const css = readFileSync(path.join(sourceRoot, "app", "globals.css"), "utf8");
    if (/@import\s+["']tailwindcss["']|@theme\b|@tailwind\b/.test(css)) {
      violations.push("src/app/globals.css still contains Tailwind directives");
    }

    const nextConfig = readFileSync(
      path.resolve(process.cwd(), "next.config.ts"),
      "utf8",
    );
    if (nextConfig.includes("@tailwindcss/turbopack")) {
      violations.push("next.config.ts still loads @tailwindcss/turbopack");
    }

    expect(violations).toEqual([]);
  });

  it("does not keep removed styling dependencies in package.json", () => {
    const pkg = JSON.parse(
      readFileSync(path.resolve(process.cwd(), "package.json"), "utf8"),
    ) as {
      dependencies?: Record<string, string>;
      devDependencies?: Record<string, string>;
    };
    const all = { ...pkg.dependencies, ...pkg.devDependencies };
    const removed = [
      "tailwindcss",
      "@tailwindcss/turbopack",
      "tailwind-merge",
      "clsx",
      "class-variance-authority",
      "sonner",
      "@radix-ui/react-dialog",
      "@radix-ui/react-progress",
      "@radix-ui/react-scroll-area",
      "@radix-ui/react-slot",
      "@radix-ui/react-tabs",
    ];
    expect(removed.filter((name) => name in all)).toEqual([]);
  });

  it("routes lesson completion side effects through the shared service", () => {
    const completionActions = [
      "features/workspace/actions/submit-lesson-solution.ts",
      "features/workspace/actions/submit-quiz-attempt.ts",
      "features/workspace/actions/complete-article-lesson.ts",
    ];

    for (const relativePath of completionActions) {
      const source = readFileSync(path.join(sourceRoot, relativePath), "utf8");
      expect(source, relativePath).toContain("recordLessonCompletion");
      expect(source, relativePath).not.toContain("awardAchievements");
    }
  });
});
