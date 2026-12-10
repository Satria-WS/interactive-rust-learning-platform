"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { deleteLesson } from "@/features/admin-studio/actions/delete-lesson";
import { upsertLesson } from "@/features/admin-studio/actions/upsert-lesson";

type LessonEditorProps = {
  lesson: {
    id?: string;
    moduleId: string;
    slug: string;
    title: string;
    lessonType: string;
    contentMarkdown: string;
    starterCode: string;
    solutionCode: string;
    testHarnessCode: string;
    hintsJson: string[];
    xpReward: number;
    estimatedMinutes: number;
    quizPassingScore: number;
    orderIndex: number;
  };
  onSaved?: () => void;
};

export default function LessonEditorForm({
  lesson,
  onSaved,
}: LessonEditorProps) {
  const router = useRouter();
  const [pending, setPending] = useState<"save" | "delete" | null>(null);
  const [message, setMessage] = useState("");
  const formId = lesson.id ?? `new-${lesson.moduleId}`;

  async function handleSubmit(formData: FormData) {
    setPending("save");
    try {
      const result = await upsertLesson(null, formData);
      setMessage(result.message);
      if (result.success) {
        onSaved?.();
        router.refresh();
      }
    } catch (error) {
      console.error("Could not save lesson.", error);
      setMessage("Could not save the lesson. Check the fields and try again.");
    } finally {
      setPending(null);
    }
  }

  async function handleDelete() {
    if (!lesson.id || !window.confirm(`Delete "${lesson.title}"?`)) return;

    setPending("delete");
    const formData = new FormData();
    formData.set("id", lesson.id);
    try {
      const result = await deleteLesson(null, formData);
      setMessage(result.message);
      if (result.success) {
        onSaved?.();
        router.refresh();
      }
    } catch (error) {
      console.error("Could not delete lesson.", error);
      setMessage("Could not delete the lesson. Please try again.");
    } finally {
      setPending(null);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{lesson.id ? `Edit: ${lesson.title}` : "New lesson"}</CardTitle>
      </CardHeader>
      <CardContent>
        <form action={handleSubmit} className="space-y-4">
          <input type="hidden" name="id" value={lesson.id ?? ""} />
          <input type="hidden" name="moduleId" value={lesson.moduleId} />

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor={`${formId}-slug`}>Slug</Label>
              <Input
                id={`${formId}-slug`}
                name="slug"
                required
                defaultValue={lesson.slug}
              />
            </div>
            <div>
              <Label htmlFor={`${formId}-title`}>Title</Label>
              <Input
                id={`${formId}-title`}
                name="title"
                required
                defaultValue={lesson.title}
              />
            </div>
            <div>
              <Label htmlFor={`${formId}-type`}>Lesson type</Label>
              <select
                id={`${formId}-type`}
                name="lessonType"
                defaultValue={lesson.lessonType}
                className="h-9 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950"
              >
                <option value="CODING">Coding</option>
                <option value="QUIZ">Quiz</option>
                <option value="ARTICLE">Article</option>
              </select>
            </div>
            <div>
              <Label htmlFor={`${formId}-order`}>Order</Label>
              <Input
                id={`${formId}-order`}
                name="orderIndex"
                type="number"
                min={1}
                required
                defaultValue={lesson.orderIndex}
              />
            </div>
          </div>

          <div>
            <Label htmlFor={`${formId}-content`}>Instructions (Markdown)</Label>
            <textarea
              id={`${formId}-content`}
              name="contentMarkdown"
              rows={5}
              required
              defaultValue={lesson.contentMarkdown}
              className="w-full rounded-lg border border-zinc-300 p-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950"
            />
          </div>

          <div>
            <Label htmlFor={`${formId}-starter`}>Starter code</Label>
            <textarea
              id={`${formId}-starter`}
              name="starterCode"
              rows={5}
              required
              defaultValue={lesson.starterCode}
              className="w-full rounded-lg border border-zinc-300 p-3 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950"
            />
          </div>

          <div>
            <Label htmlFor={`${formId}-solution`}>Solution code (private)</Label>
            <textarea
              id={`${formId}-solution`}
              name="solutionCode"
              rows={5}
              required
              defaultValue={lesson.solutionCode}
              className="w-full rounded-lg border border-zinc-300 p-3 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950"
            />
          </div>

          <div>
            <Label htmlFor={`${formId}-harness`}>Test harness (private)</Label>
            <textarea
              id={`${formId}-harness`}
              name="testHarnessCode"
              rows={5}
              required
              defaultValue={lesson.testHarnessCode}
              className="w-full rounded-lg border border-zinc-300 p-3 font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor={`${formId}-hints`}>Hints (JSON array of strings)</Label>
              <Input
                id={`${formId}-hints`}
                name="hintsJson"
                required
                defaultValue={JSON.stringify(lesson.hintsJson)}
              />
            </div>
            <div>
              <Label htmlFor={`${formId}-xp`}>XP reward</Label>
              <Input
                id={`${formId}-xp`}
                name="xpReward"
                type="number"
                min={1}
                required
                defaultValue={lesson.xpReward}
              />
            </div>
            <div>
              <Label htmlFor={`${formId}-minutes`}>Estimated minutes</Label>
              <Input
                id={`${formId}-minutes`}
                name="estimatedMinutes"
                type="number"
                min={1}
                required
                defaultValue={lesson.estimatedMinutes}
              />
            </div>
            <div>
              <Label htmlFor={`${formId}-passing`}>Quiz passing score (%)</Label>
              <Input
                id={`${formId}-passing`}
                name="quizPassingScore"
                type="number"
                min={1}
                max={100}
                required
                defaultValue={lesson.quizPassingScore}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button type="submit" disabled={pending !== null}>
              {pending === "save" ? "Saving…" : "Save lesson"}
            </Button>
            {lesson.id && (
              <Button
                type="button"
                variant="destructive"
                disabled={pending !== null}
                onClick={handleDelete}
              >
                {pending === "delete" ? "Deleting…" : "Delete lesson"}
              </Button>
            )}
            <p role="status" className="text-sm text-zinc-600" aria-live="polite">
              {message}
            </p>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
