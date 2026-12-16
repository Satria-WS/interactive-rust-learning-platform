"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";

import { Input, type InputProps } from "@/components/ui/input";

export function PasswordInput({ className, ...props }: InputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <Box sx={{ position: "relative", width: "100%" }}>
      <Input
        {...props}
        type={visible ? "text" : "password"}
        className={className}
        sx={{ pr: 5 }}
      />
      <IconButton
        type="button"
        onClick={() => setVisible((current) => !current)}
        aria-label={visible ? "Hide password" : "Show password"}
        aria-pressed={visible}
        sx={{
          position: "absolute",
          right: 4,
          top: "50%",
          transform: "translateY(-50%)",
          width: 32,
          height: 32,
          borderRadius: 1.5,
          color: "text.secondary",
          "&:hover": {
            backgroundColor: "var(--surface-muted)",
            color: "text.primary",
          },
        }}
      >
        {visible ? (
          <EyeOff size={16} aria-hidden="true" />
        ) : (
          <Eye size={16} aria-hidden="true" />
        )}
      </IconButton>
    </Box>
  );
}
