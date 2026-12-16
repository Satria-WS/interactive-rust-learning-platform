import Box from "@mui/material/Box";

import { Alert } from "@/components/ui/alert";
import AppLink from "@/components/layout/app-link";

export function EmailVerificationBanner() {
  return (
    <Box sx={{ mx: "auto", width: "100%", maxWidth: 1152, px: { xs: 2, sm: 3 }, pt: 2 }}>
      <Alert variant="warning" title="Verify your email">
        We sent a verification link to your inbox. Verify it to keep your account
        recoverable.{" "}
        <AppLink
          href="/settings"
          underline="always"
          sx={{ fontWeight: 600, color: "inherit" }}
        >
          Open settings
        </AppLink>
        .
      </Alert>
    </Box>
  );
}
