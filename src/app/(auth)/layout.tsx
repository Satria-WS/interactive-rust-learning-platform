import Link from "next/link";
import { Code2, Flame, Sparkles } from "lucide-react";

export default function AuthLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <main className="grid min-h-dvh lg:grid-cols-[1.1fr_1fr]">
      <section className="relative hidden overflow-hidden bg-zinc-950 p-10 text-zinc-100 lg:flex lg:flex-col lg:justify-between">
        <Link
          href="/"
          className="inline-flex w-fit items-center gap-2 rounded-md font-black tracking-tight text-orange-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
        >
          <span className="flex size-9 items-center justify-center rounded-lg bg-orange-600 text-sm text-white">
            KR
          </span>
          KaratRust
        </Link>

        <div className="max-w-md">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-300">
            Interactive Rust learning
          </p>
          <h2 className="mt-4 text-4xl font-black leading-tight">
            Write Rust, run it, and pass real tests.
          </h2>
          <ul className="mt-8 space-y-4 text-sm text-zinc-300">
            <li className="flex items-start gap-3">
              <Code2 className="mt-0.5 size-4 shrink-0 text-orange-300" aria-hidden="true" />
              A real editor with the official Rust Playground compiler.
            </li>
            <li className="flex items-start gap-3">
              <Sparkles className="mt-0.5 size-4 shrink-0 text-orange-300" aria-hidden="true" />
              Earn XP for every lesson you complete.
            </li>
            <li className="flex items-start gap-3">
              <Flame className="mt-0.5 size-4 shrink-0 text-orange-300" aria-hidden="true" />
              Build a daily streak and keep your momentum going.
            </li>
          </ul>
        </div>

        <pre className="max-w-md overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 p-4 text-xs text-orange-200">
          <code>{`fn main() {\n    let language = "Rust";\n    println!("Learn {language}!");\n}`}</code>
        </pre>
      </section>

      <section className="flex items-center justify-center bg-background px-4 py-10 sm:px-6">
        <div className="w-full max-w-md rounded-xl border border-border bg-surface p-6 shadow-sm sm:p-8">
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-brand underline-offset-4 hover:underline lg:hidden"
          >
            ← KaratRust
          </Link>
          {children}
        </div>
      </section>
    </main>
  );
}
