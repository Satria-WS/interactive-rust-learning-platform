import Box from "@mui/material/Box";
import AppLink from "@/components/layout/app-link";

import { Alert } from "@/components/ui/alert";
import { PageHeader } from "@/components/ui/page-header";
import { requireCurrentSession } from "@/lib/get-current-session";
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
  const session = await requireCurrentSession();
  const params = await searchParams;
  const verified = params.verified === "1";

  return (
    <Box
      sx={{
        mx: "auto",
        width: "100%",
        maxWidth: "48rem",
        display: "flex",
        flexDirection: "column",
        gap: 3,
        px: { xs: 2, sm: 3 },
        py: 4,
      }}
    >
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
      <Box
        component="nav"
        aria-label="Settings sections"
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 1,
          fontSize: "0.875rem",
        }}
      >
        {[
          { href: "#profile", label: "Profile" },
          { href: "#security", label: "Security" },
          { href: "#sessions", label: "Sessions" },
          { href: "#danger", label: "Account" },
        ].map((item) => (
          <AppLink
            key={item.href}
            href={item.href}
            underline="none"
            sx={{
              borderRadius: "8px",
              border: "1px solid var(--mui-palette-divider)",
              backgroundColor: "var(--mui-palette-background-paper)",
              px: 1.5,
              py: 0.75,
              fontWeight: 500,
              color: "text.primary",
              "&:hover": {
                backgroundColor: "var(--mui-palette-surfaceMuted)",
              },
              "&:focus-visible": {
                outline: "2px solid var(--mui-palette-primary-main)",
                outlineOffset: 2,
              },
            }}
          >
            {item.label}
          </AppLink>
        ))}
      </Box>
      <SettingsForms
        name={session.user.name}
        email={session.user.email}
        emailVerified={session.user.emailVerified}
      />
    </Box>
  );
}
