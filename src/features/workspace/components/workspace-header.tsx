"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import { Flame, Menu, Settings, Sparkles, UserRound } from "lucide-react";

import NextLink from "@/components/layout/mui-link";
import {
  LEARN_DISPLAY_FONT,
  learnMix,
  learnSelectFieldSx,
  learnToken,
} from "@/components/learn/learn-styles";
import { Button, ButtonLink } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Sheet } from "@/components/ui/sheet";
import { calculateLevel } from "@/lib/gamification";
import type { LessonNavigationItem } from "@/types/lesson-navigation";
import {
  workspaceClayButton,
  workspaceFocusSx,
} from "@/features/workspace/components/workspace-styles";

const focusRing = workspaceFocusSx;

const menuItemSx = {
  display: "flex",
  alignItems: "center",
  gap: 1,
  borderRadius: "14px",
  border: `2px solid ${learnMix("outline", 72)}`,
  backgroundColor: learnToken("surface"),
  px: 1.5,
  py: 1.25,
  fontSize: "0.875rem",
  fontWeight: 600,
  color: learnToken("ink"),
  boxShadow: `inset 2px 2px 4px ${learnMix("surface", 95)}, 3px 4px 0 ${learnMix("ink", 6)}`,
  transition: "background-color 150ms, transform 150ms",
  "&:hover": {
    backgroundColor: learnMix("butter", 24),
    transform: "translateY(-1px)",
  },
  ...workspaceFocusSx,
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
        position: "relative",
        zIndex: 5,
        display: "flex",
        flexShrink: 0,
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 1,
        borderBottom: `2px solid ${learnMix("outline", 78)}`,
        backgroundColor: learnToken("surface"),
        boxShadow: `0 5px 0 ${learnMix("ink", 6)}`,
        px: { xs: 1.5, sm: 2 },
        py: 1.25,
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
          borderRadius: "14px",
          fontWeight: 700,
          letterSpacing: "-0.02em",
          color: learnToken("tangerine-dark"),
          ...focusRing,
        }}
      >
        <Box
          component="span"
          sx={{
            display: "flex",
            width: 32,
            height: 32,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "12px",
            backgroundColor: learnToken("tangerine"),
            color: learnToken("surface"),
            fontFamily: LEARN_DISPLAY_FONT,
            fontWeight: 700,
            fontSize: "0.8rem",
            letterSpacing: "0.02em",
            boxShadow: [
              `inset 0 2px 0 ${learnMix("surface", 35)}`,
              `inset 0 -3px 0 ${learnMix("ink", 20)}`,
              `0 4px 0 ${learnMix("tangerine-dark", 72)}`,
              `0 8px 12px -8px ${learnMix("ink", 45)}`,
            ].join(", "),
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
          borderRadius: "18px",
          border: `2px solid ${learnMix("outline", 68)}`,
          backgroundColor: learnMix("surface", 82),
          px: 1.25,
          py: 0.75,
          fontSize: "0.75rem",
          color: learnToken("ink-soft"),
          boxShadow: [
            `inset 2px 2px 4px ${learnMix("surface", 95)}`,
            `3px 4px 0 ${learnMix("ink", 6)}`,
          ].join(", "),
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
              fontWeight: 600,
              color: learnToken("ink-soft"),
              transition: "color 150ms",
              "&:hover": { color: learnToken("tangerine-dark") },
              ...focusRing,
            }}
          >
            {courseTitle}
          </Box>
        ) : (
          <Box
            component="span"
            sx={{
              maxWidth: "10rem",
              ...truncate,
              fontWeight: 600,
              color: learnToken("ink-soft"),
            }}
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
              ...learnSelectFieldSx,
              height: 30,
              maxWidth: { xs: "11rem", sm: "13rem" },
              fontSize: "0.75rem",
              "& .MuiNativeSelect-select": {
                py: 0.5,
                pl: 1.25,
                pr: 3.25,
                fontSize: "0.75rem",
                fontWeight: 600,
                color: learnToken("ink"),
              },
              "& .MuiNativeSelect-icon": {
                right: 8,
                color: learnToken("ink-soft"),
              },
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
              fontWeight: 700,
              color: learnToken("ink"),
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
            borderRadius: "999px",
            border: `2px solid ${learnMix("outline", 78)}`,
            backgroundColor: learnToken("surface"),
            px: 1.25,
            py: 0.75,
            fontSize: "0.75rem",
            fontWeight: 700,
            color: learnToken("ink"),
            boxShadow: [
              `inset 2px 2px 4px ${learnMix("surface", 95)}`,
              `inset -2px -2px 4px ${learnMix("tangerine-dark", 8)}`,
              `3px 4px 0 ${learnMix("ink", 7)}`,
            ].join(", "),
            transition: "background-color 150ms, transform 150ms",
            "&:hover": {
              backgroundColor: learnMix("butter", 24),
              transform: "translateY(-1px)",
            },
            ...focusRing,
          }}
        >
          <Box
            component="span"
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 0.5,
              color: learnToken("tangerine-dark"),
            }}
          >
            <Sparkles size={14} aria-hidden="true" />
            Level {level}
          </Box>
          <Box
            component="span"
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 0.5,
              color: learnToken("tangerine"),
            }}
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
            borderRadius: "999px",
            px: 1.25,
            py: 0.75,
            fontSize: "0.85rem",
            fontWeight: 600,
            color: learnToken("ink"),
            transition: "background-color 150ms",
            "&:hover": { backgroundColor: learnMix("butter", 24) },
            ...focusRing,
          }}
        >
          <UserRound size={16} aria-hidden="true" />
          <Box component="span" sx={{ maxWidth: "7rem", ...truncate }}>
            {learner.name}
          </Box>
        </Box>

        <ButtonLink
          href="/learn"
          variant="outline"
          size="sm"
          sx={{
            ...workspaceClayButton({ secondary: true }),
            display: { xs: "none", md: "inline-flex" },
          }}
        >
          Exit
        </ButtonLink>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          sx={{
            ...workspaceClayButton({ secondary: true, icon: true }),
            display: { xs: "inline-flex", md: "none" },
          }}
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
          sx={{ display: "flex", flexDirection: "column", gap: 1.25 }}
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
