"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { alpha } from "@mui/material/styles";

import NextLink from "@/components/layout/mui-link";
import MarkdownContent from "@/components/markdown-content";
import HintDrawer from "@/features/workspace/components/hint-drawer";
import LessonGuideSteps from "@/features/workspace/components/lesson-guide-steps";
import { parseLessonGuide } from "@/features/workspace/lib/parse-lesson-guide";

const referenceLinkSx = {
  fontWeight: 500,
  color: "primary.main",
  textUnderlineOffset: 4,
  "&:hover": { textDecoration: "underline" },
  "&:focus-visible": {
    outline: "2px solid",
    outlineColor: "primary.main",
    outlineOffset: 2,
  },
} as const;

export default function InstructionPane({
  contentMarkdown,
  hints,
  lessonSlug,
  hasRunResult,
}: {
  contentMarkdown: string;
  hints: string[];
  lessonSlug: string;
  hasRunResult?: boolean;
}) {
  const guide = parseLessonGuide(contentMarkdown);

  return (
    <Box
      sx={{
        display: "flex",
        height: "100%",
        minHeight: 0,
        flexDirection: "column",
        gap: 1.5,
        p: 1.5,
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1.5,
        }}
      >
        <Typography
          component="h2"
          sx={{ fontSize: "0.875rem", lineHeight: "1.25rem", fontWeight: 700 }}
        >
          Lesson instructions
        </Typography>
        {hints.length > 0 ? (
          <HintDrawer hints={hints} lessonSlug={lessonSlug} />
        ) : null}
      </Box>
      <LessonGuideSteps checkCompleted={hasRunResult === true} />
      <Box
        sx={{
          display: "flex",
          minHeight: 0,
          flex: 1,
          flexDirection: "column",
          overflow: "hidden",
          borderRadius: "0.75rem",
          border: "1px solid",
          borderColor: "divider",
          bgcolor: "background.paper",
        }}
      >
        <Box
          sx={{
            borderBottom: "1px solid",
            borderColor: "divider",
            px: 2,
            py: 1.5,
          }}
        >
          <Typography
            component="h3"
            sx={{
              fontSize: "0.875rem",
              lineHeight: "1.25rem",
              fontWeight: 600,
              color: "text.primary",
            }}
          >
            {guide.recognized ? guide.title : "Read and complete"}
          </Typography>
        </Box>
        <Box
          sx={{
            position: "relative",
            minHeight: 0,
            flex: 1,
            width: "100%",
            overflow: "auto",
          }}
        >
          <Box sx={{ p: 2 }}>
            {guide.recognized ? (
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <Box
                  component="section"
                  aria-label="Your task"
                  sx={(theme) => ({
                    borderRadius: "0.5rem",
                    border: "1px solid",
                    borderColor: alpha(theme.palette.primary.main, 0.3),
                    bgcolor: "brandSoft",
                    px: 1.5,
                    py: 1.5,
                  })}
                >
                  <Typography
                    component="h4"
                    sx={{
                      fontSize: "0.75rem",
                      lineHeight: "1rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.025em",
                      color: "primary.main",
                    }}
                  >
                    Your task
                  </Typography>
                  <Box
                    sx={{
                      mt: 1,
                      "& .markdown-content p": {
                        fontWeight: 500,
                        color: "text.primary",
                      },
                    }}
                  >
                    <MarkdownContent content={guide.task} />
                  </Box>
                </Box>
                <Box
                  component="section"
                  aria-label="Starter code"
                  sx={{
                    borderRadius: "0.5rem",
                    border: "1px solid",
                    borderColor: "divider",
                    bgcolor: "surfaceMuted",
                    px: 1.5,
                    py: 1.5,
                  }}
                >
                  <Typography
                    component="h4"
                    sx={{
                      fontSize: "0.75rem",
                      lineHeight: "1rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.025em",
                      color: "text.secondary",
                    }}
                  >
                    Starter code
                  </Typography>
                  <Box sx={{ mt: 1 }}>
                    <MarkdownContent
                      content={`\`\`\`rust\n${guide.starterCode}\n\`\`\``}
                    />
                  </Box>
                  <Typography
                    component="p"
                    sx={{
                      mt: 1,
                      fontSize: "0.75rem",
                      lineHeight: "1rem",
                      color: "text.secondary",
                    }}
                  >
                    Write or edit your solution in the workspace editor.
                  </Typography>
                </Box>
              </Box>
            ) : (
              <MarkdownContent content={guide.contentMarkdown} />
            )}
          </Box>
        </Box>
      </Box>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          columnGap: 1.5,
          rowGap: 0.5,
          fontSize: "0.75rem",
        }}
      >
        <Box component="span" sx={{ fontWeight: 600, color: "text.secondary" }}>
          Rust reference
        </Box>
        <Box component={NextLink} href="/cheatsheet" sx={referenceLinkSx}>
          Cheatsheet
        </Box>
        <Box component={NextLink} href="/glossary" sx={referenceLinkSx}>
          Glossary
        </Box>
        <Box
          component={NextLink}
          href="/cheatsheet/common-errors"
          sx={referenceLinkSx}
        >
          Common errors
        </Box>
      </Box>
    </Box>
  );
}
