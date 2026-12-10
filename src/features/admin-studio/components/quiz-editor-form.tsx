"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { upsertQuizQuestions } from "@/features/admin-studio/actions/upsert-quiz-questions";

type QuizQuestionRecord = {
  prompt: string;
  type: string;
  optionsJson: unknown;
  correctJson: unknown;
  explanation: string | null;
};

function formatQuestions(questions: QuizQuestionRecord[]): string {
  return JSON.stringify(
    questions.map((question) => ({
      prompt: question.prompt,
      type: question.type,
      options: Array.isArray(question.optionsJson)
        ? question.optionsJson
        : [],
      correct: Array.isArray(question.correctJson)
        ? question.correctJson
        : [],
      explanation: question.explanation ?? "",
    })),
    null,
    2,
  );
}

export default function QuizEditorForm({
  lessonId,
  questions,
}: {
  lessonId: string;
  questions: QuizQuestionRecord[];
}) {
  const router = useRouter();
  const initial = useMemo(() => formatQuestions(questions), [questions]);
  const [value, setValue] = useState(initial);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<string[]>([]);


  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setMessage("");
    setErrors([]);

    const formData = new FormData();
    formData.set("lessonId", lessonId);
    formData.set("questionsJson", value);

    try {
      const result = await upsertQuizQuestions(null, formData);
      setMessage(result.message);
      if (result.success) {
        router.refresh();
      } else if (result.errors) {
        setErrors(Object.values(result.errors).flat());
      }
    } catch (error) {
      console.error("Could not save quiz questions.", error);
      setMessage("Could not save quiz questions. Check the JSON and try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 rounded-lg border border-dashed border-zinc-300 p-4"
    >
      <div>
        <Label htmlFor={`quiz-${lessonId}`}>Quiz questions (JSON)</Label>
        <textarea
          id={`quiz-${lessonId}`}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          rows={12}
          spellCheck={false}
          className="mt-1 w-full rounded-lg border border-zinc-300 p-3 font-mono text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950"
        />
      </div>
      <p className="text-xs text-zinc-600">
        Array of{" "}
        <code>{`{ prompt, type: "SINGLE" | "MULTIPLE", options: string[], correct: number[], explanation? }`}</code>
        . Correct answers are zero-based option indexes.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" size="sm" variant="outline" disabled={pending}>
          {pending ? "Saving…" : "Save quiz questions"}
        </Button>
        <p
          role="status"
          aria-live="polite"
          className="text-sm text-zinc-600"
        >
          {message}
        </p>
      </div>
      {errors.length > 0 && (
        <ul className="list-disc space-y-1 pl-5 text-sm text-red-600">
          {errors.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </ul>
      )}
    </form>
  );
}
