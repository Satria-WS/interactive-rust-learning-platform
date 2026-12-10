"use client";

import { useState, useTransition } from "react";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import MarkdownContent from "@/components/markdown-content";
import { submitQuizAttempt } from "@/features/workspace/actions/submit-quiz-attempt";
import HintDrawer from "@/features/workspace/components/hint-drawer";
import LessonNavigation from "@/features/workspace/components/lesson-navigation";
import LessonPageHeader from "@/features/workspace/components/lesson-page-header";
import type { LessonNavigation as LessonNavigationData } from "@/features/curriculum/queries/get-lesson-navigation";
import type {
  QuizQuestionView,
  QuizSubmissionResult,
} from "@/features/workspace/types/workspace.types";

type Answers = Record<string, number[]>;

export default function QuizLesson({
  lesson,
  questions,
  navigation,
}: {
  lesson: {
    slug: string;
    title: string;
    courseTitle: string;
    contentMarkdown: string;
    hints: string[];
    xpReward: number;
    estimatedMinutes: number;
    quizPassingScore: number;
    status: string | null;
    attemptsCount: number;
  };
  questions: QuizQuestionView[];
  navigation: LessonNavigationData;
}) {
  const [answers, setAnswers] = useState<Answers>({});
  const [result, setResult] = useState<QuizSubmissionResult | null>(null);
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();
  const completed = lesson.status === "COMPLETED";

  function toggle(
    questionId: string,
    index: number,
    type: QuizQuestionView["type"],
  ) {
    setResult(null);
    setMessage("");
    setAnswers((current) => {
      const selected = current[questionId] ?? [];
      if (type === "SINGLE") {
        return { ...current, [questionId]: [index] };
      }
      const next = selected.includes(index)
        ? selected.filter((value) => value !== index)
        : [...selected, index];
      return { ...current, [questionId]: next };
    });
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (questions.length === 0) return;

    const formData = new FormData();
    formData.set("lessonSlug", lesson.slug);
    formData.set("answersJson", JSON.stringify(answers));

    startTransition(async () => {
      const response = await submitQuizAttempt(null, formData);
      setMessage(response.message);
      setResult(response.data ?? null);
    });
  }

  function reset() {
    setAnswers({});
    setResult(null);
    setMessage("");
  }

  const resultByQuestion = new Map(
    result?.results.map((item) => [item.questionId, item]) ?? [],
  );

  return (
    <div className="flex min-h-screen flex-col bg-zinc-50">
      <LessonPageHeader
        courseTitle={lesson.courseTitle}
        title={lesson.title}
      />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6">
        <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <Badge variant="secondary">Quiz</Badge>
            <span className="text-sm text-zinc-600">
              {completed
                ? "Completed"
                : `${questions.length} questions · ${lesson.estimatedMinutes} min · ${lesson.xpReward} XP · pass at ${lesson.quizPassingScore}%`}
            </span>
          </div>

          <MarkdownContent content={lesson.contentMarkdown} />

          {lesson.hints.length > 0 && (
            <div className="mt-6">
              <HintDrawer hints={lesson.hints} lessonSlug={lesson.slug} />
            </div>
          )}

          {lesson.attemptsCount > 0 && (
            <p className="mt-4 text-xs text-zinc-600">
              {lesson.attemptsCount} previous attempt
              {lesson.attemptsCount === 1 ? "" : "s"}
            </p>
          )}

          {questions.length === 0 ? (
            <p className="mt-8 rounded-lg border border-dashed border-zinc-300 p-4 text-sm text-zinc-600">
              This quiz has no questions yet. Check back soon.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              {questions.map((question, questionIndex) => {
                const selected = answers[question.id] ?? [];
                const questionResult = resultByQuestion.get(question.id);

                return (
                  <fieldset
                    key={question.id}
                    className="rounded-xl border border-zinc-200 p-4"
                  >
                    <legend className="px-1 text-sm font-semibold">
                      {questionIndex + 1}. {question.prompt}
                    </legend>
                    <div className="mt-3 space-y-2">
                      {question.options.map((option, optionIndex) => {
                        const checked = selected.includes(optionIndex);
                        return (
                          <label
                            key={`${question.id}-${optionIndex}`}
                            className="flex cursor-pointer items-start gap-3 rounded-lg border border-zinc-200 px-3 py-2 text-sm hover:bg-zinc-50"
                          >
                            <input
                              type={
                                question.type === "MULTIPLE"
                                  ? "checkbox"
                                  : "radio"
                              }
                              name={`question-${question.id}`}
                              checked={checked}
                              onChange={() =>
                                toggle(
                                  question.id,
                                  optionIndex,
                                  question.type,
                                )
                              }
                              className="mt-0.5"
                            />
                            <span>{option}</span>
                          </label>
                        );
                      })}
                    </div>
                    {question.type === "MULTIPLE" && (
                      <p className="mt-2 text-xs text-zinc-600">
                        Select all correct answers.
                      </p>
                    )}

                    {questionResult && (
                      <div
                        className={
                          questionResult.correct
                            ? "mt-3 rounded-lg bg-green-50 p-3 text-sm text-green-800"
                            : "mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-800"
                        }
                      >
                        <p className="flex items-center gap-2 font-semibold">
                          {questionResult.correct ? (
                            <CheckCircle2 aria-hidden="true" />
                          ) : (
                            <XCircle aria-hidden="true" />
                          )}
                          {questionResult.correct ? "Correct" : "Incorrect"}
                        </p>
                        {!questionResult.correct && (
                          <p className="mt-1">
                            Correct answer
                            {questionResult.correctAnswers.length === 1
                              ? ""
                              : "s"}
                            :{" "}
                            {questionResult.correctAnswers
                              .map((index) => question.options[index])
                              .filter(Boolean)
                              .join(", ")}
                          </p>
                        )}
                        {questionResult.explanation && (
                          <p className="mt-1">{questionResult.explanation}</p>
                        )}
                      </div>
                    )}
                  </fieldset>
                );
              })}

              {result && (
                <div
                  className={
                    result.passed
                      ? "rounded-xl bg-green-50 p-4 text-green-900"
                      : "rounded-xl bg-amber-50 p-4 text-amber-900"
                  }
                  role="status"
                  aria-live="polite"
                >
                  <p className="font-semibold">
                    {result.passed ? "Quiz passed" : "Keep practicing"} —{" "}
                    {result.score}/{result.total} ({result.percentage}%)
                  </p>
                  <p className="mt-1 text-sm">{message}</p>
                </div>
              )}

              {!result && message && (
                <p role="status" className="text-sm text-red-600">
                  {message}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <Button type="submit" disabled={pending}>
                  {pending ? (
                    <Loader2 className="animate-spin" aria-hidden="true" />
                  ) : (
                    <CheckCircle2 aria-hidden="true" />
                  )}
                  Submit quiz
                </Button>
                {result && (
                  <Button type="button" variant="outline" onClick={reset}>
                    Try again
                  </Button>
                )}
              </div>
            </form>
          )}

          <LessonNavigation navigation={navigation} className="mt-8" />
        </section>
      </main>
    </div>
  );
}
