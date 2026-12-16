"use client";

import { useSyncExternalStore } from "react";
import MuiAlert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Snackbar from "@mui/material/Snackbar";

type ToastSeverity = "success" | "error";

type ToastItem = {
  id: number;
  message: string;
  severity: ToastSeverity;
  duration: number;
};

let toasts: ToastItem[] = [];
let nextId = 1;
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return toasts;
}

const serverSnapshot: ToastItem[] = [];
function getServerSnapshot() {
  return serverSnapshot;
}

function dismissToast(id: number) {
  toasts = toasts.filter((item) => item.id !== id);
  emit();
}

function addToast(
  severity: ToastSeverity,
  message: string,
  options?: { duration?: number },
) {
  const id = nextId++;
  const duration = options?.duration ?? 4000;
  toasts = [...toasts, { id, message, severity, duration }];
  emit();
  if (duration > 0) {
    window.setTimeout(() => dismissToast(id), duration);
  }
  return id;
}

/**
 * MUI Snackbar/Alert replacement for Sonner keeping the existing
 * `toast.success` / `toast.error` callsite API. Toasts render top-right
 * and stack vertically.
 */
export const toast = {
  success(message: string, options?: { duration?: number }) {
    return addToast("success", message, options);
  },
  error(message: string, options?: { duration?: number }) {
    return addToast("error", message, options);
  },
  dismiss(id: number) {
    dismissToast(id);
  },
};

export function Toaster() {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <Snackbar
      open={items.length > 0}
      anchorOrigin={{ vertical: "top", horizontal: "right" }}
      autoHideDuration={null}
      onClose={() => {
        const last = items.at(-1);
        if (last) dismissToast(last.id);
      }}
      sx={{
        top: 16,
        right: 16,
        left: "auto",
        bottom: "auto",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 1,
          maxWidth: "24rem",
        }}
      >
        {items.map((item) => (
          <MuiAlert
            key={item.id}
            severity={item.severity}
            variant="filled"
            onClose={() => dismissToast(item.id)}
            role={item.severity === "error" ? "alert" : "status"}
            sx={{ boxShadow: 5, alignItems: "center" }}
          >
            {item.message}
          </MuiAlert>
        ))}
      </Box>
    </Snackbar>
  );
}
