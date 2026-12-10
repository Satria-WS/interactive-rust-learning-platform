import * as React from "react";

import { cn } from "@/lib/utils";

const Separator = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    role="presentation"
    className={cn("mx-6 my-6 h-px bg-border", className)}
    {...props}
  />
));
Separator.displayName = "Separator";

export { Separator };
