"use client";

export default function LearnError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-2xl font-bold text-red-600">Something went wrong</h1>
      <p className="text-zinc-600 max-w-md">{error.message}</p>
      <button
        onClick={reset}
        className="rounded-lg bg-orange-600 px-4 py-2 text-white hover:bg-orange-700 focus-visible:ring-2 focus-visible:ring-orange-500"
      >
        Try again
      </button>
    </div>
  );
}
