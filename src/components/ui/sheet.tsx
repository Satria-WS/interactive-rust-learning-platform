"use client";

import * as React from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export function Sheet({
  open,
  onOpenChange,
  title,
  description,
  side = "left",
  className,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  side?: "left" | "right";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn(
          // The dialog content is portaled directly under document.body and
          // uses position: fixed, so these edge anchors resolve against the
          // viewport, not any ancestor container. Explicit per-edge overrides
          // cancel the base dialog's centered left-1/2/top-1/2 transforms and
          // keep the panel flush against the chosen viewport edge.
          "fixed top-0 bottom-0 z-50 w-[85vw] max-w-sm overflow-x-hidden rounded-none p-5 translate-x-0 translate-y-0",
          // Slide with transform: translateX(...) only — GPU-composited and
          // layout-neutral. Fixed boxes never add page overflow, and the
          // panel itself clips its own horizontal overflow.
          side === "left"
            ? "left-0 right-auto data-[state=open]:animate-[sheet-slide-in-left_250ms_ease-out] data-[state=closed]:animate-[sheet-slide-out-left_250ms_ease-in]"
            : "left-auto right-0 data-[state=open]:animate-[sheet-slide-in-right_250ms_ease-out] data-[state=closed]:animate-[sheet-slide-out-right_250ms_ease-in]",
          className,
        )}
      >
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description ? (
            <DialogDescription>{description}</DialogDescription>
          ) : (
            <DialogDescription className="sr-only">
              Navigation menu
            </DialogDescription>
          )}
        </DialogHeader>
        <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
      </DialogContent>
    </Dialog>
  );
}