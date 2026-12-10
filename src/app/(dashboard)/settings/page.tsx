import { headers } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Alert } from "@/components/ui/alert";
import { PageHeader } from "@/components/ui/page-header";
import { auth } from "@/lib/auth";
import SettingsForms from "@/features/profile/components/settings-forms";

export const instant = false;

export const metadata = {
  title: "Settings",
};

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ verified?: string | string[] }>;
}) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) notFound();
  const params = await searchParams;
  const verified = params.verified === "1";

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 px-4 py-8 sm:px-6">
      <PageHeader
        title="Settings"
        description="Manage your profile, password, sessions, and account."
      />
      {verified ? (
        <Alert variant="success" title="Email verified">
          Your email address is verified. You can now recover your account with a
          password reset if you ever need it.
        </Alert>
      ) : null}
      <nav
        aria-label="Settings sections"
        className="flex flex-wrap gap-2 text-sm"
      >
        {[
          { href: "#profile", label: "Profile" },
          { href: "#security", label: "Security" },
          { href: "#sessions", label: "Sessions" },
          { href: "#danger", label: "Account" },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-lg border border-border bg-surface px-3 py-1.5 font-medium text-foreground hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <SettingsForms
        name={session.user.name}
        email={session.user.email}
        emailVerified={session.user.emailVerified}
      />
    </div>
  );
}
