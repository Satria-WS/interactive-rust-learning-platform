import { Suspense } from "react";
import Typography from "@mui/material/Typography";

import { ResetPasswordContent } from "@/features/auth/components/reset-password-content";

export const metadata = {
  title: "Choose a new password",
};

export default function ResetPasswordPage() {
  return (
    <>
      <Typography
        component="h1"
        sx={{
          fontSize: "1.5rem",
          lineHeight: "2rem",
          fontWeight: 900,
          letterSpacing: "-0.025em",
          color: "text.primary",
        }}
      >
        Choose a new password
      </Typography>
      <Suspense fallback={null}>
        <ResetPasswordContent />
      </Suspense>
    </>
  );
}
