"use client";

import Box from "@mui/material/Box";
import { alpha } from "@mui/material/styles";
import { CheckCircle2 } from "lucide-react";

const chipSx = {
  borderRadius: "0.25rem",
  border: "1px solid",
  borderColor: "divider",
  bgcolor: "surfaceMuted",
  px: 0.75,
  py: 0.25,
  fontSize: "0.75rem",
  lineHeight: "1rem",
  color: "text.secondary",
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
      }}
      aria-label="Lesson guide sequence: understand, code, check"
    >
      <Box component="span" sx={chipSx}>
        Understand
      </Box>
      <Box
        component="span"
        aria-hidden="true"
        sx={{ fontSize: "0.75rem", color: "text.disabled" }}
      >
        →
      </Box>
      <Box component="span" sx={chipSx}>
        Code
      </Box>
      <Box
        component="span"
        aria-hidden="true"
        sx={{ fontSize: "0.75rem", color: "text.disabled" }}
      >
        →
      </Box>
      {checkCompleted ? (
        <Box
          component="span"
          sx={(theme) => ({
            display: "inline-flex",
            alignItems: "center",
            gap: 0.5,
            borderRadius: "0.25rem",
            border: "1px solid",
            borderColor: alpha(theme.palette.success.main, 0.3),
            bgcolor: "successSoft",
            px: 0.75,
            py: 0.25,
            fontSize: "0.75rem",
            lineHeight: "1rem",
            fontWeight: 600,
            color: "success.main",
          })}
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
