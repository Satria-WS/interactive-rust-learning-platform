import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { AppHeader } from "@/components/layout/app-header";
import { EmailVerificationBanner } from "@/components/layout/email-verification-banner";
import { SkipLink } from "@/components/layout/skip-link";
import { getUserHeaderStats } from "@/features/progress/queries/get-user-header-stats";
import { auth } from "@/lib/auth";

export const instant = false;

export default async function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  const stats = await getUserHeaderStats(session.user.id);

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <SkipLink />
      <AppHeader
        user={{
          name: session.user.name,
          email: session.user.email,
          role: session.user.role ?? "STUDENT",
        }}
        stats={stats}
      />
      {!session.user.emailVerified ? <EmailVerificationBanner /> : null}
      <main id="main-content" className="flex-1">
        {children}
      </main>
    </div>
  );
}
