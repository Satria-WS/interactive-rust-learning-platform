"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowUp, Loader2, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { upsertQuizQuestions } from "@/features/admin-studio/actions/upsert-quiz-questions";

type QuizQuestionRecord = {
  prompt: string;
  type: string;
  optionsJson: unknown;
  correctJson: unknown;
  explanation: string | null;
};

type DraftQuestion = {
  prompt: string;
  type: "SINGLE" | "MULTIPLE";
  options: string[];
  correct: number[];
  explanation: string;
};

function readStringArray(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : [];
}

function readNumberArray(value: unknown): number[] {
  return Array.isArray(value)
    ? value.filter(
        (item): item is number => typeof item === "number" && Number.isInteger(item),
      )
    : [];
}

function toDraft(questions: QuizQuestionRecord[]): DraftQuestion[] {
  return questions.map((question) => ({
    prompt: question.prompt,
    type: question.type === "MULTIPLE" ? "MULTIPLE" : "SINGLE",
    options: readStringArray(question.optionsJson),
    correct: readNumberArray(question.correctJson),
    explanation: question.explanation ?? "",
  }));
}

function emptyQuestion(): DraftQuestion {
  return {
    prompt: "",
    type: "SINGLE",
    options: ["", ""],
    correct: [],
    explanation: "",
  };
}

export default function QuizEditorForm({
  lessonId,
  questions,
}: {
  lessonId: string;
  questions: QuizQuestionRecord[];
}) {
  const router = useRouter();
  const [draft, setDraft] = useState<DraftQuestion[]>(() => toDraft(questions));
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<string[]>([]);

  function updateQuestion(
    index: number,
    updater: (question: DraftQuestion) => DraftQuestion,
  ) {
    setDraft((current) =>
      current.map((question, questionIndex) =>
        questionIndex === index ? updater(question) : question,
      ),
    );
  }

  function moveQuestion(index: number, direction: -1 | 1) {
    setDraft((current) => {
      const target = index + direction;
      if (target < 0 || target >= current.length) return current;
      const next = [...current];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }

  function removeOption(questionIndex: number, optionIndex: number) {
    updateQuestion(questionIndex, (question) => ({
      ...question,
      options: question.options.filter((_, index) => index !== optionIndex),
      correct: question.correct
        .filter((index) => index !== optionIndex)
        .map((index) => (index > optionIndex ? index - 1 : index)),
    }));
  }

  function toggleCorrect(questionIndex: number, optionIndex: number) {
    updateQuestion(questionIndex, (question) => {
      if (question.type === "SINGLE") {
        return { ...question, correct: [optionIndex] };
      }
      return {
        ...question,
        correct: question.correct.includes(optionIndex)
          ? question.correct.filter((index) => index !== optionIndex)
          : [...question.correct, optionIndex].sort((a, b) => a - b),
      };
    });
  }

  function validate(): string[] {
    const messages: string[] = [];
    if (draft.length === 0) messages.push("Add at least one question.");
    draft.forEach((question, index) => {
      if (!question.prompt.trim()) {
        messages.push(`Question ${index + 1}: prompt is required.`);
      }
      if (question.options.filter((option) => option.trim()).length < 2) {
        messages.push(`Question ${index + 1}: add at least two options.`);
      }
      if (question.options.some((option) => !option.trim())) {
        messages.push(
          `Question ${index + 1}: fill or remove empty options before saving.`,
        );
      }
      if (question.correct.length === 0) {
        messages.push(`Question ${index + 1}: choose a correct answer.`);
      }
      if (question.type === "SINGLE" && question.correct.length !== 1) {
        messages.push(
          `Question ${index + 1}: single-choice needs exactly one correct answer.`,
        );
      }
    });
    return messages;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setErrors([]);

    const localErrors = validate();
    if (localErrors.length > 0) {
      setErrors(localErrors);
      toast.error("Fix the quiz questions before saving.");
      return;
    }

    setPending(true);
    const formData = new FormData();
    formData.set("lessonId", lessonId);
    formData.set(
      "questionsJson",
      JSON.stringify(
        draft.map((question) => ({
          prompt: question.prompt.trim(),
          type: question.type,
          options: question.options.map((option) => option.trim()),
          correct: [...new Set(question.correct)].sort((a, b) => a - b),
          explanation: question.explanation.trim(),
        })),
      ),
    );

    try {
      const result = await upsertQuizQuestions(null, formData);
      setMessage(result.message);
      if (result.success) {
        toast.success(result.message);
        router.refresh();
      } else {
        setErrors(Object.values(result.errors ?? {}).flat());
        toast.error(result.message);
      }
    } catch (error) {
      console.error("Could not save quiz questions.", error);
      setMessage("Could not save quiz questions. Please try again.");
      toast.error("Could not save quiz questions.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-lg border border-dashed border-border p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <Label>Quiz questions</Label>
          <p className="text-xs text-muted-foreground">
            {draft.length} question{draft.length === 1 ? "" : "s"} · saved as soon
            as you submit
          </p>
        </div>
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => setDraft((current) => [...current, emptyQuestion()])}
        >
          <Plus aria-hidden="true" />
          Add question
        </Button>
      </div>

      {draft.length === 0 ? (
        <p className="rounded-lg border border-dashed border-border p-4 text-sm text-muted-foreground">
          This quiz has no questions yet. Add the first one above.
        </p>
      ) : null}

      <ol className="space-y-4">
        {draft.map((question, questionIndex) => (
          <li
            key={questionIndex}
            className="space-y-3 rounded-lg border border-border bg-surface p-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                Question {questionIndex + 1}
              </span>
              <div className="flex items-center gap-1">
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  aria-label="Move question up"
                  disabled={questionIndex === 0}
                  onClick={() => moveQuestion(questionIndex, -1)}
                >
                  <ArrowUp aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  aria-label="Move question down"
                  disabled={questionIndex === draft.length - 1}
                  onClick={() => moveQuestion(questionIndex, 1)}
                >
                  <ArrowDown aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  className="text-danger hover:bg-danger-soft"
                  aria-label="Delete question"
                  onClick={() =>
                    setDraft((current) =>
                      current.filter((_, index) => index !== questionIndex),
                    )
                  }
                >
                  <Trash2 aria-hidden="true" />
                </Button>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-[1fr_10rem]">
              <div>
                <Label htmlFor={`quiz-prompt-${questionIndex}`}>Prompt</Label>
                <Input
                  id={`quiz-prompt-${questionIndex}`}
                  value={question.prompt}
                  onChange={(event) =>
                    updateQuestion(questionIndex, (current) => ({
                      ...current,
                      prompt: event.target.value,
                    }))
                  }
                  placeholder="What does ownership prevent?"
                  required
                />
              </div>
              <div>
                <Label htmlFor={`quiz-type-${questionIndex}`}>Type</Label>
                <Select
                  id={`quiz-type-${questionIndex}`}
                  value={question.type}
                  onChange={(event) =>
                    updateQuestion(questionIndex, (current) => {
                      const type = event.target.value as "SINGLE" | "MULTIPLE";
                      return {
                        ...current,
                        type,
                        correct:
                          type === "SINGLE"
                            ? current.correct.slice(0, 1)
                            : current.correct,
                      };
                    })
                  }
                >
                  <option value="SINGLE">Single choice</option>
                  <option value="MULTIPLE">Multiple choice</option>
                </Select>
              </div>
            </div>

            <fieldset className="space-y-2">
              <legend className="text-sm font-medium">
                Options and correct answer
              </legend>
              {question.options.map((option, optionIndex) => (
                <div key={optionIndex} className="flex items-center gap-2">
                  <input
                    type={question.type === "MULTIPLE" ? "checkbox" : "radio"}
                    name={`quiz-correct-${questionIndex}`}
                    checked={question.correct.includes(optionIndex)}
                    onChange={() => toggleCorrect(questionIndex, optionIndex)}
                    aria-label={`Mark option ${optionIndex + 1} correct`}
                    className="size-4 accent-brand"
                  />
                  <Input
                    value={option}
                    onChange={(event) =>
                      updateQuestion(questionIndex, (current) => ({
                        ...current,
                        options: current.options.map((item, index) =>
                          index === optionIndex ? event.target.value : item,
                        ),
                      }))
                    }
                    placeholder={`Option ${optionIndex + 1}`}
                    aria-label={`Option ${optionIndex + 1}`}
                  />
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    aria-label={`Remove option ${optionIndex + 1}`}
                    disabled={question.options.length <= 2}
                    onClick={() => removeOption(questionIndex, optionIndex)}
                  >
                    <Trash2 aria-hidden="true" />
                  </Button>
                </div>
              ))}
              <Button
                type="button"
                size="sm"
                variant="ghost"
                disabled={question.options.length >= 8}
                onClick={() =>
                  updateQuestion(questionIndex, (current) => ({
                    ...current,
                    options: [...current.options, ""],
                  }))
                }
              >
                <Plus aria-hidden="true" />
                Add option
              </Button>
            </fieldset>

            <div>
              <Label htmlFor={`quiz-explanation-${questionIndex}`}>
                Explanation (optional)
              </Label>
              <Textarea
                id={`quiz-explanation-${questionIndex}`}
                rows={2}
                value={question.explanation}
                onChange={(event) =>
                  updateQuestion(questionIndex, (current) => ({
                    ...current,
                    explanation: event.target.value,
                  }))
                }
              />
            </div>
          </li>
        ))}
      </ol>

      {errors.length > 0 ? (
        <ul className="list-disc space-y-1 rounded-lg bg-danger-soft p-3 pl-7 text-sm text-danger" role="alert">
          {errors.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </ul>
      ) : null}

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" size="sm" variant="outline" disabled={pending} aria-busy={pending}>
          {pending ? <Loader2 className="animate-spin" aria-hidden="true" /> : null}
          {pending ? "Saving…" : "Save quiz questions"}
        </Button>
        <p role="status" className="text-sm text-muted-foreground" aria-live="polite">
          {message}
        </p>
      </div>
    </form>
  );
}
