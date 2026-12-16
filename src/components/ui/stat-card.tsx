"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import { Card, CardContent } from "@/components/ui/card";

export function StatCard({
  label,
  value,
  hint,
  icon,
  className,
}: {
  label: string;
  value: React.ReactNode;
  hint?: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}) {
  return (
    <Card className={className}>
      <CardContent
        sx={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: 3,
          pt: 3,
        }}
      >
        <Box sx={{ minWidth: 0 }}>
          <Typography
            sx={{
              fontSize: "0.75rem",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.025em",
              color: "text.secondary",
            }}
          >
            {label}
          </Typography>
          <Typography
            sx={{
              mt: 1,
              fontSize: "1.5rem",
              lineHeight: "2rem",
              fontWeight: 700,
              color: "text.primary",
            }}
          >
            {value}
          </Typography>
          {hint ? (
            <Typography
              sx={{
                mt: 1,
                fontSize: "0.75rem",
                lineHeight: "1rem",
                color: "text.secondary",
              }}
            >
              {hint}
            </Typography>
          ) : null}
        </Box>
        {icon ? (
          <Box
            aria-hidden="true"
            sx={{
              color: "text.secondary",
              "& svg": { width: 20, height: 20 },
            }}
          >
            {icon}
          </Box>
        ) : null}
      </CardContent>
    </Card>
  );
}

export function formatCount(count: number, singular: string, plural?: string) {
  return `${count} ${count === 1 ? singular : (plural ?? `${singular}s`)}`;
}