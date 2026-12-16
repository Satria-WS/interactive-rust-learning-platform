"use client";

import * as React from "react";
import { styled } from "@mui/material/styles";

const StyledLabel = styled("label")(({ theme }) => ({
  display: "block",
  marginBottom: theme.spacing(0.75),
  fontSize: "0.875rem",
  fontWeight: 600,
  lineHeight: 1,
  color: theme.palette.text.primary,
}));

export const Label = React.forwardRef<
  HTMLLabelElement,
  React.LabelHTMLAttributes<HTMLLabelElement>
>(({ className, ...props }, ref) => (
  <StyledLabel ref={ref} className={className} {...props} />
));
Label.displayName = "Label";