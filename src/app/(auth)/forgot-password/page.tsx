import Typography from "@mui/material/Typography";

import { ForgotPasswordForm } from "@/features/auth/components/forgot-password-form";

export const metadata = {
  title: "Reset password",
};

export default function ForgotPasswordPage() {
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
        Reset your password
      </Typography>
      <Typography
        component="p"
        sx={{
          mb: 3,
          mt: 1,
          fontSize: "0.875rem",
          lineHeight: "1.25rem",
          color: "text.secondary",
        }}
      >
        Enter your email and we will send a reset link.
      </Typography>
      <ForgotPasswordForm devHint={process.env.NODE_ENV !== "production"} />
    </>
  );
}
