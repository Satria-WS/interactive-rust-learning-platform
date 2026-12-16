"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "@/components/ui/toast";
import Box from "@mui/material/Box";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/ui/password-input";
import { changePassword } from "@/features/profile/actions/change-password";
import { deleteAccount } from "@/features/profile/actions/delete-account";
import { revokeOtherSessions } from "@/features/profile/actions/revoke-sessions";
import { sendVerificationEmail } from "@/features/profile/actions/send-verification-email";
import { updateProfile } from "@/features/profile/actions/update-profile";
import type { ActionResponse } from "@/types/action-response";

const cardSx = { scrollMarginTop: "6rem" } as const;
const cardContentColumnSx = {
  p: 3,
  pt: 0,
  display: "flex",
  flexDirection: "column",
  gap: 1.5,
} as const;
const formColumnSx = {
  display: "flex",
  flexDirection: "column",
  gap: 2,
} as const;
const inlineFormSx = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: 1.5,
} as const;

function StatusMessage({ state }: { state: ActionResponse | null }) {
  if (!state?.message) return null;
  return (
    <Box
      component="p"
      role="status"
      aria-live="polite"
      sx={{
        m: 0,
        fontSize: "0.875rem",
        lineHeight: "1.25rem",
        color: state.success ? "success.main" : "error.main",
      }}
    >
      {state.message}
    </Box>
  );
}

function FieldError({
  errors,
  name,
}: {
  errors?: Record<string, string[]>;
  name: string;
}) {
  const message = errors?.[name]?.[0];
  if (!message) return null;
  return (
    <Box
      component="p"
      sx={{
        m: 0,
        mt: 1,
        fontSize: "0.875rem",
        lineHeight: "1.25rem",
        color: "error.main",
      }}
    >
      {message}
    </Box>
  );
}

export default function SettingsForms({
  name,
  email,
  emailVerified,
}: {
  name: string;
  email: string;
  emailVerified: boolean;
}) {
  const router = useRouter();
  const [deleteOpen, setDeleteOpen] = useState(false);
  const deleteFormRef = useRef<HTMLFormElement>(null);
  const [profileState, profileAction, profilePending] = useActionState(
    updateProfile,
    null,
  );
  const [passwordState, passwordAction, passwordPending] = useActionState(
    changePassword,
    null,
  );
  const [verifyState, verifyAction, verifyPending] = useActionState(
    sendVerificationEmail,
    null,
  );
  const [sessionState, sessionAction, sessionPending] = useActionState(
    revokeOtherSessions,
    null,
  );
  const [deleteState, deleteAction, deletePending] = useActionState(
    deleteAccount,
    null,
  );

  useEffect(() => {
    if (profileState?.success) router.refresh();
  }, [profileState, router]);

  useEffect(() => {
    if (!profileState?.message) return;
    if (profileState.success) toast.success(profileState.message);
    else toast.error(profileState.message);
  }, [profileState]);

  useEffect(() => {
    if (!passwordState?.message) return;
    if (passwordState.success) toast.success(passwordState.message);
    else toast.error(passwordState.message);
  }, [passwordState]);

  useEffect(() => {
    if (!verifyState?.message) return;
    if (verifyState.success) toast.success(verifyState.message);
    else toast.error(verifyState.message);
  }, [verifyState]);

  useEffect(() => {
    if (!sessionState?.message) return;
    if (sessionState.success) toast.success(sessionState.message);
    else toast.error(sessionState.message);
  }, [sessionState]);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      <Card id="profile" sx={cardSx}>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
        </CardHeader>
        <CardContent>
          <Box component="form" action={profileAction} sx={formColumnSx}>
            <Box>
              <Label htmlFor="settings-name">Name</Label>
              <Input
                id="settings-name"
                name="name"
                defaultValue={name}
                required
              />
              <FieldError errors={profileState?.errors} name="name" />
            </Box>
            <Box>
              <Label htmlFor="settings-email">Email</Label>
              <Input id="settings-email" value={email} disabled />
              <Box
                component="p"
                sx={{
                  m: 0,
                  mt: 1,
                  fontSize: "0.75rem",
                  lineHeight: "1rem",
                  color: "text.secondary",
                }}
              >
                Email changes are not available yet.
              </Box>
            </Box>
            <Box sx={inlineFormSx}>
              <Button type="submit" disabled={profilePending}>
                {profilePending ? "Saving…" : "Save profile"}
              </Button>
              <StatusMessage state={profileState} />
            </Box>
          </Box>
        </CardContent>
      </Card>

      <Card id="security" sx={cardSx}>
        <CardHeader>
          <CardTitle>Email verification</CardTitle>
        </CardHeader>
        <CardContent sx={cardContentColumnSx}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              fontSize: "0.875rem",
              lineHeight: "1.25rem",
            }}
          >
            <span>Status:</span>
            <Badge variant={emailVerified ? "default" : "secondary"}>
              {emailVerified ? "Verified" : "Not verified"}
            </Badge>
          </Box>
          {!emailVerified && (
            <Box component="form" action={verifyAction} sx={inlineFormSx}>
              <Button type="submit" variant="outline" disabled={verifyPending}>
                {verifyPending ? "Sending…" : "Resend verification email"}
              </Button>
              <StatusMessage state={verifyState} />
            </Box>
          )}
        </CardContent>
      </Card>

      <Card id="password" sx={cardSx}>
        <CardHeader>
          <CardTitle>Change password</CardTitle>
        </CardHeader>
        <CardContent>
          <Box component="form" action={passwordAction} sx={formColumnSx}>
            <Box>
              <Label htmlFor="current-password">Current password</Label>
              <PasswordInput
                id="current-password"
                name="currentPassword"
                autoComplete="current-password"
                required
              />
              <FieldError
                errors={passwordState?.errors}
                name="currentPassword"
              />
            </Box>
            <Box
              sx={{
                display: "grid",
                gap: 2,
                gridTemplateColumns: {
                  xs: "minmax(0, 1fr)",
                  sm: "repeat(2, minmax(0, 1fr))",
                },
              }}
            >
              <Box>
                <Label htmlFor="new-password">New password</Label>
                <PasswordInput
                  id="new-password"
                  name="newPassword"
                  autoComplete="new-password"
                  required
                />
                <FieldError
                  errors={passwordState?.errors}
                  name="newPassword"
                />
              </Box>
              <Box>
                <Label htmlFor="confirm-password">Confirm new password</Label>
                <PasswordInput
                  id="confirm-password"
                  name="confirmPassword"
                  autoComplete="new-password"
                  required
                />
                <FieldError
                  errors={passwordState?.errors}
                  name="confirmPassword"
                />
              </Box>
            </Box>
            <Box sx={inlineFormSx}>
              <Button type="submit" disabled={passwordPending}>
                {passwordPending ? "Changing…" : "Change password"}
              </Button>
              <StatusMessage state={passwordState} />
            </Box>
          </Box>
        </CardContent>
      </Card>

      <Card id="sessions" sx={cardSx}>
        <CardHeader>
          <CardTitle>Sessions</CardTitle>
        </CardHeader>
        <CardContent sx={cardContentColumnSx}>
          <Box
            component="p"
            sx={{
              m: 0,
              fontSize: "0.875rem",
              lineHeight: "1.25rem",
              color: "text.secondary",
            }}
          >
            Sign out every other device that is currently signed in.
          </Box>
          <Box component="form" action={sessionAction} sx={inlineFormSx}>
            <Button type="submit" variant="outline" disabled={sessionPending}>
              {sessionPending ? "Signing out…" : "Sign out other sessions"}
            </Button>
            <StatusMessage state={sessionState} />
          </Box>
        </CardContent>
      </Card>

      <Card
        id="danger"
        sx={{
          ...cardSx,
          borderColor: (theme) =>
            `color-mix(in srgb, ${theme.palette.error.main} 30%, transparent)`,
        }}
      >
        <CardHeader>
          <CardTitle
            sx={{
              fontSize: "1.125rem",
              lineHeight: "1.75rem",
              fontWeight: 700,
              letterSpacing: "-0.025em",
              color: "error.main",
            }}
          >
            Delete account
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Box
            component="form"
            ref={deleteFormRef}
            action={deleteAction}
            sx={formColumnSx}
          >
            <Box
              component="p"
              sx={{
                m: 0,
                fontSize: "0.875rem",
                lineHeight: "1.25rem",
                color: "text.secondary",
              }}
            >
              This permanently deletes your account, progress, and submissions.
            </Box>
            <Box>
              <Label htmlFor="delete-password">Confirm with your password</Label>
              <PasswordInput
                id="delete-password"
                name="password"
                autoComplete="current-password"
                required
              />
              <FieldError errors={deleteState?.errors} name="password" />
            </Box>
            <Box sx={inlineFormSx}>
              <Button
                type="button"
                variant="destructive"
                disabled={deletePending}
                onClick={() => setDeleteOpen(true)}
              >
                {deletePending ? "Deleting…" : "Delete account"}
              </Button>
              <StatusMessage state={deleteState} />
            </Box>
          </Box>
        </CardContent>
      </Card>

      <ConfirmDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="Delete your account?"
        description="This permanently deletes your account, learning progress, submissions, and quiz attempts. This cannot be undone."
        confirmLabel="Delete account"
        destructive
        pending={deletePending}
        onConfirm={() => {
          const passwordInput =
            deleteFormRef.current?.querySelector<HTMLInputElement>(
              'input[name="password"]',
            );
          if (!passwordInput?.value) {
            toast.error("Enter your password before deleting your account.");
            return;
          }
          deleteFormRef.current?.requestSubmit();
        }}
      />
    </Box>
  );
}
