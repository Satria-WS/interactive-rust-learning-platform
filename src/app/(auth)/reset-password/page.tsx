import { ResetPasswordForm } from "@/features/auth/components/reset-password-form";

export const instant = false;

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string | string[] }>;
}) {
  const { token } = await searchParams;
  const value = typeof token === "string" ? token : "";

  return (
    <>
      <h1 className="mb-2 text-3xl font-black">Choose a new password</h1>
      <p className="mb-6 text-sm text-zinc-600">
        {value
          ? "Enter and confirm your new password."
          : "This reset link is missing a token. Request a new link."}
      </p>
      <ResetPasswordForm token={value} />
    </>
  );
}
