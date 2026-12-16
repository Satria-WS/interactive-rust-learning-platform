import Link from "next/link";
import { Compass } from "lucide-react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import { Button } from "@/components/ui/button";

export default function WorkspaceNotFound() {
  return (
    <Box
      sx={{
        display: "flex",
        height: "100%",
        minHeight: "100dvh",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "background.default",
        px: 3,
        py: 6,
        textAlign: "center",
      }}
    >
      <Box
        sx={{
          mb: 2,
          display: "flex",
          width: 48,
          height: 48,
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "50%",
          backgroundColor: "brandSoft",
          color: "primary.main",
        }}
      >
        <Compass size={24} aria-hidden="true" />
      </Box>
      <Typography
        component="h1"
        sx={{
          fontSize: "1.25rem",
          lineHeight: "1.75rem",
          fontWeight: 700,
          color: "text.primary",
        }}
      >
        Lesson not found
      </Typography>
      <Typography
        component="p"
        sx={{ mt: 1, maxWidth: 448, fontSize: "0.875rem", color: "text.secondary" }}
      >
        This lesson does not exist or is no longer published. Your other drafts
        are safe.
      </Typography>
      <Box
        sx={{
          mt: 3,
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "center",
          gap: 1.5,
        }}
      >
        <Button asChild>
          <Link href="/learn">Back to Learn</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/courses">Browse courses</Link>
        </Button>
      </Box>
    </Box>
  );
}