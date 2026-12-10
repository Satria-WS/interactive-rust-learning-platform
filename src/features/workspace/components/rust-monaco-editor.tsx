"use client";

import { useEffect, useRef, useState } from "react";
import Editor from "@monaco-editor/react";

export default function RustMonacoEditor({
  code,
  onChange,
  path,
  readOnly = false,
}: {
  code: string;
  onChange: (code: string) => void;
  path: string;
  readOnly?: boolean;
}) {
  const mountedRef = useRef(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    mountedRef.current = true;
    const frame = window.requestAnimationFrame(() => setIsMounted(true));

    return () => {
      mountedRef.current = false;
      window.cancelAnimationFrame(frame);
      setIsMounted(false);
    };
  }, []);

  if (!isMounted) {
    return (
      <div className="h-full animate-pulse bg-zinc-900" aria-label="Loading code editor" />
    );
  }

  return (
    <Editor
      height="100%"
      language="rust"
      theme="vs-dark"
      value={code}
      path={path}
      keepCurrentModel={false}
      saveViewState={false}
      onChange={(value) => onChange(value ?? "")}
      onMount={(editor) => {
        if (!mountedRef.current) editor.dispose();
      }}
      options={{
        minimap: { enabled: false },
        scrollBeyondLastLine: false,
        fontFamily: "var(--font-geist-mono)",
        fontSize: 14,
        automaticLayout: true,
        readOnly,
        domReadOnly: readOnly,
      }}
    />
  );
}