"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import NextLink from "@/components/layout/mui-link";
import {
  LEARN_DISPLAY_FONT,
  learnMix,
  learnToken,
} from "@/components/learn/learn-styles";
import MarkdownContent from "@/components/markdown-content";
import HintDrawer from "@/features/workspace/components/hint-drawer";
import LessonGuideSteps from "@/features/workspace/components/lesson-guide-steps";
import { workspaceFocusSx, workspaceClaySurface } from "@/features/workspace/components/workspace-styles";
import { parseLessonGuide } from "@/features/workspace/lib/parse-lesson-guide";

const referenceLinkSx = {
  fontWeight: 600,
  color: learnToken("tangerine-dark"),
  textUnderlineOffset: 3,
  "&:hover": { textDecoration: "underline" },
  ...workspaceFocusSx,
} as const;

const guideSectionShadow = [
  `inset 3px 3px 6px ${learnMix("surface", 72)}`,
  `inset -3px -3px 6px ${learnMix("tangerine-dark", 8)}`,
  `4px 5px 0 ${learnMix("ink", 7)}`,
].join(", ");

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
        gap: 1.25,
        p: { xs: 1.25, md: 1 },
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1.5,
          px: 0.5,
        }}
      >
        <Typography
          component="h2"
          sx={{
            fontFamily: LEARN_DISPLAY_FONT,
            fontSize: "1.05rem",
            lineHeight: 1.2,
            fontWeight: 700,
            letterSpacing: "-0.01em",
            color: learnToken("ink"),
          }}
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
          ...workspaceClaySurface("surface"),
          display: "flex",
          minHeight: 0,
          flex: 1,
          flexDirection: "column",
          overflow: "hidden",
          borderRadius: "24px",
        }}
      >
        <Box
          sx={{
            borderBottom: `2px solid ${learnMix("outline", 62)}`,
            backgroundColor: learnMix("butter", 20),
            px: 2,
            py: 1.25,
          }}
        >
          <Typography
            component="h3"
            sx={{
              fontFamily: LEARN_DISPLAY_FONT,
              fontSize: "0.95rem",
              lineHeight: 1.25,
              fontWeight: 700,
              color: learnToken("ink"),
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
                  sx={{
                    borderRadius: "18px",
                    border: `2px solid ${learnMix("butter", 52)}`,
                    backgroundColor: learnMix("butter", 26),
                    boxShadow: guideSectionShadow,
                    px: 1.75,
                    py: 1.5,
                  }}
                >
                  <Typography
                    component="h4"
                    sx={{
                      fontFamily: LEARN_DISPLAY_FONT,
                      fontSize: "0.75rem",
                      lineHeight: "1rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      color: learnToken("tangerine-dark"),
                    }}
                  >
                    Your task
                  </Typography>
                  <Box
                    sx={{
                      mt: 1,
                      "& .markdown-content p": {
                        fontWeight: 500,
                        color: learnToken("ink"),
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
                    borderRadius: "18px",
                    border: `2px solid ${learnMix("sky", 42)}`,
                    backgroundColor: learnMix("sky", 16),
                    boxShadow: guideSectionShadow,
                    px: 1.75,
                    py: 1.5,
                  }}
                >
                  <Typography
                    component="h4"
                    sx={{
                      fontFamily: LEARN_DISPLAY_FONT,
                      fontSize: "0.75rem",
                      lineHeight: "1rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      color: learnToken("ink-soft"),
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
                      color: learnToken("ink-soft"),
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
          px: 0.5,
          fontSize: "0.75rem",
        }}
      >
        <Box component="span" sx={{ fontWeight: 700, color: learnToken("ink-soft") }}>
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
