import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Toaster } from "sonner";

import { logout } from "@/features/auth/actions/logout";
import { auth } from "@/lib/auth";

export const instant = false;

export default async function DashboardLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  return (
    <div className="min-h-screen bg-zinc-50">
      <Toaster richColors position="top-right" />
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="/learn" className="font-black text-orange-700">KaratRust</a>
          <div className="flex items-center gap-4 text-sm">
            <span>{session.user.name}</span>
            <form action={logout}>
              <button className="rounded-lg border border-zinc-300 px-3 py-1.5">Sign out</button>
            </form>
          </div>
        </div>
      </header>
      {children}
    </div>
  );
}
