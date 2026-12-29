import Box from "@mui/material/Box";

import { fredoka } from "@/components/landing/landing-font";
import { learnToken } from "@/components/learn/learn-styles";
import { SkipLink } from "@/components/layout/skip-link";
import { requireCurrentSession } from "@/lib/get-current-session";

export const instant = false;

export default async function WorkspaceLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  await requireCurrentSession();

  return (
    <Box
      className={fredoka.variable}
      sx={{
        display: "flex",
        height: "100dvh",
        flexDirection: "column",
        overflow: "hidden",
        backgroundColor: learnToken("canvas"),
        color: learnToken("ink"),
      }}
    >
      <SkipLink />
      <Box
        component="main"
        id="main-content"
        sx={{ display: "flex", minHeight: 0, flex: 1, flexDirection: "column" }}
      >
        {children}
      </Box>
    </Box>
  );
}