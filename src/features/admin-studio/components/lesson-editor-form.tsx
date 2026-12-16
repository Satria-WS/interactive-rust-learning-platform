"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Box from "@mui/material/Box";
import { toast } from "@/components/ui/toast";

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

const monoTextareaSx = {
  "& textarea": {
    fontFamily: (theme: { fontFamilyMono: string }) => theme.fontFamilyMono,
    fontSize: "0.875rem",
    lineHeight: "1.25rem",
  },
} as const;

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
        <Box
          component="form"
          action={handleSubmit}
          sx={{ display: "flex", flexDirection: "column", gap: 2 }}
        >
          <input type="hidden" name="id" value={lesson.id ?? ""} />
          <input type="hidden" name="moduleId" value={lesson.moduleId} />

          <Box
            sx={{
              display: "grid",
              gap: 2,
              gridTemplateColumns: {
                xs: "minmax(0, 1fr)",
                sm: "repeat(2, minmax(0, 1fr))",
              },
            }}
          >
            <Box>
              <Label htmlFor={`${formId}-slug`}>Slug</Label>
              <Input
                id={`${formId}-slug`}
                name="slug"
                required
                defaultValue={lesson.slug}
              />
            </Box>
            <Box>
              <Label htmlFor={`${formId}-title`}>Title</Label>
              <Input
                id={`${formId}-title`}
                name="title"
                required
                defaultValue={lesson.title}
              />
            </Box>
            <Box>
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
            </Box>
            <Box>
              <Label htmlFor={`${formId}-order`}>Order</Label>
              <Input
                id={`${formId}-order`}
                name="orderIndex"
                type="number"
                min={1}
                required
                defaultValue={lesson.orderIndex}
              />
            </Box>
          </Box>

          <Box>
            <Label htmlFor={`${formId}-content`}>Instructions (Markdown)</Label>
            <Textarea
              id={`${formId}-content`}
              name="contentMarkdown"
              rows={5}
              required
              defaultValue={lesson.contentMarkdown}
            />
          </Box>

          {isCoding ? (
            <>
              <Box>
                <Label htmlFor={`${formId}-starter`}>Starter code</Label>
                <Box sx={monoTextareaSx}>
                  <Textarea
                    id={`${formId}-starter`}
                    name="starterCode"
                    rows={5}
                    required
                    defaultValue={lesson.starterCode}
                  />
                </Box>
              </Box>

              <Box>
                <Label htmlFor={`${formId}-solution`}>Solution code (private)</Label>
                <Box sx={monoTextareaSx}>
                  <Textarea
                    id={`${formId}-solution`}
                    name="solutionCode"
                    rows={5}
                    required
                    defaultValue={lesson.solutionCode}
                  />
                </Box>
              </Box>

              <Box>
                <Label htmlFor={`${formId}-harness`}>Test harness (private)</Label>
                <Box sx={monoTextareaSx}>
                  <Textarea
                    id={`${formId}-harness`}
                    name="testHarnessCode"
                    rows={5}
                    defaultValue={lesson.testHarnessCode}
                  />
                </Box>
              </Box>
              <Box>
                <Label htmlFor={`${formId}-expected-output`}>
                  Expected output (private, optional)
                </Label>
                <Box sx={monoTextareaSx}>
                  <Textarea
                    id={`${formId}-expected-output`}
                    name="expectedOutput"
                    rows={3}
                    defaultValue={lesson.expectedOutput ?? ""}
                    placeholder="Leave empty to validate with the test harness."
                  />
                </Box>
              </Box>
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

          <Box
            sx={{
              display: "grid",
              gap: 2,
              gridTemplateColumns: {
                xs: "minmax(0, 1fr)",
                sm: "repeat(2, minmax(0, 1fr))",
              },
            }}
          >
            <Box>
              <Label htmlFor={`${formId}-hints`}>Hints (JSON array of strings)</Label>
              <Input
                id={`${formId}-hints`}
                name="hintsJson"
                required
                defaultValue={JSON.stringify(lesson.hintsJson)}
              />
            </Box>
            <Box>
              <Label htmlFor={`${formId}-xp`}>XP reward</Label>
              <Input
                id={`${formId}-xp`}
                name="xpReward"
                type="number"
                min={1}
                required
                defaultValue={lesson.xpReward}
              />
            </Box>
            <Box>
              <Label htmlFor={`${formId}-minutes`}>Estimated minutes</Label>
              <Input
                id={`${formId}-minutes`}
                name="estimatedMinutes"
                type="number"
                min={1}
                required
                defaultValue={lesson.estimatedMinutes}
              />
            </Box>
            {isQuiz ? (
              <Box>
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
              </Box>
            ) : (
              <input
                type="hidden"
                name="quizPassingScore"
                value={lesson.quizPassingScore}
              />
            )}
          </Box>

          {Object.values(errors).flat().length > 0 ? (
            <Box
              component="ul"
              role="alert"
              sx={{
                m: 0,
                listStyle: "disc",
                pl: "28px",
                pr: 1.5,
                py: 1.5,
                borderRadius: "8px",
                backgroundColor: (theme) => theme.palette.dangerSoft,
                color: "error.main",
                fontSize: "0.875rem",
                lineHeight: "1.25rem",
                display: "flex",
                flexDirection: "column",
                gap: 0.5,
              }}
            >
              {Object.values(errors).flat().map((error) => (
                <li key={error}>{error}</li>
              ))}
            </Box>
          ) : null}

          <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1.5 }}>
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
            <Box
              component="p"
              role="status"
              aria-live="polite"
              sx={{
                m: 0,
                fontSize: "0.875rem",
                lineHeight: "1.25rem",
                color: "text.secondary",
              }}
            >
              {message}
            </Box>
          </Box>
        </Box>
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
