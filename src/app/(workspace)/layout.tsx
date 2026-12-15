import { SkipLink } from "@/components/layout/skip-link";
import { requireCurrentSession } from "@/lib/get-current-session";

export const instant = false;

export default async function WorkspaceLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  await requireCurrentSession();

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-background">
      <SkipLink />
      <main id="main-content" className="flex min-h-0 flex-1 flex-col">
        {children}
      </main>
    </div>
  );
}
