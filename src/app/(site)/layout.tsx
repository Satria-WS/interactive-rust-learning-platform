import { SiteHeader } from "@/components/layout/site-header";
import { SkipLink } from "@/components/layout/skip-link";
import { logout } from "@/features/auth/actions/logout";
import { getUserHeaderStats } from "@/features/progress/queries/get-user-header-stats";
import { getCurrentSession } from "@/lib/get-current-session";

export const instant = false;

export default async function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const session = await getCurrentSession();
  const user = session
    ? {
        name: session.user.name,
        role: session.user.role ?? "STUDENT",
      }
    : null;
  const stats = session ? await getUserHeaderStats(session.user.id) : null;

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <SkipLink />
      <SiteHeader user={user} stats={stats} logoutAction={logout} />
      {children}
    </div>
  );
}
