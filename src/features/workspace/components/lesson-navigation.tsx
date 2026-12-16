"use client";

import Link from "next/link";
import Box from "@mui/material/Box";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { LessonNavigation as LessonNavigationData } from "@/types/lesson-navigation";

const hiddenOnMobile = { display: { xs: "none", sm: "inline" } } as const;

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
        <Button asChild variant="outline" size="sm" sx={{ gap: 0.75 }}>
          <Link
            href={`/workspace/${previous.slug}`}
            title={previous.title}
            aria-label={`Previous lesson: ${previous.title}`}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <Box component="span" sx={hiddenOnMobile}>
              Previous
            </Box>
          </Link>
        </Button>
      ) : (
        <Button variant="outline" size="sm" disabled aria-label="No previous lesson">
          <ArrowLeft size={16} aria-hidden="true" />
          <Box component="span" sx={hiddenOnMobile}>
            Previous
          </Box>
        </Button>
      )}
      {next ? (
        <Button asChild variant="outline" size="sm" sx={{ gap: 0.75 }}>
          <Link
            href={`/workspace/${next.slug}`}
            title={next.title}
            aria-label={`Next lesson: ${next.title}`}
          >
            <Box component="span" sx={hiddenOnMobile}>
              Next
            </Box>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </Button>
      ) : (
        <Button variant="outline" size="sm" disabled aria-label="No next lesson">
          <Box component="span" sx={hiddenOnMobile}>
            Next
          </Box>
          <ArrowRight size={16} aria-hidden="true" />
        </Button>
      )}
    </Box>
  );
}
