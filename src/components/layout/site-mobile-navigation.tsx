"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { BookOpen, LogOut, Menu, Settings, Shield, UserRound } from "lucide-react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";

import MuiLink from "@/components/layout/mui-link";
import { Sheet } from "@/components/ui/sheet";
import {
  isActiveRoute,
  isPublicSiteRoute,
  PRIMARY_NAV_ITEMS,
} from "@/components/layout/primary-nav-items";
import type { LogoutAction } from "@/types/auth";

type SiteHeaderUser = {
  name: string;
  role: string;
};

const menuItemSx = {
  display: "flex",
  alignItems: "center",
  gap: 1,
  borderRadius: 2,
  px: 1.5,
  py: 1.25,
  fontSize: "0.875rem",
  fontWeight: 500,
  textDecoration: "none",
  color: "text.primary",
  "&:hover": { backgroundColor: "var(--surface-muted)" },
} as const;

export function SiteMobileNavigation({
  user,
  logoutAction,
}: {
  user: SiteHeaderUser | null;
  logoutAction: LogoutAction;
}) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const isAdmin = user?.role === "ADMIN";
  const isPublicRoute = isPublicSiteRoute(pathname);
  const isLandingRoute = pathname === "/";

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <IconButton
        type="button"
        aria-label={isPublicRoute && !user ? "Open menu" : "Open main menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(true)}
        sx={{ display: { xs: "inline-flex", lg: "none" } }}
      >
        <Menu size={20} aria-hidden="true" />
      </IconButton>

      <Sheet
        open={menuOpen}
        onOpenChange={setMenuOpen}
        title="Menu"
        side="right"
        description="Navigate KaratRust"
      >
        <Box
          component="nav"
          aria-label="Mobile navigation"
          sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const active = isActiveRoute(pathname, item.href);
            return (
              <Box
                key={item.href}
                component={MuiLink}
                href={item.href}
                onClick={closeMenu}
                aria-current={active ? "page" : undefined}
                sx={{
                  ...menuItemSx,
                  backgroundColor: active ? "var(--brand-soft)" : "transparent",
                  color: active ? "primary.main" : "text.primary",
                }}
              >
                <BookOpen size={16} aria-hidden="true" />
                {item.label}
              </Box>
            );
          })}
        </Box>

        <Box
          sx={{
            mt: 2,
            borderTop: 1,
            borderColor: "divider",
            pt: 2,
          }}
        >
          {user && !isLandingRoute ? (
            <>
              <Box
                component={MuiLink}
                href="/profile"
                onClick={closeMenu}
                sx={menuItemSx}
              >
                <UserRound size={16} aria-hidden="true" />
                {user.name}
              </Box>
              <Box
                component={MuiLink}
                href="/settings"
                onClick={closeMenu}
                sx={menuItemSx}
              >
                <Settings size={16} aria-hidden="true" />
                Settings
              </Box>
              {isAdmin ? (
                <Box
                  component={MuiLink}
                  href="/admin/courses"
                  onClick={closeMenu}
                  sx={menuItemSx}
                >
                  <Shield size={16} aria-hidden="true" />
                  Admin studio
                </Box>
              ) : null}
              <Box component="form" action={logoutAction} sx={{ mt: 1 }}>
                <Button
                  type="submit"
                  variant="outlined"
                  color="inherit"
                  startIcon={<LogOut size={16} aria-hidden="true" />}
                  sx={{
                    width: "100%",
                    justifyContent: "flex-start",
                    color: "text.primary",
                  }}
                >
                  Sign out
                </Button>
              </Box>
            </>
          ) : user ? (
            <Button
              component={MuiLink}
              href="/learn"
              onClick={closeMenu}
              variant="contained"
              fullWidth
            >
              Continue learning
            </Button>
          ) : (
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Button
                component={MuiLink}
                href="/register"
                onClick={closeMenu}
                variant="contained"
                fullWidth
              >
                Start learning
              </Button>
              <Button
                component={MuiLink}
                href="/login"
                onClick={closeMenu}
                variant="outlined"
                color="inherit"
                fullWidth
                sx={{ color: "text.primary" }}
              >
                Sign in
              </Button>
            </Box>
          )}
        </Box>
      </Sheet>
    </>
  );
}
