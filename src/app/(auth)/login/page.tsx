import { LoginForm } from "@/features/auth/components/login-form";
import { getEnabledProviders } from "@/features/auth/providers";

export const instant = false;

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{
    next?: string | string[];
    reset?: string | string[];
  }>;
}) {
  const { next, reset } = await searchParams;

  return (
    <>
      <h1 className="mb-6 text-3xl font-black">Welcome back</h1>
      {reset === "1" && (
        <p className="mb-5 rounded-lg bg-green-50 p-3 text-sm text-green-800">
          Password reset. Sign in with your new password.
        </p>
      )}
      <LoginForm
        next={typeof next === "string" ? next : undefined}
        providers={getEnabledProviders()}
      />
    </>
  );
}
