import Link from "next/link";

import { Alert } from "@/components/ui/alert";

export function EmailVerificationBanner() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pt-4 sm:px-6">
      <Alert variant="warning" title="Verify your email">
        We sent a verification link to your inbox. Verify it to keep your account
        recoverable.{" "}
        <Link href="/settings" className="font-semibold underline underline-offset-2">
          Open settings
        </Link>
        .
      </Alert>
    </div>
  );
}
