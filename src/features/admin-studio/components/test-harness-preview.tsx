"use client";

import { useId, useState } from "react";
import Box from "@mui/material/Box";
import MuiDialog from "@mui/material/Dialog";
import { Loader2, Play } from "lucide-react";

import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { runAdminTestHarness } from "@/features/admin-studio/actions/run-admin-test-harness";
import type { RustExecutionResult } from "@/types/rust-execution";

export default function TestHarnessPreview({
  lessonId,
  code,
}: {
  lessonId: string;
  code: string;
}) {
  const [open, setOpen] = useState(false);
  const [running, setRunning] = useState(false);
  const [message, setMessage] = useState("");
  const [result, setResult] = useState<RustExecutionResult | null>(null);
  const titleId = useId();
  const descriptionId = useId();

  async function handleRun() {
    setRunning(true);
    setMessage("");
    try {
      const response = await runAdminTestHarness(lessonId);
      setMessage(response.message);
      setResult(response.data ?? null);
    } finally {
      setRunning(false);
    }
  }

  if (!code.trim()) return null;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button type="button" variant="outline" size="sm">
          Preview test harness
        </Button>
      </DialogTrigger>
      <MuiDialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="md"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        slotProps={{
          paper: {
            sx: {
              maxHeight: "85vh",
              overflowY: "auto",
              position: "relative",
              display: "grid",
              gap: 2,
              p: 3,
            },
          },
        }}
      >
        <DialogHeader>
          <DialogTitle id={titleId}>Preview test harness</DialogTitle>
          <DialogDescription id={descriptionId}>
            Runs the saved solution plus the hidden test harness through the Rust
            Playground. Use this to check that the tests compile and pass.
          </DialogDescription>
        </DialogHeader>

        <Box>
          <Button
            type="button"
            onClick={() => void handleRun()}
            disabled={running}
          >
            {running ? (
              <Box
                component="span"
                aria-hidden="true"
                sx={{
                  display: "inline-flex",
                  animation: "spin 1s linear infinite",
                }}
              >
                <Loader2 size={16} aria-hidden="true" />
              </Box>
            ) : (
              <Play size={16} aria-hidden="true" />
            )}
            {running ? "Running…" : "Run test harness"}
          </Button>
        </Box>

        <Box aria-live="polite">
          {message ? (
            <Alert variant={result?.success ? "success" : "warning"}>{message}</Alert>
          ) : (
            <Box
              component="p"
              sx={{
                m: 0,
                fontSize: "0.875rem",
                lineHeight: "1.25rem",
                color: "text.secondary",
              }}
            >
              The preview uses the last saved lesson code. Save your changes
              before running it.
            </Box>
          )}
        </Box>

        {result ? (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <Box>
              <Box
                component="h4"
                sx={{
                  m: 0,
                  mb: 1,
                  fontSize: "0.875rem",
                  lineHeight: "1.25rem",
                  fontWeight: 600,
                  color: "text.primary",
                }}
              >
                Output
              </Box>
              <Box
                component="pre"
                sx={{
                  m: 0,
                  maxHeight: 160,
                  overflow: "auto",
                  borderRadius: "8px",
                  bgcolor: (theme) => theme.palette.terminal.background,
                  p: 1.5,
                  fontSize: "0.875rem",
                  lineHeight: "1.25rem",
                  color: (theme) => theme.palette.auth.accentSoft,
                }}
              >
                {result.stdout || "No output"}
              </Box>
            </Box>
            <Box>
              <Box
                component="h4"
                sx={{
                  m: 0,
                  mb: 1,
                  fontSize: "0.875rem",
                  lineHeight: "1.25rem",
                  fontWeight: 600,
                  color: "text.primary",
                }}
              >
                Errors
              </Box>
              <Box
                component="pre"
                sx={{
                  m: 0,
                  maxHeight: 160,
                  overflow: "auto",
                  borderRadius: "8px",
                  bgcolor: (theme) => theme.palette.terminal.background,
                  p: 1.5,
                  fontSize: "0.875rem",
                  lineHeight: "1.25rem",
                  color: (theme) => theme.palette.terminal.red,
                }}
              >
                {result.stderr || "No errors"}
              </Box>
            </Box>
            {result.tests.length > 0 ? (
              <Box>
                <Box
                  component="h4"
                  sx={{
                    m: 0,
                    mb: 1,
                    fontSize: "0.875rem",
                    lineHeight: "1.25rem",
                    fontWeight: 600,
                    color: "text.primary",
                  }}
                >
                  Tests
                </Box>
                <Box
                  component="ul"
                  sx={{
                    m: 0,
                    p: 0,
                    listStyle: "none",
                    display: "flex",
                    flexDirection: "column",
                    gap: 0.5,
                    fontSize: "0.875rem",
                    lineHeight: "1.25rem",
                  }}
                >
                  {result.tests.map((test, index) => (
                    <Box
                      component="li"
                      key={`${test.name}-${index}`}
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: 1.5,
                      }}
                    >
                      <Box
                        component="span"
                        sx={{
                          wordBreak: "break-all",
                          fontFamily: (theme) => theme.fontFamilyMono,
                        }}
                      >
                        {test.name}
                      </Box>
                      <Box
                        component="span"
                        sx={{
                          color:
                            test.status === "passed"
                              ? "success.main"
                              : "error.main",
                        }}
                      >
                        {test.status}
                      </Box>
                    </Box>
                  ))}
                </Box>
              </Box>
            ) : null}
          </Box>
        ) : null}
      </MuiDialog>
    </Dialog>
  );
}
