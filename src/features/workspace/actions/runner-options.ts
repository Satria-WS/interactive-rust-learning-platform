export function readRunnerOptions(formData: FormData) {
  return {
    edition: String(formData.get("edition") ?? "2021"),
    channel: String(formData.get("channel") ?? "stable"),
    mode: String(formData.get("mode") ?? "debug"),
    stdin: String(formData.get("stdin") ?? ""),
    crates: String(formData.get("crates") ?? ""),
  };
}
