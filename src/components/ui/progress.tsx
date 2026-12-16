"use client";

import * as React from "react";
import LinearProgress from "@mui/material/LinearProgress";

export interface ProgressProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "color"> {
  value?: number;
  maxValue?: number;
}

/**
 * Determinate progress bar on MUI `LinearProgress` (transform-based bar
 * motion, themed track/bar from `src/lib/mui-theme.ts`). Keeps the previous
 * `value` prop and progressbar ARIA semantics.
 */
const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ className, value = 0, maxValue = 100, ...props }, ref) => {
    const percentage =
      maxValue > 0 ? Math.min(100, Math.max(0, (value / maxValue) * 100)) : 0;
    return (
      <LinearProgress
        ref={ref}
        variant="determinate"
        value={percentage}
        className={className}
        {...props}
      />
    );
  },
);
Progress.displayName = "Progress";

export { Progress };