import Typography from "@mui/material/Typography";

import { ResetPasswordForm } from "@/features/auth/components/reset-password-form";

export const instant = false;

export const metadata = {
  title: "Choose a new password",
};

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string | string[] }>;
}) {
  const { token } = await searchParams;
  const value = typeof token === "string" ? token : "";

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
        {value
          ? "Enter and confirm your new password."
          : "This reset link is missing a token. Request a new link."}
      </Typography>
      <ResetPasswordForm token={value} />
    </>
  );
}
