export type LessonGuide =
  | {
      recognized: true;
      title: string;
      task: string;
      starterCode: string;
      contentMarkdown: string;
    }
  | {
      recognized: false;
      contentMarkdown: string;
    };

export function parseLessonGuide(contentMarkdown: string): LessonGuide {
  const lines = contentMarkdown.replace(/\r\n/g, "\n").split("\n");
  const titleMatch = lines[0]?.match(/^\[Exercise \d+\]\s+(.+?)\s*$/);
  const taskIndex = lines.findIndex((line) => /^Task:\s*/.test(line));

  if (!titleMatch || taskIndex < 0) {
    return { recognized: false, contentMarkdown };
  }

  const hintIndex = lines.findIndex(
    (line, index) => index > taskIndex && /^Hint:\s*/.test(line),
  );
  const starterIndex = lines.findIndex(
    (line, index) => index > hintIndex && /^Starter Code:\s*$/.test(line),
  );

  if (hintIndex < 0 || starterIndex < 0) {
    return { recognized: false, contentMarkdown };
  }

  const taskLines = lines.slice(taskIndex, hintIndex);
  const taskMatch = taskLines[0].match(/^Task:\s*(.*)$/);
  const task = [taskMatch?.[1] ?? "", ...taskLines.slice(1)].join("\n").trim();

  let codeFenceIndex = starterIndex + 1;
  while (lines[codeFenceIndex]?.trim() === "") {
    codeFenceIndex += 1;
  }

  if (!task || lines[codeFenceIndex] !== "```rust") {
    return { recognized: false, contentMarkdown };
  }

  const closingFenceIndex = lines.lastIndexOf("```");
  if (
    closingFenceIndex <= codeFenceIndex ||
    lines.slice(closingFenceIndex + 1).some((line) => line.trim() !== "")
  ) {
    return { recognized: false, contentMarkdown };
  }

  const starterCode = lines
    .slice(codeFenceIndex + 1, closingFenceIndex)
    .join("\n")
    .trim();

  if (!/^fn main\(\)\s*\{/.test(starterCode)) {
    return { recognized: false, contentMarkdown };
  }

  const beforeHint = lines
    .slice(0, hintIndex)
    .join("\n")
    .replace(/\n+$/, "");
  const starterSection = lines
    .slice(starterIndex)
    .join("\n")
    .replace(/^\n+/, "");

  return {
    recognized: true,
    title: titleMatch[1],
    task,
    starterCode,
    contentMarkdown: `${beforeHint}\n\n${starterSection}`,
  };
}
