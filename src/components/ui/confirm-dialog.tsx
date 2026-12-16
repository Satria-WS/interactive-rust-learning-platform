"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { Loader2 } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  pending = false,
  destructive = false,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  pending?: boolean;
  destructive?: boolean;
  onConfirm: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button
            type="button"
            variant="outlined"
            color="inherit"
            onClick={() => onOpenChange(false)}
            disabled={pending}
            sx={{ color: "text.primary" }}
          >
            {cancelLabel}
          </Button>
          <Button
            type="button"
            variant="contained"
            color={destructive ? "error" : "primary"}
            onClick={onConfirm}
            disabled={pending}
          >
            {pending ? (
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
            ) : null}
            {confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
