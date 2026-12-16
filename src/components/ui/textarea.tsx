"use client";

import * as React from "react";
import OutlinedInput from "@mui/material/OutlinedInput";

export interface TextareaProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "color"> {
  error?: string;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    { className, error, "aria-invalid": ariaInvalid, "aria-describedby": ariaDescribedBy, ...props },
    ref,
  ) => {
    return (
      <OutlinedInput
        {...(props as React.ComponentProps<typeof OutlinedInput>)}
        inputRef={ref}
        multiline
        minRows={4}
        error={Boolean(error)}
        className={className}
        sx={{ width: "100%" }}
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
Textarea.displayName = "Textarea";

export { Textarea };
