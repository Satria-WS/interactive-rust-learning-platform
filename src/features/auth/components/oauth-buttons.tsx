import Box from "@mui/material/Box";

import { Button } from "@/components/ui/button";
import { signInWithProvider } from "@/features/auth/actions/sign-in-social";
import type { OAuthProvider } from "@/features/auth/providers";

const labels: Record<OAuthProvider, string> = {
  github: "GitHub",
  google: "Google",
};

export default function OAuthButtons({
  providers,
  next,
}: {
  providers: OAuthProvider[];
  next?: string;
}) {
  if (providers.length === 0) return null;

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          fontSize: "0.75rem",
          lineHeight: "1rem",
          textTransform: "uppercase",
          letterSpacing: "0.025em",
          color: "text.secondary",
        }}
      >
        <Box
          component="span"
          sx={{ height: "1px", flex: 1, backgroundColor: "divider" }}
        />
        or continue with
        <Box
          component="span"
          sx={{ height: "1px", flex: 1, backgroundColor: "divider" }}
        />
      </Box>
      <Box
        sx={{
          display: "grid",
          gap: 1,
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            sm: "repeat(2, minmax(0, 1fr))",
          },
        }}
      >
        {providers.map((provider) => (
          <form key={provider} action={signInWithProvider}>
            <input type="hidden" name="provider" value={provider} />
            {next ? <input type="hidden" name="next" value={next} /> : null}
            <Button type="submit" variant="outline" sx={{ width: "100%" }}>
              Continue with {labels[provider]}
            </Button>
          </form>
        ))}
      </Box>
    </Box>
  );
}
