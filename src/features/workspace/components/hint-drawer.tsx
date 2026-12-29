"use client";

import { useRef, useState, useTransition } from "react";
import Box from "@mui/material/Box";

import { learnMix, learnToken } from "@/components/learn/learn-styles";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { recordHintView } from "@/features/workspace/actions/record-hint-view";
import {
  workspaceClayButton,
  workspaceClaySurface,
} from "@/features/workspace/components/workspace-styles";
import type { HintsJson } from "@/features/workspace/types/workspace.types";

export default function HintDrawer({
  hints,
  lessonSlug,
}: {
  hints: HintsJson;
  lessonSlug: string;
}) {
  const [open, setOpen] = useState(false);
  const reported = useRef(false);
  const [, startTransition] = useTransition();

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);

    if (nextOpen && !reported.current) {
      reported.current = true;
      startTransition(async () => {
        await recordHintView(lessonSlug);
      });
    }
  }

  if (hints.length === 0) return null;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size="sm"
          sx={workspaceClayButton({ secondary: true })}
        >
          Show hints
        </Button>
      </DialogTrigger>
      <DialogContent
        sx={{
          ...workspaceClaySurface("surface"),
          borderRadius: "28px",
          p: 3,
        }}
      >
        <DialogHeader>
          <DialogTitle>Hints</DialogTitle>
          <DialogDescription>
            Read one hint at a time. Opening hints is recorded with your progress.
          </DialogDescription>
        </DialogHeader>
        <Box
          sx={{
            position: "relative",
            maxHeight: "16rem",
            width: "100%",
            overflow: "auto",
          }}
        >
          <Box
            component="ul"
            sx={{
              m: 0,
              p: 0,
              listStyle: "none",
              display: "flex",
              flexDirection: "column",
              gap: 1.25,
              pr: 1,
              fontSize: "0.875rem",
              lineHeight: 1.6,
              color: learnToken("ink"),
            }}
          >
            {hints.map((hint, index) => (
              <Box
                component="li"
                key={index}
                sx={{
                  borderRadius: "16px",
                  border: `2px solid ${learnMix("butter", 45)}`,
                  backgroundColor: learnMix("butter", 24),
                  boxShadow: [
                    `inset 2px 2px 4px ${learnMix("surface", 70)}`,
                    `3px 4px 0 ${learnMix("ink", 6)}`,
                  ].join(", "),
                  p: 1.75,
                }}
              >
                {hint}
              </Box>
            ))}
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
