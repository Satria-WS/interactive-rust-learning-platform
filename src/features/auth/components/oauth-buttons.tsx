import { Button } from "@/components/ui/button";
import { signInWithProvider } from "@/features/auth/actions/sign-in-social";
import type { OAuthProvider } from "@/features/auth/providers";

const labels: Record<OAuthProvider, string> = {
  github: "GitHub",
  google: "Google",
};

export default function OAuthButtons({
  providers,
}: {
  providers: OAuthProvider[];
}) {
  if (providers.length === 0) return null;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3 text-xs uppercase tracking-wide text-zinc-500">
        <span className="h-px flex-1 bg-zinc-200" />
        or continue with
        <span className="h-px flex-1 bg-zinc-200" />
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        {providers.map((provider) => (
          <form key={provider} action={signInWithProvider}>
            <input type="hidden" name="provider" value={provider} />
            <Button type="submit" variant="outline" className="w-full">
              Continue with {labels[provider]}
            </Button>
          </form>
        ))}
      </div>
    </div>
  );
}
