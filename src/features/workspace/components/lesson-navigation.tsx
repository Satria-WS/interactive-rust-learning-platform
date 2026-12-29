"use client";

import Box from "@mui/material/Box";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Button, ButtonLink } from "@/components/ui/button";
import type { LessonNavigation as LessonNavigationData } from "@/types/lesson-navigation";
import { workspaceClayButton } from "@/features/workspace/components/workspace-styles";

const hiddenOnMobile = { display: { xs: "none", sm: "inline" } } as const;

const navButtonSx = {
  ...workspaceClayButton({ secondary: true }),
  gap: 0.75,
};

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
    <Box
      component="nav"
      aria-label="Lesson navigation"
      className={className}
      sx={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 1,
      }}
    >
      {previous ? (
        <ButtonLink
          href={`/workspace/${previous.slug}`}
          title={previous.title}
          aria-label={`Previous lesson: ${previous.title}`}
          variant="outline"
          size="sm"
          sx={navButtonSx}
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <Box component="span" sx={hiddenOnMobile}>
            Previous
          </Box>
        </ButtonLink>
      ) : (
        <Button
          variant="outline"
          size="sm"
          disabled
          aria-label="No previous lesson"
          sx={navButtonSx}
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <Box component="span" sx={hiddenOnMobile}>
            Previous
          </Box>
        </Button>
      )}
      {next ? (
        <ButtonLink
          href={`/workspace/${next.slug}`}
          title={next.title}
          aria-label={`Next lesson: ${next.title}`}
          variant="outline"
          size="sm"
          sx={navButtonSx}
        >
          <Box component="span" sx={hiddenOnMobile}>
            Next
          </Box>
          <ArrowRight size={16} aria-hidden="true" />
        </ButtonLink>
      ) : (
        <Button
          variant="outline"
          size="sm"
          disabled
          aria-label="No next lesson"
          sx={navButtonSx}
        >
          <Box component="span" sx={hiddenOnMobile}>
            Next
          </Box>
          <ArrowRight size={16} aria-hidden="true" />
        </Button>
      )}
    </Box>
  );
}
