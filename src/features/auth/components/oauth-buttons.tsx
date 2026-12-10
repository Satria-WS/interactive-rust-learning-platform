import { Button } from "@/components/ui/button";
import { signInWithProvider } from "@/features/auth/actions/sign-in-social";
import type { OAuthProvider } from "@/features/auth/providers";

const labels: Record<OAuthProvider, string> = {
  github: "GitHub",
  google: "Google",
};

export default function OAuthButtons({
  providers,
  next,
}: {
  providers: OAuthProvider[];
  next?: string;
}) {
  if (providers.length === 0) return null;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3 text-xs uppercase tracking-wide text-muted-foreground">
        <span className="h-px flex-1 bg-border" />
        or continue with
        <span className="h-px flex-1 bg-border" />
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        {providers.map((provider) => (
          <form key={provider} action={signInWithProvider}>
            <input type="hidden" name="provider" value={provider} />
            {next ? <input type="hidden" name="next" value={next} /> : null}
            <Button type="submit" variant="outline" className="w-full">
              Continue with {labels[provider]}
            </Button>
          </form>
        ))}
      </div>
    </div>
  );
}
