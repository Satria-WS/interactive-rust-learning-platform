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
      <h1 className="text-2xl font-black tracking-tight text-foreground">Choose a new password</h1>
      <p className="mb-6 mt-2 text-sm text-muted-foreground">
        {value
          ? "Enter and confirm your new password."
          : "This reset link is missing a token. Request a new link."}
      </p>
      <ResetPasswordForm token={value} />
    </>
  );
}
