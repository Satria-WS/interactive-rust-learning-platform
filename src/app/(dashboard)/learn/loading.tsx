import { Card } from "@/components/ui/card";

export default function LearnLoading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <Card className="max-w-3xl p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-1/3 rounded bg-zinc-200" />
          <div className="space-y-2">
            <div className="h-4 w-full rounded bg-zinc-200" />
            <div className="h-4 w-5/6 rounded bg-zinc-200" />
            <div className="h-4 w-2/3 rounded bg-zinc-200" />
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-24 rounded-lg bg-zinc-100" />
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
