"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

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
          <Link
            href={`/workspace/${previous.slug}`}
            title={previous.title}
            aria-label={`Previous lesson: ${previous.title}`}
            className="gap-1.5"
          >
            <ArrowLeft aria-hidden="true" />
            <span className="hidden sm:inline">Previous</span>
          </Link>
        </Button>
      ) : (
        <Button variant="outline" size="sm" disabled aria-label="No previous lesson">
          <ArrowLeft aria-hidden="true" />
          <span className="hidden sm:inline">Previous</span>
        </Button>
      )}
      {next ? (
        <Button asChild variant="outline" size="sm">
          <Link
            href={`/workspace/${next.slug}`}
            title={next.title}
            aria-label={`Next lesson: ${next.title}`}
            className="gap-1.5"
          >
            <span className="hidden sm:inline">Next</span>
            <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      ) : (
        <Button variant="outline" size="sm" disabled aria-label="No next lesson">
          <span className="hidden sm:inline">Next</span>
          <ArrowRight aria-hidden="true" />
        </Button>
      )}
    </nav>
  );
}
