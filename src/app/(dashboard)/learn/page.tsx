export const instant = false;

export default function LearnPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-black">Learning roadmap</h1>
      <section className="mt-8 rounded-2xl border border-zinc-200 bg-white p-6">
        <p className="text-sm font-bold text-orange-700">BEGINNER</p>
        <h2 className="mt-2 text-xl font-bold">Rust Fundamentals</h2>
        <p className="mt-2 text-zinc-600">Your first course is ready.</p>
        <a href="/workspace/hello-rust" className="mt-5 inline-block rounded-lg bg-orange-600 px-4 py-2 font-semibold text-white">
          Open Hello, Rust!
        </a>
      </section>
    </main>
  );
}
