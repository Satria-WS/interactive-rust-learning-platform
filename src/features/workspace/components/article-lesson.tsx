import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import {
  learnClayBadge,
  learnClaySurface,
  learnMix,
  learnToken,
} from "@/components/learn/learn-styles";
import { Badge } from "@/components/ui/badge";
import { Alert } from "@/components/ui/alert";
import { LessonTypeBadge } from "@/components/ui/lesson-type-badge";
import MarkdownContent from "@/components/markdown-content";
import CompleteArticleButton from "@/features/workspace/components/complete-article-button";
import HintDrawer from "@/features/workspace/components/hint-drawer";
import LessonNavigation from "@/features/workspace/components/lesson-navigation";
import LessonPageHeader from "@/features/workspace/components/lesson-page-header";
import type { LessonNavigation as LessonNavigationData } from "@/types/lesson-navigation";

export default function ArticleLesson({
  lesson,
  navigation,
  previewMode = false,
}: {
  lesson: {
    slug: string;
    title: string;
    courseTitle: string;
    moduleTitle: string;
    contentMarkdown: string;
    hints: string[];
    xpReward: number;
    estimatedMinutes: number;
    status: string | null;
  };
  navigation: LessonNavigationData;
  previewMode?: boolean;
}) {
  const completed = lesson.status === "COMPLETED";

  return (
    <Box sx={{ display: "flex", height: "100%", minHeight: 0, flexDirection: "column" }}>
      <LessonPageHeader
        courseTitle={lesson.courseTitle}
        moduleTitle={lesson.moduleTitle}
        title={lesson.title}
        navigation={navigation}
      />
      <Box
        sx={{
          minHeight: 0,
          flex: 1,
          overflowY: "auto",
          backgroundColor: learnToken("canvas"),
          backgroundImage: [
            `radial-gradient(circle at 94% 4%, ${learnMix("mint", 20)} 0, transparent 26%)`,
            `radial-gradient(circle at 4% 42%, ${learnMix("coral", 16)} 0, transparent 22%)`,
            `radial-gradient(circle at 92% 88%, ${learnMix("butter", 22)} 0, transparent 26%)`,
          ].join(", "),
        }}
      >
        <Box sx={{ mx: "auto", width: "100%", maxWidth: "48rem", px: { xs: 2, sm: 3 }, py: 4 }}>
          <Box
            component="article"
            sx={{
              ...learnClaySurface("surface"),
              borderRadius: { xs: "24px", sm: "32px" },
              p: { xs: 3, sm: 4 },
            }}
          >
            <Box
              sx={{
                mb: 3,
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 1.5,
              }}
            >
              <LessonTypeBadge type="ARTICLE" />
              <Typography
                component="span"
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  borderRadius: "999px",
                  border: `2px solid ${learnMix("outline", 78)}`,
                  backgroundColor: learnToken("surface"),
                  px: 1.5,
                  py: 0.6,
                  fontSize: "0.8rem",
                  lineHeight: 1.2,
                  fontWeight: 700,
                  color: learnToken("ink-soft"),
                  boxShadow: [
                    `inset 2px 2px 4px ${learnMix("surface", 95)}`,
                    `inset -2px -2px 4px ${learnMix("tangerine-dark", 8)}`,
                    `2px 3px 0 ${learnMix("ink", 7)}`,
                  ].join(", "),
                }}
              >
                {completed
                  ? "Completed"
                  : `${lesson.estimatedMinutes} min read · ${lesson.xpReward} XP`}
              </Typography>
            </Box>
            <MarkdownContent content={lesson.contentMarkdown} />
            {lesson.hints.length > 0 ? (
              <Box
                sx={{
                  mt: 4,
                  borderTop: `2px solid ${learnMix("outline", 62)}`,
                  pt: 2.5,
                }}
              >
                <HintDrawer hints={lesson.hints} lessonSlug={lesson.slug} />
              </Box>
            ) : null}
            <Box
              sx={{
                mt: 4,
                borderTop: `2px solid ${learnMix("outline", 62)}`,
                pt: 2.5,
              }}
            >
              {previewMode ? (
                <Alert variant="warning" title="Admin preview">
                  This article is read-only until its course is published.
                </Alert>
              ) : (
                <CompleteArticleButton
                  lessonSlug={lesson.slug}
                  completed={completed}
                />
              )}
            </Box>
            <Box
              sx={{
                mt: 4,
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 1.5,
              }}
            >
              <Badge variant="outline" sx={learnClayBadge}>
                {completed ? "Lesson complete" : "Read at your own pace"}
              </Badge>
              <LessonNavigation navigation={navigation} />
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
