import Link from "next/link";
import { Compass } from "lucide-react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Box
      sx={{
        display: "flex",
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
        component="p"
        sx={{
          fontSize: "0.75rem",
          lineHeight: "1rem",
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.2em",
          color: "primary.main",
        }}
      >
        404
      </Typography>
      <Typography
        component="h1"
        sx={{
          mt: 1,
          fontSize: "1.5rem",
          lineHeight: "2rem",
          fontWeight: 700,
          letterSpacing: "-0.025em",
        }}
      >
        Page not found
      </Typography>
      <Typography
        component="p"
        sx={{ mt: 1, maxWidth: 448, fontSize: "0.875rem", color: "text.secondary" }}
      >
        The page you are looking for does not exist or may have moved.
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
          <Link href="/">Go home</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/learn">Back to Learn</Link>
        </Button>
      </Box>
    </Box>
  );
}
