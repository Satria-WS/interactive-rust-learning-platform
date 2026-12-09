export default function SyllabusPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">Rust Fundamentals</p>
      <h1 className="mt-3 text-4xl font-black">Syllabus preview</h1>
      <section className="mt-8 rounded-2xl border border-zinc-200 p-6">
        <h2 className="text-xl font-bold">The Rust Basics</h2>
        <p className="mt-2 text-zinc-600">Variables, functions, and your first Rust program.</p>
        <ul className="mt-5 space-y-3">
          <li className="mt-5 rounded-lg bg-zinc-50 px-4 py-3">1. Hello, Rust!</li>
        </ul>
      </section>
    </main>
  );
}
