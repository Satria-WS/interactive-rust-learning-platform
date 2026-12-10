import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";

import { Button } from "@/components/ui/button";
import { auth } from "@/lib/auth";
import { LearningPathCard } from "@/features/learning-path/components/learning-path-card";
import { getLearningPaths } from "@/features/learning-path/queries/get-learning-paths";

export const instant = false;

export default async function PathsPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) notFound();

  const paths = await getLearningPaths(session.user.id);

  return (
    <main className="mx-auto w-full max-w-5xl space-y-8 px-6 py-10">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Learning paths</h1>
          <p className="mt-2 max-w-2xl text-sm text-zinc-600">
            Follow a curated sequence of courses. Path progress is calculated
            from the lessons you complete inside every course.
          </p>
        </div>
        <Button asChild variant="outline">
          <Link href="/courses">Browse courses</Link>
        </Button>
      </header>

      <section className="space-y-4" aria-label="Learning paths">
        {paths.map((path) => (
          <LearningPathCard key={path.id} path={path} />
        ))}
        {paths.length === 0 && (
          <p className="rounded-xl border border-dashed border-zinc-300 p-6 text-sm text-zinc-600">
            No learning paths are available yet.
          </p>
        )}
      </section>
    </main>
  );
}
