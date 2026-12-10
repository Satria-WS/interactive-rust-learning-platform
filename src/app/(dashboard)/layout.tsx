import Link from "next/link";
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
          <Link href="/learn" className="font-black text-orange-700">
            KaratRust
          </Link>
          <div className="flex flex-wrap items-center justify-end gap-3 text-sm">
            <nav className="flex flex-wrap items-center gap-3">
              <Link href="/learn" className="hover:text-orange-700">
                Learn
              </Link>
              <Link href="/paths" className="hover:text-orange-700">
                Paths
              </Link>
              <Link href="/courses" className="hover:text-orange-700">
                Courses
              </Link>
              <Link href="/profile" className="hover:text-orange-700">
                Profile
              </Link>
              <Link href="/settings" className="hover:text-orange-700">
                Settings
              </Link>
              {session.user.role === "ADMIN" && (
                <Link href="/admin/courses" className="hover:text-orange-700">
                  Admin
                </Link>
              )}
            </nav>
            <span className="text-zinc-600">{session.user.name}</span>
            <form action={logout}>
              <button className="rounded-lg border border-zinc-300 px-3 py-1.5">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>
      {children}
    </div>
  );
}
