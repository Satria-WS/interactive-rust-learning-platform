import Link from "next/link";

type ReferencePage = "cheatsheet" | "glossary";

function linkClass(isActive: boolean) {
  return isActive
    ? "font-semibold text-orange-700"
    : "text-zinc-600 hover:text-orange-700";
}

export default function ReferencePageHeader({
  active,
}: {
  active: ReferencePage;
}) {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <div className="mx-auto flex min-h-16 max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-3">
        <Link href="/" className="font-black text-orange-700">
          KaratRust
        </Link>
        <nav
          aria-label="Rust reference"
          className="flex flex-wrap items-center gap-4 text-sm"
        >
          <Link
            href="/cheatsheet"
            className={linkClass(active === "cheatsheet")}
            aria-current={active === "cheatsheet" ? "page" : undefined}
          >
            Cheatsheet
          </Link>
          <Link
            href="/glossary"
            className={linkClass(active === "glossary")}
            aria-current={active === "glossary" ? "page" : undefined}
          >
            Glossary
          </Link>
          <Link
            href="/syllabus"
            className="text-zinc-600 hover:text-orange-700"
          >
            Syllabus
          </Link>
          <Link
            href="/login"
            className="rounded-lg border border-zinc-300 px-3 py-1.5 font-medium text-zinc-950 hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950"
          >
            Sign in
          </Link>
        </nav>
      </div>
    </header>
  );
}
