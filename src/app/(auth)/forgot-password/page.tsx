import { ForgotPasswordForm } from "@/features/auth/components/forgot-password-form";

export const metadata = {
  title: "Reset password",
};

export default function ForgotPasswordPage() {
  return (
    <>
      <h1 className="text-2xl font-black tracking-tight text-foreground">Reset your password</h1>
      <p className="mb-6 mt-2 text-sm text-muted-foreground">
        Enter your email and we will send a reset link.
      </p>
      <ForgotPasswordForm devHint={process.env.NODE_ENV !== "production"} />
    </>
  );
}
