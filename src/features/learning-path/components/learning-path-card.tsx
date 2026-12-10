import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DifficultyBadge } from "@/components/ui/difficulty-badge";
import { Progress } from "@/components/ui/progress";

import type { LearningPathProgress } from "../types/learning-path.types";

export function LearningPathCard({ path }: { path: LearningPathProgress }) {
  return (
    <Card>
      <CardHeader className="gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <CardTitle>
            <Link
              href={`/paths/${path.slug}`}
              className="underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {path.title}
            </Link>
          </CardTitle>
          <p className="mt-2 text-sm text-muted-foreground">{path.description}</p>
          <p className="mt-2 text-xs text-muted-foreground">
            {path.courseCount} {path.courseCount === 1 ? "course" : "courses"} ·{" "}
            {path.lessonCount} {path.lessonCount === 1 ? "lesson" : "lessons"} ·{" "}
            {path.totalMinutes} min
          </p>
        </div>
        <DifficultyBadge difficulty={path.difficulty} />
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between gap-4 text-sm">
          <p className="font-semibold text-foreground">
            {path.completedLessons} of {path.lessonCount} lessons complete
          </p>
          <span className="text-muted-foreground">{path.percentage}%</span>
        </div>
        <Progress value={path.percentage} aria-label={`${path.title} progress`} />
        <div className="flex flex-wrap items-center gap-3">
          <Button asChild size="sm">
            <Link href={`/paths/${path.slug}`}>View path</Link>
          </Button>
          {path.nextLesson ? (
            <Button asChild variant="outline" size="sm">
              <Link href={`/workspace/${path.nextLesson.lessonSlug}`}>
                {path.completedLessons > 0 ? "Continue path" : "Start path"}
              </Link>
            </Button>
          ) : path.isComplete ? (
            <Badge variant="success">Path complete</Badge>
          ) : (
            <span className="text-sm text-muted-foreground">
              {path.courseCount === 0
                ? "No published courses yet"
                : "No lessons available yet"}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
