import { PrimaryDesktopNavigation } from "@/components/layout/primary-desktop-navigation";
import { SiteHeaderActions } from "@/components/layout/site-header-actions";
import { SiteHeaderBrand } from "@/components/layout/site-header-brand";
import type { LogoutAction } from "@/types/auth";
import type { UserHeaderStats } from "@/types/user-header-stats";

type SiteHeaderUser = {
  name: string;
  role: string;
};

export function SiteHeader({
  user,
  stats,
  logoutAction,
}: {
  user: SiteHeaderUser | null;
  stats: UserHeaderStats | null;
  logoutAction: LogoutAction;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/80">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex items-center gap-6">
          <SiteHeaderBrand />
          <PrimaryDesktopNavigation ariaLabel="Main navigation" />
        </div>

        <SiteHeaderActions
          user={user}
          stats={stats}
          logoutAction={logoutAction}
        />
      </div>
    </header>
  );
}
