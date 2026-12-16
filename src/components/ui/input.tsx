"use client";

import * as React from "react";
import OutlinedInput from "@mui/material/OutlinedInput";
import type { SxProps, Theme } from "@mui/material/styles";

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "color"> {
  error?: string;
  sx?: SxProps<Theme>;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type,
      error,
      sx,
      "aria-invalid": ariaInvalid,
      "aria-describedby": ariaDescribedBy,
      ...props
    },
    ref,
  ) => {
    return (
      <OutlinedInput
        {...props}
        inputRef={ref}
        type={type}
        error={Boolean(error)}
        className={className}
        sx={[{ width: "100%" }, ...(Array.isArray(sx) ? sx : [sx])]}
        slotProps={{
          input: {
            "aria-invalid": error ? true : ariaInvalid,
            "aria-describedby": ariaDescribedBy,
          },
        }}
      />
    );
  },
);
Input.displayName = "Input";

export { Input };
