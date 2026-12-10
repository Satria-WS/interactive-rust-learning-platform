"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { changePassword } from "@/features/profile/actions/change-password";
import { deleteAccount } from "@/features/profile/actions/delete-account";
import { revokeOtherSessions } from "@/features/profile/actions/revoke-sessions";
import { sendVerificationEmail } from "@/features/profile/actions/send-verification-email";
import { updateProfile } from "@/features/profile/actions/update-profile";
import type { ActionResponse } from "@/types/action-response";

function StatusMessage({ state }: { state: ActionResponse | null }) {
  if (!state?.message) return null;
  return (
    <p
      role="status"
      aria-live="polite"
      className={state.success ? "text-sm text-green-700" : "text-sm text-red-600"}
    >
      {state.message}
    </p>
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
  return <p className="mt-1 text-sm text-red-600">{message}</p>;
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

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={profileAction} className="space-y-4">
            <div>
              <Label htmlFor="settings-name">Name</Label>
              <Input
                id="settings-name"
                name="name"
                defaultValue={name}
                required
              />
              <FieldError errors={profileState?.errors} name="name" />
            </div>
            <div>
              <Label htmlFor="settings-email">Email</Label>
              <Input id="settings-email" value={email} disabled />
              <p className="mt-1 text-xs text-zinc-600">
                Email changes are not available yet.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button type="submit" disabled={profilePending}>
                {profilePending ? "Saving…" : "Save profile"}
              </Button>
              <StatusMessage state={profileState} />
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Email verification</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center gap-2 text-sm">
            <span>Status:</span>
            <Badge variant={emailVerified ? "default" : "secondary"}>
              {emailVerified ? "Verified" : "Not verified"}
            </Badge>
          </div>
          {!emailVerified && (
            <form action={verifyAction} className="flex flex-wrap items-center gap-3">
              <Button type="submit" variant="outline" disabled={verifyPending}>
                {verifyPending ? "Sending…" : "Resend verification email"}
              </Button>
              <StatusMessage state={verifyState} />
            </form>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Change password</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={passwordAction} className="space-y-4">
            <div>
              <Label htmlFor="current-password">Current password</Label>
              <Input
                id="current-password"
                name="currentPassword"
                type="password"
                required
              />
              <FieldError
                errors={passwordState?.errors}
                name="currentPassword"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="new-password">New password</Label>
                <Input
                  id="new-password"
                  name="newPassword"
                  type="password"
                  required
                />
                <FieldError
                  errors={passwordState?.errors}
                  name="newPassword"
                />
              </div>
              <div>
                <Label htmlFor="confirm-password">Confirm new password</Label>
                <Input
                  id="confirm-password"
                  name="confirmPassword"
                  type="password"
                  required
                />
                <FieldError
                  errors={passwordState?.errors}
                  name="confirmPassword"
                />
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button type="submit" disabled={passwordPending}>
                {passwordPending ? "Changing…" : "Change password"}
              </Button>
              <StatusMessage state={passwordState} />
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Sessions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-zinc-600">
            Sign out every other device that is currently signed in.
          </p>
          <form action={sessionAction} className="flex flex-wrap items-center gap-3">
            <Button type="submit" variant="outline" disabled={sessionPending}>
              {sessionPending ? "Signing out…" : "Sign out other sessions"}
            </Button>
            <StatusMessage state={sessionState} />
          </form>
        </CardContent>
      </Card>

      <Card className="border-red-200">
        <CardHeader>
          <CardTitle className="text-red-700">Delete account</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            action={deleteAction}
            className="space-y-4"
            onSubmit={(event) => {
              if (
                !window.confirm(
                  "Delete your account permanently? This cannot be undone.",
                )
              ) {
                event.preventDefault();
              }
            }}
          >
            <p className="text-sm text-zinc-600">
              This permanently deletes your account, progress, and submissions.
            </p>
            <div>
              <Label htmlFor="delete-password">Confirm with your password</Label>
              <Input
                id="delete-password"
                name="password"
                type="password"
                required
              />
              <FieldError errors={deleteState?.errors} name="password" />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button type="submit" variant="destructive" disabled={deletePending}>
                {deletePending ? "Deleting…" : "Delete account"}
              </Button>
              <StatusMessage state={deleteState} />
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
