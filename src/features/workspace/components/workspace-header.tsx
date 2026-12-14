"use client";

import { useState } from "react";
import Link from "next/link";
import { Flame, Menu, Settings, Sparkles, UserRound } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Sheet } from "@/components/ui/sheet";
import { calculateLevel } from "@/lib/gamification";
import type { LessonNavigationItem } from "@/types/lesson-navigation";

/**
 * Screenshot-inspired coding workspace header:
 * brand far left, course/module/current-lesson breadcrumb center-left,
 * learner and utility cluster far right. Article and quiz lessons keep
 * using LessonPageHeader.
 */
export default function WorkspaceHeader({
  learner,
  stats,
  courseTitle,
  moduleTitle,
  lessonSlug,
  lessonTitle,
  courseHref,
  lessons,
  onLessonSelect,
}: {
  learner: { name: string; role: string };
  stats: { totalXp: number; currentStreak: number };
  courseTitle: string;
  moduleTitle?: string;
  lessonSlug: string;
  lessonTitle: string;
  courseHref?: string;
  lessons?: LessonNavigationItem[];
  onLessonSelect?: (slug: string) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const level = calculateLevel(stats.totalXp);
  const canSelectLesson =
    Boolean(onLessonSelect) &&
    Array.isArray(lessons) &&
    lessons.some((lesson) => lesson.slug === lessonSlug);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-border bg-surface px-3 py-2 sm:px-4">
      <Link
        href="/learn"
        aria-label="KaratRust home"
        className="flex items-center gap-2 rounded-md font-black tracking-tight text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span className="flex size-7 items-center justify-center rounded-lg bg-brand text-xs text-brand-foreground">
          KR
        </span>
      </Link>

      <nav
        aria-label="Lesson context"
        className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5 text-xs text-muted-foreground"
      >
        {courseHref ? (
          <Link
            href={courseHref}
            aria-label={`Back to ${courseTitle} course`}
            className="max-w-40 truncate font-medium transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {courseTitle}
          </Link>
        ) : (
          <span className="max-w-40 truncate font-medium">{courseTitle}</span>
        )}
        {moduleTitle ? (
          <>
            <span aria-hidden="true">/</span>
            <span className="hidden max-w-32 truncate sm:inline">{moduleTitle}</span>
          </>
        ) : null}
        <span aria-hidden="true">/</span>
        {canSelectLesson && onLessonSelect ? (
          <Select
            aria-label="Jump to lesson"
            defaultValue={lessonSlug}
            onChange={(event) => onLessonSelect(event.target.value)}
            className="h-7 max-w-44 rounded-md border-border bg-surface px-2 text-xs sm:max-w-52"
          >
            {(lessons ?? []).map((lesson) => (
              <option key={lesson.slug} value={lesson.slug}>
                {lesson.title}
              </option>
            ))}
          </Select>
        ) : (
          <span className="max-w-40 truncate font-semibold text-foreground">
            {lessonTitle}
          </span>
        )}
      </nav>

      <div className="flex items-center gap-1.5 sm:gap-2">
        <Link
          href="/profile"
          aria-label={`Level ${level}, ${stats.totalXp} XP, ${stats.currentStreak} day streak, open profile`}
          className="hidden items-center gap-2 rounded-full border border-border bg-surface px-2.5 py-1 text-xs font-semibold text-foreground transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:inline-flex"
        >
          <span className="inline-flex items-center gap-1 text-brand">
            <Sparkles className="size-3.5" aria-hidden="true" />
            Level {level}
          </span>
          <span className="inline-flex items-center gap-1 text-warning">
            <Flame className="size-3.5" aria-hidden="true" />
            {stats.currentStreak}
          </span>
        </Link>

        <Link
          href="/profile"
          className="hidden items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:flex"
        >
          <UserRound className="size-4" aria-hidden="true" />
          <span className="max-w-28 truncate">{learner.name}</span>
        </Link>

        <Button asChild variant="outline" size="sm" className="hidden md:inline-flex">
          <Link href="/learn">Exit</Link>
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label="Open workspace menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          <Menu aria-hidden="true" />
        </Button>
      </div>

      <Sheet
        open={menuOpen}
        onOpenChange={setMenuOpen}
        title="Workspace menu"
        description="Leave this lesson or manage your account"
        side="right"
      >
        <nav aria-label="Workspace menu" className="flex flex-col gap-1">
          <Link
            href="/learn"
            onClick={closeMenu}
            className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-surface-muted"
          >
            Exit
          </Link>
          <Link
            href="/profile"
            onClick={closeMenu}
            className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-surface-muted"
          >
            <UserRound className="size-4" aria-hidden="true" />
            {learner.name}
          </Link>
          <Link
            href="/settings"
            onClick={closeMenu}
            className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-surface-muted"
          >
            <Settings className="size-4" aria-hidden="true" />
            Settings
          </Link>
        </nav>
      </Sheet>
    </header>
  );
}