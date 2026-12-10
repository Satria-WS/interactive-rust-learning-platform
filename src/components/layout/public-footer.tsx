import Link from "next/link";

export function PublicFooter({ isAuthed = false }: { isAuthed?: boolean }) {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-black tracking-tight text-brand">KaratRust</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Learn Rust by writing and testing real code.
          </p>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-4 text-sm">
          <Link href="/syllabus" className="text-muted-foreground hover:text-brand">
            Syllabus
          </Link>
          <Link href="/cheatsheet" className="text-muted-foreground hover:text-brand">
            Cheatsheet
          </Link>
          <Link href="/glossary" className="text-muted-foreground hover:text-brand">
            Glossary
          </Link>
          <Link
            href={isAuthed ? "/learn" : "/login"}
            className="text-muted-foreground hover:text-brand"
          >
            {isAuthed ? "Continue learning" : "Sign in"}
          </Link>
        </nav>
      </div>
    </footer>
  );
}
