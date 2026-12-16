"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { usePathname } from "next/navigation";
import {
  Flame,
  LogIn,
  LogOut,
  Shield,
  Sparkles,
  UserRound,
} from "lucide-react";

import MuiLink from "@/components/layout/mui-link";
import { SiteMobileNavigation } from "@/components/layout/site-mobile-navigation";
import type { LogoutAction } from "@/types/auth";
import type { UserHeaderStats } from "@/types/user-header-stats";

type SiteHeaderUser = {
  name: string;
  role: string;
};

export function SiteHeaderActions({
  user,
  stats,
  logoutAction,
}: {
  user: SiteHeaderUser | null;
  stats: UserHeaderStats | null;
  logoutAction: LogoutAction;
}) {
  const pathname = usePathname();
  const isLandingRoute = pathname === "/";
  const isAdmin = user?.role === "ADMIN";

  return (
    <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
      {user && stats && !isLandingRoute ? (
        <>
          <Box
            component={MuiLink}
            href="/profile"
            aria-label={`${stats.totalXp} XP, ${stats.currentStreak} day streak, open profile`}
            sx={{
              display: { xs: "none", sm: "flex" },
              alignItems: "center",
              gap: 1.5,
              borderRadius: 999,
              border: 1,
              borderColor: "divider",
              bgcolor: "background.paper",
              px: 1.5,
              py: 0.75,
              fontSize: 12,
              fontWeight: 600,
              color: "text.primary",
              textDecoration: "none",
              "&:focus-visible": {
                outline: "2px solid",
                outlineColor: "primary.main",
                outlineOffset: 2,
              },
            }}
          >
            <Box
              component="span"
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 0.5,
                color: "primary.main",
              }}
            >
              <Sparkles size={14} aria-hidden="true" />
              {stats.totalXp} XP
            </Box>
            <Box
              component="span"
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 0.5,
                color: "warning.main",
              }}
            >
              <Flame size={14} aria-hidden="true" />
              {stats.currentStreak}
            </Box>
          </Box>

          <Button
            component={MuiLink}
            href="/profile"
            disableElevation
            startIcon={<UserRound size={16} aria-hidden="true" />}
            sx={{
              display: { xs: "none", md: "inline-flex" },
              px: 1,
              py: 0.75,
              minWidth: 0,
              borderRadius: 2,
              textTransform: "none",
              fontSize: 14,
              fontWeight: 500,
              color: "text.primary",
              "&:hover": { bgcolor: "var(--surface-muted)" },
              "&:focus-visible": {
                outline: "2px solid",
                outlineColor: "primary.main",
                outlineOffset: 2,
              },
            }}
          >
            <Box
              component="span"
              sx={{
                maxWidth: 128,
                textOverflow: "ellipsis",
                overflow: "hidden",
                whiteSpace: "nowrap",
              }}
            >
              {user.name}
            </Box>
          </Button>

          {isAdmin ? (
            <IconButton
              component={MuiLink}
              href="/admin/courses"
              aria-label="Admin studio"
              title="Admin studio"
              sx={{ display: { xs: "none", md: "inline-flex" } }}
            >
              <Shield size={20} aria-hidden="true" />
            </IconButton>
          ) : null}

          <Box
            component="form"
            action={logoutAction}
            sx={{ display: { xs: "none", md: "block" } }}
          >
            <IconButton type="submit" aria-label="Sign out" title="Sign out">
              <LogOut size={20} aria-hidden="true" />
            </IconButton>
          </Box>
        </>
      ) : user ? (
        <>
          <Typography
            variant="body2"
            sx={{
              display: { xs: "none", sm: "inline" },
              color: "text.secondary",
            }}
          >
            {user.name}
          </Typography>
          <Button
            component={MuiLink}
            href="/learn"
            size="small"
            disableElevation
            sx={{ textTransform: "none" }}
          >
            Continue learning
          </Button>
        </>
      ) : (
        <>
          <Button
            component={MuiLink}
            href="/login"
            size="small"
            variant="text"
            disableElevation
            startIcon={<LogIn size={16} aria-hidden="true" />}
            sx={{
              display: { xs: "none", sm: "inline-flex" },
              textTransform: "none",
            }}
          >
            Sign in
          </Button>
          <Button
            component={MuiLink}
            href="/register"
            size="small"
            disableElevation
            sx={{ textTransform: "none" }}
          >
            Start learning
          </Button>
        </>
      )}

      <SiteMobileNavigation user={user} logoutAction={logoutAction} />
    </Stack>
  );
}