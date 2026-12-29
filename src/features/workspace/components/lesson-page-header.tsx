import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { ArrowLeft } from "lucide-react";

import {
  LEARN_DISPLAY_FONT,
  learnMix,
  learnToken,
} from "@/components/learn/learn-styles";
import { ButtonLink } from "@/components/ui/button";
import LessonNavigation from "@/features/workspace/components/lesson-navigation";
import { workspaceClayButton } from "@/features/workspace/components/workspace-styles";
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
        position: "relative",
        zIndex: 5,
        display: "flex",
        flexShrink: 0,
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 1.5,
        borderBottom: `2px solid ${learnMix("outline", 78)}`,
        backgroundColor: learnToken("surface"),
        boxShadow: `0 5px 0 ${learnMix("ink", 6)}`,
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
          <ButtonLink
            href={backHref}
            variant="outline"
            size="sm"
            sx={{ ...workspaceClayButton({ secondary: true }), gap: 0.75 }}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to course
          </ButtonLink>
        ) : null}
        <Box sx={{ minWidth: 0 }}>
          <Box
            component="nav"
            aria-label="Lesson context"
            sx={{
              display: "inline-flex",
              maxWidth: "100%",
              flexWrap: "wrap",
              alignItems: "center",
              gap: 0.75,
              borderRadius: "999px",
              border: `2px solid ${learnMix("outline", 68)}`,
              backgroundColor: learnMix("surface", 82),
              px: 1.25,
              py: 0.5,
              fontSize: "0.72rem",
              fontWeight: 600,
              color: learnToken("ink-soft"),
              boxShadow: [
                `inset 2px 2px 4px ${learnMix("surface", 95)}`,
                `2px 3px 0 ${learnMix("ink", 6)}`,
              ].join(", "),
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
              mt: 1,
              fontFamily: LEARN_DISPLAY_FONT,
              fontSize: { xs: "1.35rem", sm: "1.6rem" },
              lineHeight: 1.15,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: learnToken("ink"),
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
        <ButtonLink
          href="/learn"
          variant="outline"
          size="sm"
          sx={workspaceClayButton({ secondary: true })}
        >
          Exit
        </ButtonLink>
      </Box>
    </Box>
  );
}
