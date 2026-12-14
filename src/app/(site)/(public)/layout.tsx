import { PublicFooter } from "@/components/layout/public-footer";
import { getCurrentSession } from "@/lib/get-current-session";

export const instant = false;

export default async function PublicLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const session = await getCurrentSession();

  return (
    <>
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <PublicFooter isAuthed={Boolean(session)} />
    </>
  );
}
