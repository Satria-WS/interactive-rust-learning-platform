import Link from "next/link";
import {
  BookOpen,
  CheckCircle2,
  Code2,
  Flame,
  Play,
  Sparkles,
  Terminal,
} from "lucide-react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import AppLink from "@/components/layout/app-link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const FEATURES = [
  {
    icon: Code2,
    title: "Write real Rust",
    description:
      "A full editor with the official Rust Playground compiler, not a toy sandbox.",
  },
  {
    icon: CheckCircle2,
    title: "Prove it with tests",
    description:
      "Every coding lesson has hidden tests that run on the server when you submit.",
  },
  {
    icon: Flame,
    title: "Keep the streak",
    description:
      "Earn XP, level up, and build a daily habit with streaks and achievements.",
  },
];

const containerSx = {
  mx: "auto",
  width: "100%",
  maxWidth: 1024,
  px: { xs: 2, sm: 3, lg: 4 },
} as const;

export default function Home() {
  return (
    <>
      <Box component="section" sx={{ borderBottom: 1, borderColor: "divider", backgroundColor: "background.paper" }}>
        <Box
          sx={{
            ...containerSx,
            display: "grid",
            minWidth: 0,
            gridTemplateColumns: {
              xs: "minmax(0, 1fr)",
              md: "minmax(0, 1.1fr) minmax(0, 1fr)",
            },
            alignItems: "center",
            gap: 6,
            py: { xs: 8, md: 12 },
          }}
        >
          <Box sx={{ minWidth: 0 }}>
            <Badge variant="default">
              <Box
                component="span"
                sx={{ display: "inline-flex", alignItems: "center", gap: 0.75 }}
              >
                <Sparkles size={12} aria-hidden="true" />
                Interactive Rust learning
              </Box>
            </Badge>
            <Typography
              component="h1"
              sx={{
                mt: 2.5,
                fontSize: { xs: "2.25rem", sm: "3rem" },
                lineHeight: 1.1,
                fontWeight: 900,
                letterSpacing: "-0.025em",
                color: "text.primary",
              }}
            >
              Learn Rust by writing and testing real code.
            </Typography>
            <Typography
              component="p"
              sx={{
                mt: 2.5,
                maxWidth: 576,
                fontSize: { xs: "1rem", sm: "1.125rem" },
                lineHeight: { xs: "1.75rem", sm: "1.75rem" },
                color: "text.secondary",
              }}
            >
              Follow a guided curriculum, practice in a browser editor, and get
              instant compiler feedback. Every lesson ends with tests you can
              actually pass.
            </Typography>
            <Box sx={{ mt: 4, display: "flex", flexWrap: "wrap", gap: 1.5 }}>
              <Button asChild size="lg">
                <Link href="/register">Start learning</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/syllabus">View syllabus</Link>
              </Button>
            </Box>
            <Typography component="p" sx={{ mt: 2, fontSize: "0.875rem", color: "text.secondary" }}>
              Already learning?{" "}
              <AppLink
                href="/login"
                underline="hover"
                sx={{ fontWeight: 600, color: "primary.main", textUnderlineOffset: 4 }}
              >
                Sign in
              </AppLink>
              .
            </Typography>
          </Box>

          <Box sx={{ position: "relative", minWidth: 0 }}>
            <Box
              aria-hidden="true"
              sx={{
                position: "absolute",
                inset: -16,
                borderRadius: "1.5rem",
                backgroundColor: "brandSoft",
                opacity: 0.6,
                filter: "blur(40px)",
              }}
            />
            <Box
              sx={{
                position: "relative",
                overflow: "hidden",
                borderRadius: "1rem",
                border: 1,
                borderColor: "var(--mui-palette-terminal-border)",
                backgroundColor: "var(--mui-palette-terminal-background)",
                boxShadow: 8,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  borderBottom: 1,
                  borderColor: "var(--mui-palette-terminal-border)",
                  px: 2,
                  py: 1.5,
                }}
              >
                <Box
                  component="span"
                  aria-hidden="true"
                  sx={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    backgroundColor: "var(--mui-palette-terminal-red)",
                  }}
                />
                <Box
                  component="span"
                  aria-hidden="true"
                  sx={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    backgroundColor: "warning.main",
                  }}
                />
                <Box
                  component="span"
                  aria-hidden="true"
                  sx={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    backgroundColor: "var(--mui-palette-terminal-green)",
                  }}
                />
                <Typography
                  component="span"
                  sx={{
                    ml: 1,
                    fontFamily: "var(--font-geist-mono)",
                    fontSize: "0.75rem",
                    color: "grey.400",
                  }}
                >
                  hello.rs
                </Typography>
              </Box>
              <Box
                component="pre"
                sx={{
                  maxWidth: "100%",
                  overflowX: "auto",
                  p: 2.5,
                  m: 0,
                  fontSize: "0.875rem",
                  lineHeight: "1.5rem",
                  color: "grey.100",
                }}
              >
                <code>{`fn main() {
    let language = "Rust";
    let lesson = Lesson::new("Hello, Rust!");
    lesson.print(&language);
}`}</code>
              </Box>
              <Box
                sx={{
                  borderTop: 1,
                  borderColor: "var(--mui-palette-terminal-border)",
                  backgroundColor: "var(--mui-palette-auth-surface)",
                  px: 2,
                  py: 1.5,
                  fontFamily: "var(--font-geist-mono)",
                  fontSize: "0.75rem",
                  color: "var(--mui-palette-terminal-green)",
                }}
              >
                <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 1 }}>
                  <Play size={12} aria-hidden="true" />
                  running tests… 2 passed
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>

      <Box component="section" aria-labelledby="how-it-works">
        <Box sx={{ ...containerSx, py: 4 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              fontSize: "0.75rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.2em",
              color: "primary.main",
            }}
          >
            <Terminal size={16} aria-hidden="true" />
            How it works
          </Box>
          <Typography
            component="h2"
            id="how-it-works"
            sx={{
              mt: 1.5,
              fontSize: { xs: "1.5rem", sm: "1.875rem" },
              lineHeight: { xs: "2rem", sm: "2.25rem" },
              fontWeight: 700,
              letterSpacing: "-0.025em",
              color: "text.primary",
            }}
          >
            Read, run, submit, repeat.
          </Typography>
          <Box
            sx={{
              mt: 4,
              display: "grid",
              gap: 2,
              gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" },
            }}
          >
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title}>
                  <CardContent sx={{ pt: 3 }}>
                    <Box sx={{ display: "inline-flex", color: "primary.main" }}>
                      <Icon size={24} aria-hidden="true" />
                    </Box>
                    <Typography
                      component="h3"
                      sx={{ mt: 2, fontWeight: 700, color: "text.primary" }}
                    >
                      {feature.title}
                    </Typography>
                    <Typography
                      component="p"
                      sx={{
                        mt: 1,
                        fontSize: "0.875rem",
                        lineHeight: "1.5rem",
                        color: "text.secondary",
                      }}
                    >
                      {feature.description}
                    </Typography>
                  </CardContent>
                </Card>
              );
            })}
          </Box>
        </Box>
      </Box>

      <Box component="section" sx={{ borderTop: 1, borderColor: "divider", backgroundColor: "background.paper" }}>
        <Box
          sx={{
            ...containerSx,
            py: 4,
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { sm: "center" },
            justifyContent: "space-between",
            gap: 3,
          }}
        >
          <Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, color: "primary.main" }}>
              <BookOpen size={20} aria-hidden="true" />
              <Box component="span" sx={{ fontSize: "0.875rem", fontWeight: 600 }}>
                Structured curriculum
              </Box>
            </Box>
            <Typography
              component="h2"
              sx={{
                mt: 1,
                fontSize: "1.5rem",
                lineHeight: "2rem",
                fontWeight: 700,
                letterSpacing: "-0.025em",
                color: "text.primary",
              }}
            >
              Start with Rust fundamentals.
            </Typography>
            <Typography
              component="p"
              sx={{ mt: 1, maxWidth: 576, fontSize: "0.875rem", color: "text.secondary" }}
            >
              Preview the published courses and the lessons inside them before
              you create an account.
            </Typography>
          </Box>
          <Button asChild variant="outline" size="lg">
            <Link href="/syllabus">Browse the syllabus</Link>
          </Button>
        </Box>
      </Box>
    </>
  );
}
