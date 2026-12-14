import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import LessonNavigation from "@/features/workspace/components/lesson-navigation";
import type { LessonNavigation as LessonNavigationData } from "@/types/lesson-navigation";

export default function LessonPageHeader({
  courseTitle,
  moduleTitle,
  title,
  navigation,
  backHref,
}: {
  courseTitle: string;
  moduleTitle?: string;
  title: string;
  navigation: LessonNavigationData;
  backHref?: string;
}) {
  return (
    <header className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-border bg-surface px-4 py-3 sm:px-6">
      <div className="flex min-w-0 flex-wrap items-center gap-3">
        {backHref ? (
          <Button asChild variant="outline" size="sm">
            <Link href={backHref} className="gap-1.5">
              <ArrowLeft aria-hidden="true" />
              Back to course
            </Link>
          </Button>
        ) : null}
        <div className="min-w-0">
          <nav aria-label="Lesson context" className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
            <span className="truncate">{courseTitle}</span>
            {moduleTitle ? (
              <>
                <span aria-hidden="true">/</span>
                <span className="truncate">{moduleTitle}</span>
              </>
            ) : null}
            {navigation.total > 0 ? (
              <>
                <span aria-hidden="true">/</span>
                <span>
                  Lesson {navigation.position} of {navigation.total}
                </span>
              </>
            ) : null}
          </nav>
          <h1 className="truncate text-lg font-bold tracking-tight text-foreground">
            {title}
          </h1>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <LessonNavigation navigation={navigation} />
        <Button asChild variant="outline" size="sm">
          <Link href="/learn">Exit</Link>
        </Button>
      </div>
    </header>
  );
}
