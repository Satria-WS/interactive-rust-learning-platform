"use client";

import * as React from "react";
import FormControl from "@mui/material/FormControl";
import FormHelperText from "@mui/material/FormHelperText";
import FormLabel from "@mui/material/FormLabel";

type FieldControlProps = {
  id: string;
  "aria-invalid": boolean;
  "aria-describedby": string | undefined;
};

export interface FormFieldProps {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  className?: string;
  children: (props: FieldControlProps) => React.ReactNode;
}

export function FormField({
  id,
  label,
  error,
  hint,
  required,
  className,
  children,
}: FormFieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <FormControl
      error={Boolean(error)}
      className={className}
      sx={{ display: "flex", flexDirection: "column", width: "100%" }}
    >
      <FormLabel
        htmlFor={id}
        required={required}
        sx={{ display: "block", mb: 0.75, lineHeight: 1 }}
      >
        {label}
      </FormLabel>
      {children({
        id,
        "aria-invalid": Boolean(error),
        "aria-describedby": describedBy,
      })}
      {hint && (
        <FormHelperText id={hintId} sx={{ mt: 0.75, ml: 0 }}>
          {hint}
        </FormHelperText>
      )}
      {error && (
        <FormHelperText
          id={errorId}
          role="alert"
          error
          sx={{
            mt: 0.75,
            ml: 0,
            fontSize: "0.875rem",
            lineHeight: "1.25rem",
            color: "error.main",
          }}
        >
          {error}
        </FormHelperText>
      )}
    </FormControl>
  );
}
