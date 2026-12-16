import Link from "next/link";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import LessonNavigation from "@/features/workspace/components/lesson-navigation";
import type { LessonNavigation as LessonNavigationData } from "@/types/lesson-navigation";

const truncate = {
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
} as const;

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
    <Box
      component="header"
      sx={{
        display: "flex",
        flexShrink: 0,
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 1.5,
        borderBottom: "1px solid",
        borderColor: "divider",
        bgcolor: "background.paper",
        px: { xs: 2, sm: 3 },
        py: 1.5,
      }}
    >
      <Box
        sx={{
          display: "flex",
          minWidth: 0,
          flexWrap: "wrap",
          alignItems: "center",
          gap: 1.5,
        }}
      >
        {backHref ? (
          <Button asChild variant="outline" size="sm" sx={{ gap: 0.75 }}>
            <Link href={backHref}>
              <ArrowLeft size={16} aria-hidden="true" />
              Back to course
            </Link>
          </Button>
        ) : null}
        <Box sx={{ minWidth: 0 }}>
          <Box
            component="nav"
            aria-label="Lesson context"
            sx={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: 0.75,
              fontSize: "0.75rem",
              color: "text.secondary",
            }}
          >
            <Box component="span" sx={truncate}>
              {courseTitle}
            </Box>
            {moduleTitle ? (
              <>
                <span aria-hidden="true">/</span>
                <Box component="span" sx={truncate}>
                  {moduleTitle}
                </Box>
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
          </Box>
          <Typography
            component="h1"
            sx={{
              ...truncate,
              fontSize: "1.125rem",
              lineHeight: "1.75rem",
              fontWeight: 700,
              letterSpacing: "-0.025em",
              color: "text.primary",
            }}
          >
            {title}
          </Typography>
        </Box>
      </Box>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 1,
        }}
      >
        <LessonNavigation navigation={navigation} />
        <Button asChild variant="outline" size="sm">
          <Link href="/learn">Exit</Link>
        </Button>
      </Box>
    </Box>
  );
}
