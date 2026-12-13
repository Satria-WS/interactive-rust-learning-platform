"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Loader2, RotateCcw, XCircle } from "lucide-react";
import { toast } from "sonner";

import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { LessonTypeBadge } from "@/components/ui/lesson-type-badge";
import MarkdownContent from "@/components/markdown-content";
import { submitQuizAttempt } from "@/features/workspace/actions/submit-quiz-attempt";
import HintDrawer from "@/features/workspace/components/hint-drawer";
import LessonNavigation from "@/features/workspace/components/lesson-navigation";
import LessonPageHeader from "@/features/workspace/components/lesson-page-header";
import type { LessonNavigation as LessonNavigationData } from "@/types/lesson-navigation";
import type { QuizQuestionView } from "@/types/quiz";
import type {
  QuizAttemptSummary,
  QuizSubmissionResult,
} from "@/features/workspace/types/workspace.types";

type Answers = Record<string, number[]>;

export default function QuizLesson({
  lesson,
  questions,
  navigation,
  previewMode = false,
}: {
  lesson: {
    slug: string;
    title: string;
    courseTitle: string;
    moduleTitle: string;
    contentMarkdown: string;
    hints: string[];
    xpReward: number;
    estimatedMinutes: number;
    quizPassingScore: number;
    status: string | null;
    attemptsCount: number;
    lastAttempt: QuizAttemptSummary | null;
  };
  questions: QuizQuestionView[];
  navigation: LessonNavigationData;
  previewMode?: boolean;
}) {
  const router = useRouter();
  const [answers, setAnswers] = useState<Answers>({});
  const [result, setResult] = useState<QuizSubmissionResult | null>(null);
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();
  const [completed, setCompleted] = useState(lesson.status === "COMPLETED");
  const [answersChanged, setAnswersChanged] = useState(false);

  const answeredCount = questions.filter(
    (question) => (answers[question.id]?.length ?? 0) > 0,
  ).length;
  const allAnswered = questions.length > 0 && answeredCount === questions.length;

  function toggle(
    questionId: string,
    index: number,
    type: QuizQuestionView["type"],
  ) {
    setMessage("");
    if (result) setAnswersChanged(true);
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
    if (previewMode) return;
    if (questions.length === 0 || !allAnswered) {
      toast.error("Answer every question before submitting.");
      return;
    }

    const formData = new FormData();
    formData.set("lessonSlug", lesson.slug);
    formData.set("answersJson", JSON.stringify(answers));

    startTransition(async () => {
      const response = await submitQuizAttempt(null, formData);
      setMessage(response.message);
      setResult(response.data ?? null);
      setAnswersChanged(false);
      if (response.data?.passed) {
        setCompleted(true);
        toast.success(response.message);
        router.refresh();
      } else if (response.data) {
        toast.error(response.message);
      }
    });
  }

  function reset() {
    setAnswers({});
    setResult(null);
    setMessage("");
    setAnswersChanged(false);
  }

  const resultByQuestion = new Map(
    result?.results.map((item) => [item.questionId, item]) ?? [],
  );

  return (
    <div className="flex h-full min-h-0 flex-col">
      <LessonPageHeader
        courseTitle={lesson.courseTitle}
        moduleTitle={lesson.moduleTitle}
        title={lesson.title}
        navigation={navigation}
      />
      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
          <section className="rounded-xl border border-border bg-surface p-6 shadow-sm sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <LessonTypeBadge type="QUIZ" />
              <span className="text-sm text-muted-foreground">
                {questions.length} questions · {lesson.estimatedMinutes} min ·{" "}
                {lesson.xpReward} XP · pass at {lesson.quizPassingScore}%
              </span>
            </div>

            <MarkdownContent content={lesson.contentMarkdown} />

            {previewMode ? (
              <Alert variant="warning" className="mt-6" title="Admin preview">
                This quiz is read-only until its course is published. Answers are
                disabled and submissions are not recorded.
              </Alert>
            ) : null}

            {lesson.hints.length > 0 ? (
              <div className="mt-6">
                <HintDrawer hints={lesson.hints} lessonSlug={lesson.slug} />
              </div>
            ) : null}

            {completed && !result ? (
              <Alert variant="success" className="mt-6" title="Quiz already passed">
                {lesson.lastAttempt
                  ? `Last attempt: ${lesson.lastAttempt.score}/${lesson.lastAttempt.total}. Retaking it is practice only and will not award XP again.`
                  : "You already passed this quiz. Retaking it is practice only and will not award XP again."}
              </Alert>
            ) : null}

            {lesson.attemptsCount > 0 ? (
              <p className="mt-4 text-xs text-muted-foreground">
                {lesson.attemptsCount} previous attempt
                {lesson.attemptsCount === 1 ? "" : "s"}
              </p>
            ) : null}

            {questions.length === 0 ? (
              <Alert variant="warning" className="mt-8" title="Quiz not ready">
                This quiz has no questions yet. Check back soon.
              </Alert>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                {questions.map((question, questionIndex) => {
                  const selected = answers[question.id] ?? [];
                  const questionResult = resultByQuestion.get(question.id);

                  return (
                    <fieldset
                      key={question.id}
                      className="rounded-xl border border-border p-4"
                    >
                      <legend className="px-1 text-sm font-semibold text-foreground">
                        {questionIndex + 1}. {question.prompt}
                      </legend>
                      <div className="mt-3 space-y-2">
                        {question.options.map((option, optionIndex) => {
                          const checked = selected.includes(optionIndex);
                          return (
                            <label
                              key={`${question.id}-${optionIndex}`}
                              className="flex cursor-pointer items-start gap-3 rounded-lg border border-border px-3 py-2 text-sm transition-colors hover:bg-surface-muted focus-within:ring-2 focus-within:ring-ring"
                            >
                              <input
                                type={
                                  question.type === "MULTIPLE"
                                    ? "checkbox"
                                    : "radio"
                                }
                                name={`question-${question.id}`}
                                checked={checked}
                                disabled={previewMode}
                                onChange={() =>
                                  toggle(
                                    question.id,
                                    optionIndex,
                                    question.type,
                                  )
                                }
                                className="mt-0.5 accent-brand"
                              />
                              <span>{option}</span>
                            </label>
                          );
                        })}
                      </div>
                      {question.type === "MULTIPLE" ? (
                        <p className="mt-2 text-xs text-muted-foreground">
                          Select all correct answers.
                        </p>
                      ) : null}

                      {questionResult ? (
                        <div
                          role="status"
                          className={
                            questionResult.correct
                              ? "mt-3 rounded-lg bg-success-soft p-3 text-sm text-success"
                              : "mt-3 rounded-lg bg-danger-soft p-3 text-sm text-danger"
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
                          {!questionResult.correct ? (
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
                          ) : null}
                          {questionResult.explanation ? (
                            <p className="mt-1">{questionResult.explanation}</p>
                          ) : null}
                        </div>
                      ) : null}
                    </fieldset>
                  );
                })}

                {result ? (
                  <div
                    className={
                      result.passed
                        ? "rounded-xl bg-success-soft p-4 text-success"
                        : "rounded-xl bg-warning-soft p-4 text-warning"
                    }
                    role="status"
                    aria-live="polite"
                  >
                    <p className="font-semibold">
                      {result.passed ? "Quiz passed" : "Keep practicing"} —{" "}
                      {result.score}/{result.total} ({result.percentage}%)
                    </p>
                    <p className="mt-1 text-sm">{message}</p>
                    {answersChanged ? (
                      <p className="mt-2 text-xs font-medium">
                        Answers changed — submit again to update your score.
                      </p>
                    ) : null}
                  </div>
                ) : null}

                {!result && message ? (
                  <p role="status" className="text-sm text-danger">
                    {message}
                  </p>
                ) : null}

                <div className="flex flex-wrap items-center gap-3">
                  <Button
                    type="submit"
                    disabled={pending || !allAnswered || previewMode}
                    aria-busy={pending}
                  >
                    {pending ? (
                      <Loader2 className="animate-spin" aria-hidden="true" />
                    ) : (
                      <CheckCircle2 aria-hidden="true" />
                    )}
                    {pending ? "Checking…" : "Submit quiz"}
                  </Button>
                  {!allAnswered && !previewMode ? (
                    <span className="text-sm text-muted-foreground">
                      Answered {answeredCount}/{questions.length}
                    </span>
                  ) : null}
                  {result && !previewMode ? (
                    <Button type="button" variant="outline" onClick={reset}>
                      <RotateCcw aria-hidden="true" />
                      Try again
                    </Button>
                  ) : null}
                </div>
              </form>
            )}

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
              <p className="text-sm text-muted-foreground">
                {completed
                  ? "Passed. Retakes are practice only."
                  : `Pass at ${lesson.quizPassingScore}% to earn ${lesson.xpReward} XP.`}
              </p>
              <LessonNavigation navigation={navigation} />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
