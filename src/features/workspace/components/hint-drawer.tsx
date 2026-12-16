"use client";

import { useRef, useState, useTransition } from "react";
import Box from "@mui/material/Box";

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
        <Button type="button" variant="outline" size="sm">
          Show hints
        </Button>
      </DialogTrigger>
      <DialogContent>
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
              gap: 1,
              pr: 1,
              fontSize: "0.875rem",
              lineHeight: "1.25rem",
              color: "text.secondary",
            }}
          >
            {hints.map((hint, index) => (
              <Box
                component="li"
                key={index}
                sx={{
                  borderRadius: "0.5rem",
                  bgcolor: "surfaceMuted",
                  p: 1.5,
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
