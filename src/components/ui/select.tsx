"use client";

import * as React from "react";
import NativeSelect from "@mui/material/NativeSelect";
import type { SxProps, Theme } from "@mui/material/styles";

export interface SelectProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  error?: string;
  sx?: SxProps<Theme>;
}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      className,
      error,
      sx,
      "aria-invalid": ariaInvalid,
      "aria-describedby": ariaDescribedBy,
      children,
      ...props
    },
    ref,
  ) => {
    const { name, id, required, disabled, ...inputProps } = props;

    return (
      <NativeSelect
        inputRef={ref as React.Ref<HTMLSelectElement>}
        variant="outlined"
        error={Boolean(error)}
        className={className}
        sx={[{ width: "100%" }, ...(Array.isArray(sx) ? sx : [sx])]}
        inputProps={{
          ...inputProps,
          name,
          id,
          required,
          disabled,
          "aria-invalid": error ? true : ariaInvalid,
          "aria-describedby": ariaDescribedBy,
        }}
      >
        {children}
      </NativeSelect>
    );
  },
);
Select.displayName = "Select";

export { Select };
