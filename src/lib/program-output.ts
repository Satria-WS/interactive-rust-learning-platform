export function normalizeProgramOutput(output: string): string {
  return output.replace(/\r\n?/g, "\n");
}

export function matchesExpectedOutput(
  actual: string,
  expected: string,
): boolean {
  return normalizeProgramOutput(actual) === normalizeProgramOutput(expected);
}
