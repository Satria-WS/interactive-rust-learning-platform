"use client";

import { Loader2 } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";

import { submitLessonSolution } from "@/features/workspace/actions/submit-lesson-solution";
import type { ActionResponse } from "@/types/action-response";

export default function WorkspaceShell({
  lesson,
}: {
  lesson: {
    id: string;
    slug: string;
    title: string;
    lessonType: string;
    contentMarkdown: string;
    starterCode: string;
    xpReward: number;
    orderIndex: number;
  };
}) {
  const router = useRouter();
  const [response, setResponse] = useState<ActionResponse | null>(null);
  const [running, setRunning] = useState(false);

  async function handleSubmit(formData: FormData) {
    setRunning(true);
    const result = await submitLessonSolution(null, formData);
    setResponse(result);
    if (result.success) router.push("/learn");
    setRunning(false);
  }

  return (
    <div className="flex min-h-screen flex-col bg-zinc-50">
      <header className="flex items-center justify-between border-b border-zinc-200 bg-white px-6 py-4">
        <div>
          <h1 className="text-xl font-bold">{lesson.title}</h1>
          <p className="text-sm text-zinc-600">Earn {lesson.xpReward} XP on completion</p>
        </div>
        <div className="flex gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push("/learn")}
          >
            Exit
          </Button>
        </div>
      </header>

      <main className="flex-1">
        <ScrollArea className="h-full">
          <div className="mx-auto max-w-4xl px-6 py-10">
            <Card>
              <CardHeader>
                <CardTitle>Instructions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="whitespace-pre-wrap text-sm">
                  {lesson.contentMarkdown}
                </div>
              </CardContent>
            </Card>
          </div>
        </ScrollArea>
      </main>

      <footer className="border-t border-zinc-200 bg-white px-6 py-4">
        <form action={handleSubmit}>
          <input type="hidden" name="code" value={lesson.starterCode} />
          <div className="flex items-center gap-3">
            <Button type="submit" disabled={running}>
              {running && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Submit
            </Button>
            <span className="text-sm text-zinc-600">
              {response?.success ? "Passed" : "Failed"}
            </span>
          </div>
        </form>
      </footer>
    </div>
  );
}