import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

const achievementBadgeVariants = cva(
  "flex items-center gap-3 rounded-lg border border-zinc-200 bg-white p-4 shadow-sm hover:shadow-md transition-shadow",
  {
    variants: {
      variant: {
        default: "border-yellow-300",
        special: "border-purple-300",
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
      <div className="text-2xl">{icon}</div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-zinc-900">{title}</p>
        <p className="mt-1 line-clamp-2 text-xs text-zinc-600">{description}</p>
      </div>
      {xp !== undefined && (
        <Badge variant="outline" className="shrink-0 bg-zinc-50 text-zinc-600 border-zinc-200 px-2 py-1">
          +{xp} XP
        </Badge>
      )}
    </div>
  );
}
