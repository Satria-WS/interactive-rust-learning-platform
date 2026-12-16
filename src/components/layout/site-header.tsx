import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";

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
    <AppBar
      position="sticky"
      color="transparent"
      elevation={0}
      sx={{
        zIndex: 40,
        borderBottom: 1,
        borderColor: "divider",
        bgcolor: "rgba(255, 255, 255, 0.95)",
        backdropFilter: "blur(8px)",
        supports: {
          backdropFilter: "blur(8px)",
        },
      }}
    >
      <Toolbar
        disableGutters
        sx={{
          width: "100%",
          maxWidth: 1152, // max-w-6xl
          mx: "auto",
          minHeight: 64,
          px: { xs: 2, sm: 3 },
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1.5,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
          <SiteHeaderBrand />
          <PrimaryDesktopNavigation ariaLabel="Main navigation" />
        </Box>

        <SiteHeaderActions
          user={user}
          stats={stats}
          logoutAction={logoutAction}
        />
      </Toolbar>
    </AppBar>
  );
}