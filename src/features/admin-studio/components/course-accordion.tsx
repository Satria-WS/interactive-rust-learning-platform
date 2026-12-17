"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import { ChevronRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { DifficultyBadge } from "@/components/ui/difficulty-badge";

export function CourseAccordion({
  id,
  title,
  description,
  slug,
  difficulty,
  isPublished,
  moduleCount,
  lessonCount,
  actions,
  children,
}: {
  id: string;
  title: string;
  description: string;
  slug: string;
  difficulty: string;
  isPublished: boolean;
  moduleCount: number;
  lessonCount: number;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  const [hasOpened, setHasOpened] = useState(false);

  return (
    <Box
      component="article"
      id={id}
      sx={{
        position: "relative",
        scrollMarginTop: 96,
        overflow: "hidden",
        borderRadius: "12px",
        border: "1px solid",
        borderColor: "divider",
        backgroundColor: "background.paper",
      }}
    >
      <Box
        component="details"
        onToggle={() => setHasOpened(true)}
        sx={{
          minWidth: 0,
          "&[open] [data-course-chevron]": {
            transform: "rotate(90deg)",
          },
        }}
      >
        <Box
          component="summary"
          sx={{
            display: "flex",
            cursor: "pointer",
            listStyle: "none",
            flexWrap: "wrap",
            alignItems: "center",
            gap: 1.5,
            borderRadius: "8px",
            pt: { xs: "5rem", md: 2 },
            pr: { xs: 2, md: "22rem" },
            pb: 2,
            pl: { xs: 2, md: 2.5 },
            transition: "background-color 150ms",
            "&:hover": {
              backgroundColor:
                "color-mix(in srgb, var(--mui-palette-surfaceMuted) 60%, transparent)",
            },
            "&:focus-visible": {
              outline: "2px solid",
              outlineColor: "primary.main",
              outlineOffset: -2,
            },
            "&::-webkit-details-marker": {
              display: "none",
            },
          }}
        >
          <Box
            component="span"
            data-course-chevron=""
            sx={{
              display: "inline-flex",
              flexShrink: 0,
              color: "text.secondary",
              transition: "transform 150ms",
            }}
          >
            <ChevronRight size={16} aria-hidden="true" />
          </Box>
          <Box sx={{ minWidth: 0, flex: 1 }}>
            <Box
              component="h2"
              sx={{
                m: 0,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
                fontSize: "1rem",
                lineHeight: "1.5rem",
                fontWeight: 700,
                color: "text.primary",
              }}
            >
              {title}
            </Box>
            <Box
              component="p"
              sx={{
                m: 0,
                mt: 0.25,
                display: "-webkit-box",
                overflow: "hidden",
                WebkitBoxOrient: "vertical",
                WebkitLineClamp: 2,
                fontSize: "0.875rem",
                lineHeight: "1.25rem",
                color: "text.secondary",
              }}
            >
              {description}
            </Box>
            <Box
              component="p"
              sx={{
                m: 0,
                mt: 0.75,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
                fontSize: "0.75rem",
                lineHeight: "1rem",
                color: "text.secondary",
              }}
            >
              /{slug} · {moduleCount} module{moduleCount === 1 ? "" : "s"} ·{" "}
              {lessonCount} lesson{lessonCount === 1 ? "" : "s"}
            </Box>
          </Box>
        </Box>
        {hasOpened ? (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
              borderTop: "1px solid",
              borderColor: "divider",
              mt: 1,
              pt: 2,
              px: 2,
              pb: 2,
            }}
          >
            {children}
          </Box>
        ) : null}
      </Box>
      <Box
        sx={{
          position: "absolute",
          top: { xs: "3rem", md: "3.5rem" },
          left: { xs: 1.25, md: "auto" },
          right: { xs: 1.25, md: 2 },
          transform: "translateY(-50%)",
          display: "flex",
          flexWrap: { xs: "nowrap", md: "wrap" },
          alignItems: "center",
          justifyContent: { xs: "center", md: "flex-end" },
          gap: 1,
        }}
      >
        <DifficultyBadge difficulty={difficulty} />
        <Badge variant={isPublished ? "success" : "secondary"}>
          {isPublished ? "Published" : "Draft"}
        </Badge>
        {actions}
      </Box>
    </Box>
  );
}
