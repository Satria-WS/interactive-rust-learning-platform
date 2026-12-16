"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Box from "@mui/material/Box";
import Checkbox from "@mui/material/Checkbox";
import Radio from "@mui/material/Radio";
import Typography from "@mui/material/Typography";
import { CheckCircle2, Loader2, RotateCcw, XCircle } from "lucide-react";

import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { LessonTypeBadge } from "@/components/ui/lesson-type-badge";
import MarkdownContent from "@/components/markdown-content";
import { toast } from "@/components/ui/toast";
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

function SpinnerIcon() {
  return (
    <Box
      component="span"
      aria-hidden="true"
      sx={{ display: "inline-flex", animation: "spin 1s linear infinite" }}
    >
      <Loader2 size={16} aria-hidden="true" />
    </Box>
  );
}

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
    <Box sx={{ display: "flex", height: "100%", minHeight: 0, flexDirection: "column" }}>
      <LessonPageHeader
        courseTitle={lesson.courseTitle}
        moduleTitle={lesson.moduleTitle}
        title={lesson.title}
        navigation={navigation}
      />
      <Box sx={{ minHeight: 0, flex: 1, overflowY: "auto" }}>
        <Box sx={{ mx: "auto", width: "100%", maxWidth: "48rem", px: { xs: 2, sm: 3 }, py: 4 }}>
          <Box
            component="section"
            sx={{
              borderRadius: "0.75rem",
              border: "1px solid",
              borderColor: "divider",
              bgcolor: "background.paper",
              p: { xs: 3, sm: 4 },
              boxShadow: 1,
              boxSizing: "border-box",
            }}
          >
            <Box
              sx={{
                mb: 3,
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 1.5,
              }}
            >
              <LessonTypeBadge type="QUIZ" />
              <Typography
                component="span"
                sx={{
                  fontSize: "0.875rem",
                  lineHeight: "1.25rem",
                  color: "text.secondary",
                }}
              >
                {questions.length} questions · {lesson.estimatedMinutes} min ·{" "}
                {lesson.xpReward} XP · pass at {lesson.quizPassingScore}%
              </Typography>
            </Box>

            <MarkdownContent content={lesson.contentMarkdown} />

            {previewMode ? (
              <Box sx={{ mt: 3 }}>
                <Alert variant="warning" title="Admin preview">
                  This quiz is read-only until its course is published. Answers are
                  disabled and submissions are not recorded.
                </Alert>
              </Box>
            ) : null}

            {lesson.hints.length > 0 ? (
              <Box sx={{ mt: 3 }}>
                <HintDrawer hints={lesson.hints} lessonSlug={lesson.slug} />
              </Box>
            ) : null}

            {completed && !result ? (
              <Box sx={{ mt: 3 }}>
                <Alert variant="success" title="Quiz already passed">
                  {lesson.lastAttempt
                    ? `Last attempt: ${lesson.lastAttempt.score}/${lesson.lastAttempt.total}. Retaking it is practice only and will not award XP again.`
                    : "You already passed this quiz. Retaking it is practice only and will not award XP again."}
                </Alert>
              </Box>
            ) : null}

            {lesson.attemptsCount > 0 ? (
              <Typography
                component="p"
                sx={{
                  mt: 2,
                  fontSize: "0.75rem",
                  lineHeight: "1rem",
                  color: "text.secondary",
                }}
              >
                {lesson.attemptsCount} previous attempt
                {lesson.attemptsCount === 1 ? "" : "s"}
              </Typography>
            ) : null}

            {questions.length === 0 ? (
              <Box sx={{ mt: 4 }}>
                <Alert variant="warning" title="Quiz not ready">
                  This quiz has no questions yet. Check back soon.
                </Alert>
              </Box>
            ) : (
              <Box
                component="form"
                onSubmit={handleSubmit}
                sx={{ mt: 4, display: "flex", flexDirection: "column", gap: 3 }}
              >
                {questions.map((question, questionIndex) => {
                  const selected = answers[question.id] ?? [];
                  const questionResult = resultByQuestion.get(question.id);

                  return (
                    <Box
                      component="fieldset"
                      key={question.id}
                      sx={{
                        m: 0,
                        borderRadius: "0.75rem",
                        border: "1px solid",
                        borderColor: "divider",
                        p: 2,
                      }}
                    >
                      <Box
                        component="legend"
                        sx={{
                          px: 0.5,
                          fontSize: "0.875rem",
                          lineHeight: "1.25rem",
                          fontWeight: 600,
                          color: "text.primary",
                        }}
                      >
                        {questionIndex + 1}. {question.prompt}
                      </Box>
                      <Box
                        sx={{
                          mt: 1.5,
                          display: "flex",
                          flexDirection: "column",
                          gap: 1,
                        }}
                      >
                        {question.options.map((option, optionIndex) => {
                          const checked = selected.includes(optionIndex);
                          return (
                            <Box
                              component="label"
                              key={`${question.id}-${optionIndex}`}
                              sx={{
                                display: "flex",
                                cursor: "pointer",
                                alignItems: "flex-start",
                                gap: 1.5,
                                borderRadius: "0.5rem",
                                border: "1px solid",
                                borderColor: "divider",
                                px: 1.5,
                                py: 1,
                                fontSize: "0.875rem",
                                lineHeight: "1.25rem",
                                transition: "background-color 150ms",
                                "&:hover": { bgcolor: "surfaceMuted" },
                                "&:focus-within": {
                                  outline: "2px solid",
                                  outlineColor: "primary.main",
                                  outlineOffset: 2,
                                },
                              }}
                            >
                              {question.type === "MULTIPLE" ? (
                                <Checkbox
                                  size="small"
                                  name={`question-${question.id}`}
                                  value={optionIndex}
                                  checked={checked}
                                  disabled={previewMode}
                                  onChange={() =>
                                    toggle(
                                      question.id,
                                      optionIndex,
                                      question.type,
                                    )
                                  }
                                  sx={{ mt: -0.5, p: 0.5 }}
                                />
                              ) : (
                                <Radio
                                  size="small"
                                  name={`question-${question.id}`}
                                  value={optionIndex}
                                  checked={checked}
                                  disabled={previewMode}
                                  onChange={() =>
                                    toggle(
                                      question.id,
                                      optionIndex,
                                      question.type,
                                    )
                                  }
                                  sx={{ mt: -0.5, p: 0.5 }}
                                />
                              )}
                              <Box component="span" sx={{ py: 0.25 }}>
                                {option}
                              </Box>
                            </Box>
                          );
                        })}
                      </Box>
                      {question.type === "MULTIPLE" ? (
                        <Typography
                          component="p"
                          sx={{
                            mt: 1,
                            fontSize: "0.75rem",
                            lineHeight: "1rem",
                            color: "text.secondary",
                          }}
                        >
                          Select all correct answers.
                        </Typography>
                      ) : null}

                      {questionResult ? (
                        <Box
                          role="status"
                          sx={{
                            mt: 1.5,
                            borderRadius: "0.5rem",
                            p: 1.5,
                            fontSize: "0.875rem",
                            lineHeight: "1.25rem",
                            ...(questionResult.correct
                              ? { bgcolor: "successSoft", color: "success.main" }
                              : { bgcolor: "dangerSoft", color: "error.main" }),
                          }}
                        >
                          <Typography
                            component="p"
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 1,
                              fontWeight: 600,
                            }}
                          >
                            {questionResult.correct ? (
                              <CheckCircle2 size={16} aria-hidden="true" />
                            ) : (
                              <XCircle size={16} aria-hidden="true" />
                            )}
                            {questionResult.correct ? "Correct" : "Incorrect"}
                          </Typography>
                          {!questionResult.correct ? (
                            <Typography component="p" sx={{ mt: 0.5 }}>
                              Correct answer
                              {questionResult.correctAnswers.length === 1
                                ? ""
                                : "s"}
                              :{" "}
                              {questionResult.correctAnswers
                                .map((index) => question.options[index])
                                .filter(Boolean)
                                .join(", ")}
                            </Typography>
                          ) : null}
                          {questionResult.explanation ? (
                            <Typography component="p" sx={{ mt: 0.5 }}>
                              {questionResult.explanation}
                            </Typography>
                          ) : null}
                        </Box>
                      ) : null}
                    </Box>
                  );
                })}

                {result ? (
                  <Box
                    role="status"
                    aria-live="polite"
                    sx={{
                      borderRadius: "0.75rem",
                      p: 2,
                      ...(result.passed
                        ? { bgcolor: "successSoft", color: "success.main" }
                        : { bgcolor: "warningSoft", color: "warning.main" }),
                    }}
                  >
                    <Typography component="p" sx={{ fontWeight: 600 }}>
                      {result.passed ? "Quiz passed" : "Keep practicing"} —{" "}
                      {result.score}/{result.total} ({result.percentage}%)
                    </Typography>
                    <Typography
                      component="p"
                      sx={{ mt: 0.5, fontSize: "0.875rem", lineHeight: "1.25rem" }}
                    >
                      {message}
                    </Typography>
                    {answersChanged ? (
                      <Typography
                        component="p"
                        sx={{
                          mt: 1,
                          fontSize: "0.75rem",
                          lineHeight: "1rem",
                          fontWeight: 500,
                        }}
                      >
                        Answers changed — submit again to update your score.
                      </Typography>
                    ) : null}
                  </Box>
                ) : null}

                {!result && message ? (
                  <Typography
                    component="p"
                    role="status"
                    sx={{
                      fontSize: "0.875rem",
                      lineHeight: "1.25rem",
                      color: "error.main",
                    }}
                  >
                    {message}
                  </Typography>
                ) : null}

                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    gap: 1.5,
                  }}
                >
                  <Button
                    type="submit"
                    disabled={pending || !allAnswered || previewMode}
                    aria-busy={pending}
                  >
                    {pending ? (
                      <SpinnerIcon />
                    ) : (
                      <CheckCircle2 size={16} aria-hidden="true" />
                    )}
                    {pending ? "Checking…" : "Submit quiz"}
                  </Button>
                  {!allAnswered && !previewMode ? (
                    <Box
                      component="span"
                      sx={{
                        fontSize: "0.875rem",
                        lineHeight: "1.25rem",
                        color: "text.secondary",
                      }}
                    >
                      Answered {answeredCount}/{questions.length}
                    </Box>
                  ) : null}
                  {result && !previewMode ? (
                    <Button type="button" variant="outline" onClick={reset}>
                      <RotateCcw size={16} aria-hidden="true" />
                      Try again
                    </Button>
                  ) : null}
                </Box>
              </Box>
            )}

            <Box
              sx={{
                mt: 4,
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 1.5,
                borderTop: "1px solid",
                borderColor: "divider",
                pt: 2.5,
              }}
            >
              <Typography
                component="p"
                sx={{
                  fontSize: "0.875rem",
                  lineHeight: "1.25rem",
                  color: "text.secondary",
                }}
              >
                {completed
                  ? "Passed. Retakes are practice only."
                  : `Pass at ${lesson.quizPassingScore}% to earn ${lesson.xpReward} XP.`}
              </Typography>
              <LessonNavigation navigation={navigation} />
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
