"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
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
    expectedOutput?: string | null;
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
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [lessonType, setLessonType] = useState(lesson.lessonType);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const formId = lesson.id ?? `new-${lesson.moduleId}`;
  const isCoding = lessonType === "CODING";
  const isQuiz = lessonType === "QUIZ";

  async function handleSubmit(formData: FormData) {
    setPending("save");
    setErrors({});
    try {
      const result = await upsertLesson(null, formData);
      setMessage(result.message);
      if (result.success) {
        toast.success(result.message);
        onSaved?.();
        router.refresh();
      } else {
        setErrors(result.errors ?? {});
        toast.error(result.message);
      }
    } catch (error) {
      console.error("Could not save lesson.", error);
      setMessage("Could not save the lesson. Check the fields and try again.");
      toast.error("Could not save the lesson.");
    } finally {
      setPending(null);
    }
  }

  async function handleDelete() {
    if (!lesson.id) return;

    setPending("delete");
    const formData = new FormData();
    formData.set("id", lesson.id);
    try {
      const result = await deleteLesson(null, formData);
      setMessage(result.message);
      if (result.success) {
        toast.success(result.message);
        onSaved?.();
        router.refresh();
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      console.error("Could not delete lesson.", error);
      setMessage("Could not delete the lesson. Please try again.");
      toast.error("Could not delete the lesson.");
    } finally {
      setPending(null);
      setDeleteOpen(false);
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
              <Select
                id={`${formId}-type`}
                name="lessonType"
                value={lessonType}
                onChange={(event) => setLessonType(event.target.value)}
              >
                <option value="CODING">Coding</option>
                <option value="QUIZ">Quiz</option>
                <option value="ARTICLE">Article</option>
              </Select>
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
            <Textarea
              id={`${formId}-content`}
              name="contentMarkdown"
              rows={5}
              required
              defaultValue={lesson.contentMarkdown}
            />
          </div>

          {isCoding ? (
            <>
              <div>
                <Label htmlFor={`${formId}-starter`}>Starter code</Label>
                <Textarea
                  id={`${formId}-starter`}
                  name="starterCode"
                  rows={5}
                  required
                  defaultValue={lesson.starterCode}
                  className="font-mono text-sm"
                />
              </div>

              <div>
                <Label htmlFor={`${formId}-solution`}>Solution code (private)</Label>
                <Textarea
                  id={`${formId}-solution`}
                  name="solutionCode"
                  rows={5}
                  required
                  defaultValue={lesson.solutionCode}
                  className="font-mono text-sm"
                />
              </div>

              <div>
                <Label htmlFor={`${formId}-harness`}>Test harness (private)</Label>
                <Textarea
                  id={`${formId}-harness`}
                  name="testHarnessCode"
                  rows={5}
                  defaultValue={lesson.testHarnessCode}
                  className="font-mono text-sm"
                />
              </div>
              <div>
                <Label htmlFor={`${formId}-expected-output`}>
                  Expected output (private, optional)
                </Label>
                <Textarea
                  id={`${formId}-expected-output`}
                  name="expectedOutput"
                  rows={3}
                  defaultValue={lesson.expectedOutput ?? ""}
                  placeholder="Leave empty to validate with the test harness."
                  className="font-mono text-sm"
                />
              </div>
            </>
          ) : (
            <>
              <input type="hidden" name="starterCode" value={lesson.starterCode} />
              <input type="hidden" name="solutionCode" value={lesson.solutionCode} />
              <input type="hidden" name="testHarnessCode" value={lesson.testHarnessCode} />
              <input
                type="hidden"
                name="expectedOutput"
                value={lesson.expectedOutput ?? ""}
              />
            </>
          )}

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
            {isQuiz ? (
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
            ) : (
              <input
                type="hidden"
                name="quizPassingScore"
                value={lesson.quizPassingScore}
              />
            )}
          </div>

          {Object.values(errors).flat().length > 0 ? (
            <ul className="list-disc space-y-1 rounded-lg bg-danger-soft p-3 pl-7 text-sm text-danger" role="alert">
              {Object.values(errors).flat().map((error) => (
                <li key={error}>{error}</li>
              ))}
            </ul>
          ) : null}

          <div className="flex flex-wrap items-center gap-3">
            <Button type="submit" disabled={pending !== null}>
              {pending === "save" ? "Saving…" : "Save lesson"}
            </Button>
            {lesson.id && (
              <Button
                type="button"
                variant="destructive"
                disabled={pending !== null}
                onClick={() => setDeleteOpen(true)}
              >
                {pending === "delete" ? "Deleting…" : "Delete lesson"}
              </Button>
            )}
            <p role="status" className="text-sm text-muted-foreground" aria-live="polite">
              {message}
            </p>
          </div>
        </form>
      </CardContent>
      <ConfirmDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title={`Delete lesson "${lesson.title}"?`}
        description="This also deletes learner progress, submissions, and quiz attempts for this lesson. This cannot be undone."
        confirmLabel="Delete lesson"
        destructive
        pending={pending === "delete"}
        onConfirm={() => {
          void handleDelete();
        }}
      />
    </Card>
  );
}
