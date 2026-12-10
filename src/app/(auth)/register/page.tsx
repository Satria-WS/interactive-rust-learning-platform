import { RegisterForm } from "@/features/auth/components/register-form";
import { getEnabledProviders } from "@/features/auth/providers";

export default function RegisterPage() {
  return (
    <>
      <h1 className="mb-6 text-3xl font-black">Create your account</h1>
      <RegisterForm providers={getEnabledProviders()} />
    </>
  );
}
