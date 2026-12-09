import { LoginForm } from "@/features/auth/components/login-form";

export const instant = false;

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  const { next } = await searchParams;

  return (
    <>
      <h1 className="mb-6 text-3xl font-black">Welcome back</h1>
      <LoginForm next={typeof next === "string" ? next : undefined} />
    </>
  );
}
