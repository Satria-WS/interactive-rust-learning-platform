import { redirect } from "next/navigation";

import { EmailVerificationBanner } from "@/components/layout/email-verification-banner";
import { getCurrentSession } from "@/lib/get-current-session";

export const instant = false;

export default async function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const session = await getCurrentSession();
  if (!session) redirect("/login");

  return (
    <>
      {!session.user.emailVerified ? <EmailVerificationBanner /> : null}
      <main id="main-content" className="flex-1">
        {children}
      </main>
    </>
  );
}
