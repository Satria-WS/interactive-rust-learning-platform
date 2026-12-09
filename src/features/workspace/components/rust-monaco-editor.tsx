"use client";

import { useState } from "react";
import Editor from "@monaco-editor/react";
import { useAutoSaveCode } from "@/features/workspace/hooks/use-auto-save-code";

export default function RustMonacoEditor({
  starterCode,
}: {
  starterCode: string;
}) {
  return <EditorWithStarterCode key={starterCode} starterCode={starterCode} />;
}

function EditorWithStarterCode({ starterCode }: { starterCode: string }) {
  const [value, setValue] = useState(starterCode);
  useAutoSaveCode(value);

  return (
    <Editor
      height="300px"
      language="rust"
      theme="vs-dark"
      value={value}
      onChange={(value) => setValue(value ?? starterCode)}
    />
  );
}