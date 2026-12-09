"use client";

import Editor from "@monaco-editor/react";

export default function RustMonacoEditor({
  code,
  onChange,
}: {
  code: string;
  onChange: (code: string) => void;
}) {
  return (
    <Editor
      height="100%"
      language="rust"
      theme="vs-dark"
      value={code}
      onChange={(value) => onChange(value ?? "")}
      options={{
        minimap: { enabled: false },
        scrollBeyondLastLine: false,
        fontFamily: "var(--font-geist-mono)",
        fontSize: 14,
        automaticLayout: true,
      }}
    />
  );
}