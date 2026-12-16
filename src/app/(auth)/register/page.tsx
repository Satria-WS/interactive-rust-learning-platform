import { redirect } from "next/navigation";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import { getCurrentSession } from "@/lib/get-current-session";
import { RegisterForm } from "@/features/auth/components/register-form";
import { getEnabledProviders } from "@/features/auth/providers";

export const instant = false;

export const metadata = {
  title: "Create account",
};

export default async function RegisterPage() {
  const session = await getCurrentSession();
  if (session) redirect("/learn");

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
        Create your account
      </Typography>
      <Typography
        component="p"
        sx={{
          mt: 1,
          fontSize: "0.875rem",
          lineHeight: "1.25rem",
          color: "text.secondary",
        }}
      >
        Start with the Rust fundamentals and track your progress.
      </Typography>
      <Box sx={{ mt: 3 }}>
        <RegisterForm providers={getEnabledProviders()} />
      </Box>
    </>
  );
}
