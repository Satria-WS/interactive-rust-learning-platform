import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function LessonPageHeader({
  courseTitle,
  title,
}: {
  courseTitle: string;
  title: string;
}) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 bg-white px-4 py-3 sm:px-6">
      <div className="min-w-0">
        <p className="truncate text-xs text-zinc-600">{courseTitle}</p>
        <h1 className="truncate text-lg font-bold">{title}</h1>
      </div>
      <Button asChild variant="outline" size="sm">
        <Link href="/learn">Exit</Link>
      </Button>
    </header>
  );
}
