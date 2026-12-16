"use client";

import * as React from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { X } from "lucide-react";

const visuallyHidden = {
  border: 0,
  clip: "rect(0 0 0 0)",
  height: "1px",
  margin: "-1px",
  overflow: "hidden",
  padding: 0,
  position: "absolute",
  whiteSpace: "nowrap",
  width: "1px",
} as const;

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
  const titleId = React.useId();
  const descriptionId = React.useId();

  return (
    <Drawer
      anchor={side}
      variant="temporary"
      open={open}
      onClose={() => onOpenChange(false)}
      transitionDuration={{ enter: 250, exit: 250 }}
      ModalProps={{
        role: "dialog",
        "aria-modal": true,
        "aria-labelledby": titleId,
        "aria-describedby": descriptionId,
      }}
      slotProps={{
        paper: {
          className,
          sx: {
            position: "relative",
            display: "flex",
            flexDirection: "column",
            width: "85vw",
            maxWidth: 384,
            height: "100%",
            overflowX: "hidden",
            p: 2.5,
          },
        },
      }}
    >
      <IconButton
        type="button"
        aria-label="Close"
        onClick={() => onOpenChange(false)}
        sx={{
          position: "absolute",
          right: 16,
          top: 16,
          borderRadius: 0.5,
          p: 0.5,
          color: "text.secondary",
          opacity: 0.8,
          "&:hover": {
            backgroundColor: "var(--surface-muted)",
            opacity: 1,
          },
        }}
      >
        <X size={16} aria-hidden="true" />
      </IconButton>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 0.75,
          pr: 3,
          textAlign: "left",
        }}
      >
        <Typography
          component="h2"
          id={titleId}
          sx={{
            fontSize: "1.125rem",
            lineHeight: "1.75rem",
            fontWeight: 700,
            letterSpacing: "-0.025em",
          }}
        >
          {title}
        </Typography>
        {description ? (
          <Typography
            component="p"
            id={descriptionId}
            sx={{
              fontSize: "0.875rem",
              lineHeight: "1.25rem",
              color: "text.secondary",
            }}
          >
            {description}
          </Typography>
        ) : (
          <Box component="p" id={descriptionId} sx={visuallyHidden}>
            Navigation menu
          </Box>
        )}
      </Box>
      <Box
        sx={{
          minHeight: 0,
          flex: 1,
          overflowY: "auto",
          mt: 2,
        }}
      >
        {children}
      </Box>
    </Drawer>
  );
}
