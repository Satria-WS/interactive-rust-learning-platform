import Link from "next/link";

import ReferencePageHeader from "@/components/reference-page-header";
import { rustGlossary } from "@/lib/rust-glossary";

export const metadata = {
  title: "Rust glossary · KaratRust",
  description:
    "Plain-language definitions of Rust terms: ownership, borrowing, lifetimes, traits, and more.",
};

const groups = (() => {
  const byLetter = new Map<string, typeof rustGlossary>();

  for (const entry of rustGlossary) {
    const letter = entry.term[0].toUpperCase();
    const entries = byLetter.get(letter) ?? [];
    entries.push(entry);
    byLetter.set(letter, entries);
  }

  return [...byLetter.entries()];
})();

export default function GlossaryPage() {
  return (
    <>
      <ReferencePageHeader active="glossary" />
      <main className="mx-auto max-w-5xl px-6 py-12">
        <header>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">
            Rust reference
          </p>
          <h1 className="mt-3 text-3xl font-black">Glossary</h1>
          <p className="mt-3 max-w-2xl text-zinc-600">
            Short, practical definitions of the Rust concepts you meet while
            working through the lessons. For runnable examples, see the{" "}
            <Link
              href="/cheatsheet"
              className="font-medium text-orange-700 underline underline-offset-2 hover:text-orange-600"
            >
              cheatsheet
            </Link>
            .
          </p>
        </header>

        <nav aria-label="Jump to letter" className="mt-6 flex flex-wrap gap-2">
          {groups.map(([letter]) => (
            <a
              key={letter}
              href={`#letter-${letter}`}
              className="flex size-8 items-center justify-center rounded-lg border border-zinc-300 text-sm font-semibold text-zinc-700 hover:border-orange-400 hover:text-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950"
            >
              {letter}
            </a>
          ))}
        </nav>

        <div className="mt-10 space-y-10">
          {groups.map(([letter, entries]) => (
            <section key={letter} aria-labelledby={`letter-${letter}`}>
              <h2
                id={`letter-${letter}`}
                className="scroll-mt-6 border-b border-zinc-200 pb-2 text-xl font-bold"
              >
                {letter}
              </h2>
              <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                {entries.map((entry) => (
                  <div
                    key={entry.slug}
                    id={entry.slug}
                    className="scroll-mt-6 rounded-xl border border-zinc-200 bg-white p-4"
                  >
                    <dt className="font-semibold">{entry.term}</dt>
                    <dd className="mt-1 text-sm text-zinc-600">
                      {entry.definition}
                    </dd>
                    {entry.code && (
                      <dd className="mt-3">
                        <pre className="overflow-x-auto rounded-lg bg-zinc-950 p-3 font-mono text-xs leading-relaxed text-zinc-100">
                          <code>{entry.code}</code>
                        </pre>
                      </dd>
                    )}
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>

        <p className="mt-10 text-sm text-zinc-600">
          Ready to practice?{" "}
          <Link
            href="/learn"
            className="font-medium text-orange-700 underline underline-offset-2 hover:text-orange-600"
          >
            Open the learning roadmap
          </Link>
          .
        </p>
      </main>
    </>
  );
}
