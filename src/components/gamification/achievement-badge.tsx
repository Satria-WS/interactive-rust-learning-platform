import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const achievementBadgeVariants = cva(
  "flex items-center gap-3 rounded-lg border border-border bg-surface p-4 shadow-sm transition-shadow hover:shadow-md",
  {
    variants: {
      variant: {
        default: "border-brand/20",
        special: "border-info/20",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

interface AchievementBadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof achievementBadgeVariants> {
  title: string;
  icon: string;
  description: string;
  slug: string;
  xp?: number;
}

export function AchievementBadge({
  className,
  variant = "default",
  title,
  icon,
  description,
  xp,
  ...props
}: AchievementBadgeProps) {
  return (
    <div
      className={cn(achievementBadgeVariants({ variant }), className)}
      aria-label={`${title} achievement badge`}
      role="img"
      {...props}
    >
      <div className="text-2xl" aria-hidden="true">
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-foreground">{title}</p>
        <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
          {description}
        </p>
      </div>
      {xp !== undefined ? (
        <Badge variant="outline" className="shrink-0 bg-surface-muted px-2 py-1">
          +{xp} XP
        </Badge>
      ) : null}
    </div>
  );
}
