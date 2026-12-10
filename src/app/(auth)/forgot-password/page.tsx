import { ForgotPasswordForm } from "@/features/auth/components/forgot-password-form";

export default function ForgotPasswordPage() {
  return (
    <>
      <h1 className="mb-2 text-3xl font-black">Reset your password</h1>
      <p className="mb-6 text-sm text-zinc-600">
        Enter your email and we will send a reset link.
      </p>
      <ForgotPasswordForm />
    </>
  );
}
