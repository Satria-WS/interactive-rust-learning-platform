"use client";

import Box from "@mui/material/Box";
import { CheckCircle2 } from "lucide-react";

import { learnMix, learnToken } from "@/components/learn/learn-styles";

const chipSx = {
  borderRadius: "999px",
  border: `2px solid ${learnMix("outline", 68)}`,
  backgroundColor: learnMix("surface", 86),
  px: 1.1,
  py: 0.4,
  fontSize: "0.72rem",
  lineHeight: "1rem",
  fontWeight: 700,
  color: learnToken("ink-soft"),
  boxShadow: [
    `inset 2px 2px 4px ${learnMix("surface", 95)}`,
    `inset -2px -2px 4px ${learnMix("tangerine-dark", 7)}`,
    `2px 3px 0 ${learnMix("ink", 7)}`,
  ].join(", "),
} as const;

const visuallyHidden = {
  border: 0,
  clip: "rect(0 0 0 0)",
  height: "1px",
  margin: "-1px",
  overflow: "hidden",
  padding: 0,
  position: "absolute",
  whiteSpace: "nowrap",
  width: "1px",
} as const;

/**
 * Compact Understand → Code → Check sequence for the lesson guide.
 *
 * Only `checkCompleted` can indicate progress, and it is wired to real
 * workspace state (a run/submit result exists). Opening or switching a
 * mobile tab never marks a step: there is no reliable authored state for
 * "read the instructions" or "wrote code", so those steps stay neutral.
 */
export default function LessonGuideSteps({
  checkCompleted,
}: {
  checkCompleted: boolean;
}) {
  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: 0.75,
        px: 0.5,
      }}
      aria-label="Lesson guide sequence: understand, code, check"
    >
      <Box component="span" sx={chipSx}>
        Understand
      </Box>
      <Box
        component="span"
        aria-hidden="true"
        sx={{ fontSize: "0.75rem", color: learnToken("ink-soft"), opacity: 0.6 }}
      >
        →
      </Box>
      <Box component="span" sx={chipSx}>
        Code
      </Box>
      <Box
        component="span"
        aria-hidden="true"
        sx={{ fontSize: "0.75rem", color: learnToken("ink-soft"), opacity: 0.6 }}
      >
        →
      </Box>
      {checkCompleted ? (
        <Box
          component="span"
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 0.5,
            borderRadius: "999px",
            border: `2px solid ${learnMix("mint", 50)}`,
            backgroundColor: learnMix("mint", 26),
            px: 1.1,
            py: 0.4,
            fontSize: "0.72rem",
            lineHeight: "1rem",
            fontWeight: 700,
            color: "success.main",
            boxShadow: [
              `inset 2px 2px 4px ${learnMix("surface", 75)}`,
              `2px 3px 0 ${learnMix("ink", 7)}`,
            ].join(", "),
          }}
        >
          <CheckCircle2 size={14} aria-hidden="true" />
          Check
          <Box component="span" sx={visuallyHidden}>
            completed
          </Box>
        </Box>
      ) : (
        <Box component="span" sx={chipSx}>
          Check
        </Box>
      )}
    </Box>
  );
}
