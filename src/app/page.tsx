export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-16">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <section>
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-orange-600">
            Interactive Rust learning
          </p>
          <h1 className="text-5xl font-black leading-tight text-zinc-950">
            Learn Rust by writing and testing real code.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-600">
            Follow a guided curriculum, practice in a browser editor, and build confidence with instant Rust Playground feedback.
          </p>
          <div className="mt-8 flex gap-3">
            <a href="/register" className="rounded-lg bg-orange-600 px-5 py-3 font-semibold text-white">
              Start learning
            </a>
            <a href="/syllabus" className="rounded-lg border border-zinc-300 px-5 py-3 font-semibold">
              View syllabus
            </a>
          </div>
        </section>
        <pre className="overflow-hidden rounded-2xl bg-zinc-950 p-6 text-sm text-orange-200 shadow-xl">
          <code>{`fn main() {\n    let language = "Rust";\n    println!("Learn {language}!");\n}`}</code>
        </pre>
      </div>
    </main>
  );
}
