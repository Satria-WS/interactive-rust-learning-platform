import { headers } from "next/headers";
import { notFound } from "next/navigation";

import { auth } from "@/lib/auth";
import SettingsForms from "@/features/profile/components/settings-forms";

export const instant = false;

export default async function SettingsPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) notFound();

  return (
    <main className="mx-auto w-full max-w-3xl space-y-6 px-6 py-10">
      <header>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="mt-2 text-sm text-zinc-600">
          Manage your profile, password, sessions, and account.
        </p>
      </header>
      <SettingsForms
        name={session.user.name}
        email={session.user.email}
        emailVerified={session.user.emailVerified}
      />
    </main>
  );
}
