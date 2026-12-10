import Link from "next/link";

import { Button } from "@/components/ui/button";
import type { LessonNavigation as LessonNavigationData } from "@/features/curriculum/queries/get-lesson-navigation";

export default function LessonNavigation({
  navigation,
  className,
}: {
  navigation: LessonNavigationData;
  className?: string;
}) {
  const { previous, next } = navigation;
  if (!previous && !next) return null;

  return (
    <nav
      aria-label="Lesson navigation"
      className={`flex flex-wrap items-center justify-between gap-2 ${className ?? ""}`}
    >
      {previous ? (
        <Button asChild variant="outline" size="sm">
          <Link href={`/workspace/${previous.slug}`} title={previous.title}>
            ← Previous
          </Link>
        </Button>
      ) : (
        <Button variant="outline" size="sm" disabled>
          ← Previous
        </Button>
      )}
      {next ? (
        <Button asChild variant="outline" size="sm">
          <Link href={`/workspace/${next.slug}`} title={next.title}>
            Next →
          </Link>
        </Button>
      ) : (
        <Button variant="outline" size="sm" disabled>
          Next →
        </Button>
      )}
    </nav>
  );
}
