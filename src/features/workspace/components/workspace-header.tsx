"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import { Flame, Menu, Settings, Sparkles, UserRound } from "lucide-react";

import NextLink from "@/components/layout/mui-link";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Sheet } from "@/components/ui/sheet";
import { calculateLevel } from "@/lib/gamification";
import type { LessonNavigationItem } from "@/types/lesson-navigation";

const focusRing = {
  "&:focus-visible": {
    outline: "2px solid",
    outlineColor: "primary.main",
    outlineOffset: 2,
  },
} as const;

const menuItemSx = {
  display: "flex",
  alignItems: "center",
  gap: 1,
  borderRadius: "0.5rem",
  px: 1.5,
  py: 1.25,
  fontSize: "0.875rem",
  fontWeight: 500,
  color: "text.primary",
  "&:hover": { bgcolor: "surfaceMuted" },
} as const;

const truncate = {
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
} as const;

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
    <Box
      component="header"
      sx={{
        display: "flex",
        flexShrink: 0,
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 1,
        borderBottom: "1px solid",
        borderColor: "divider",
        bgcolor: "background.paper",
        px: { xs: 1.5, sm: 2 },
        py: 1,
      }}
    >
      <Box
        component={NextLink}
        href="/learn"
        aria-label="KaratRust home"
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          borderRadius: 1.5,
          fontWeight: 900,
          letterSpacing: "-0.025em",
          color: "primary.main",
          ...focusRing,
        }}
      >
        <Box
          component="span"
          sx={{
            display: "flex",
            width: 28,
            height: 28,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "0.5rem",
            bgcolor: "primary.main",
            color: "primary.contrastText",
            fontSize: "0.75rem",
          }}
        >
          KR
        </Box>
      </Box>

      <Box
        component="nav"
        aria-label="Lesson context"
        sx={{
          display: "flex",
          minWidth: 0,
          flex: 1,
          flexWrap: "wrap",
          alignItems: "center",
          gap: 0.75,
          fontSize: "0.75rem",
          color: "text.secondary",
        }}
      >
        {courseHref ? (
          <Box
            component={NextLink}
            href={courseHref}
            aria-label={`Back to ${courseTitle} course`}
            sx={{
              maxWidth: "10rem",
              ...truncate,
              fontWeight: 500,
              transition: "color 150ms",
              "&:hover": { color: "text.primary" },
              ...focusRing,
            }}
          >
            {courseTitle}
          </Box>
        ) : (
          <Box
            component="span"
            sx={{ maxWidth: "10rem", ...truncate, fontWeight: 500 }}
          >
            {courseTitle}
          </Box>
        )}
        {moduleTitle ? (
          <>
            <span aria-hidden="true">/</span>
            <Box
              component="span"
              sx={{
                display: { xs: "none", sm: "inline" },
                maxWidth: "8rem",
                ...truncate,
              }}
            >
              {moduleTitle}
            </Box>
          </>
        ) : null}
        <span aria-hidden="true">/</span>
        {canSelectLesson && onLessonSelect ? (
          <Select
            aria-label="Jump to lesson"
            defaultValue={lessonSlug}
            onChange={(event) => onLessonSelect(event.target.value)}
            sx={{
              height: 28,
              maxWidth: { xs: "11rem", sm: "13rem" },
              borderRadius: 1.5,
              fontSize: "0.75rem",
              "& .MuiSelect-select": { py: 0.5, pl: 1, pr: 3 },
            }}
          >
            {(lessons ?? []).map((lesson) => (
              <option key={lesson.slug} value={lesson.slug}>
                {lesson.title}
              </option>
            ))}
          </Select>
        ) : (
          <Box
            component="span"
            sx={{
              maxWidth: "10rem",
              ...truncate,
              fontWeight: 600,
              color: "text.primary",
            }}
          >
            {lessonTitle}
          </Box>
        )}
      </Box>

      <Box sx={{ display: "flex", alignItems: "center", gap: { xs: 0.75, sm: 1 } }}>
        <Box
          component={NextLink}
          href="/profile"
          aria-label={`Level ${level}, ${stats.totalXp} XP, ${stats.currentStreak} day streak, open profile`}
          sx={{
            display: { xs: "none", sm: "inline-flex" },
            alignItems: "center",
            gap: 1,
            borderRadius: 9999,
            border: "1px solid",
            borderColor: "divider",
            bgcolor: "background.paper",
            px: 1.25,
            py: 0.5,
            fontSize: "0.75rem",
            fontWeight: 600,
            color: "text.primary",
            transition: "background-color 150ms",
            "&:hover": { bgcolor: "surfaceMuted" },
            ...focusRing,
          }}
        >
          <Box
            component="span"
            sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, color: "primary.main" }}
          >
            <Sparkles size={14} aria-hidden="true" />
            Level {level}
          </Box>
          <Box
            component="span"
            sx={{ display: "inline-flex", alignItems: "center", gap: 0.5, color: "warning.main" }}
          >
            <Flame size={14} aria-hidden="true" />
            {stats.currentStreak}
          </Box>
        </Box>

        <Box
          component={NextLink}
          href="/profile"
          sx={{
            display: { xs: "none", md: "flex" },
            alignItems: "center",
            gap: 0.75,
            borderRadius: "0.5rem",
            px: 1,
            py: 0.75,
            fontSize: "0.875rem",
            fontWeight: 500,
            color: "text.primary",
            transition: "background-color 150ms",
            "&:hover": { bgcolor: "surfaceMuted" },
            ...focusRing,
          }}
        >
          <UserRound size={16} aria-hidden="true" />
          <Box component="span" sx={{ maxWidth: "7rem", ...truncate }}>
            {learner.name}
          </Box>
        </Box>

        <Button
          asChild
          variant="outline"
          size="sm"
          sx={{ display: { xs: "none", md: "inline-flex" } }}
        >
          <NextLink href="/learn">Exit</NextLink>
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          sx={{ display: { xs: "inline-flex", md: "none" } }}
          aria-label="Open workspace menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          <Menu size={16} aria-hidden="true" />
        </Button>
      </Box>

      <Sheet
        open={menuOpen}
        onOpenChange={setMenuOpen}
        title="Workspace menu"
        description="Leave this lesson or manage your account"
        side="right"
      >
        <Box
          component="nav"
          aria-label="Workspace menu"
          sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}
        >
          <Box component={NextLink} href="/learn" onClick={closeMenu} sx={menuItemSx}>
            Exit
          </Box>
          <Box component={NextLink} href="/profile" onClick={closeMenu} sx={menuItemSx}>
            <UserRound size={16} aria-hidden="true" />
            {learner.name}
          </Box>
          <Box component={NextLink} href="/settings" onClick={closeMenu} sx={menuItemSx}>
            <Settings size={16} aria-hidden="true" />
            Settings
          </Box>
        </Box>
      </Sheet>
    </Box>
  );
}
