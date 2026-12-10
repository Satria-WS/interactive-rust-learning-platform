import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DifficultyBadge } from "@/components/ui/difficulty-badge";
import { Progress } from "@/components/ui/progress";

import type { PathCourseProgress } from "../types/learning-path.types";

function statusBadge(course: PathCourseProgress) {
  if (course.isComplete) {
    return <Badge variant="success">Completed</Badge>;
  }
  if (course.completedLessons > 0) {
    return <Badge variant="secondary">In progress</Badge>;
  }
  return <Badge variant="outline">Not started</Badge>;
}

export function PathCourseCard({ course }: { course: PathCourseProgress }) {
  return (
    <Card>
      <CardHeader className="gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4">
          <span
            aria-hidden="true"
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-soft text-sm font-bold text-brand"
          >
            {course.position}
          </span>
          <div>
            <CardTitle className="text-lg">
              <Link
                href={`/courses/${course.slug}`}
                className="underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {course.title}
              </Link>
            </CardTitle>
            <p className="mt-1 text-sm text-muted-foreground">
              {course.description}
            </p>
            <p className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span>
                {course.lessonCount}{" "}
                {course.lessonCount === 1 ? "lesson" : "lessons"} ·{" "}
                {course.totalMinutes} min
              </span>
              <DifficultyBadge difficulty={course.difficulty} />
            </p>
          </div>
        </div>
        {statusBadge(course)}
      </CardHeader>
      <CardContent className="space-y-3">
        <Progress
          value={course.percentage}
          aria-label={`${course.title} progress`}
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-sm text-muted-foreground">
            {course.completedLessons} of {course.lessonCount} lessons complete
            {" · "}
            {course.percentage}%
          </span>
          {course.nextLesson ? (
            <Button asChild variant="outline" size="sm">
              <Link href={`/workspace/${course.nextLesson.slug}`}>
                {course.completedLessons > 0 ? "Continue course" : "Start course"}
              </Link>
            </Button>
          ) : course.isComplete ? (
            <span className="text-sm font-medium text-success">
              All lessons complete
            </span>
          ) : (
            <span className="text-sm text-muted-foreground">No lessons yet</span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
