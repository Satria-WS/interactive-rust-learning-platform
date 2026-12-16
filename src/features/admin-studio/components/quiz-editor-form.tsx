"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Box from "@mui/material/Box";
import Checkbox from "@mui/material/Checkbox";
import Radio from "@mui/material/Radio";
import { ArrowDown, ArrowUp, Loader2, Plus, Trash2 } from "lucide-react";
import { toast } from "@/components/ui/toast";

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
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
        borderRadius: "8px",
        border: "1px dashed",
        borderColor: "divider",
        p: 2,
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1,
        }}
      >
        <Box>
          <Label>Quiz questions</Label>
          <Box
            component="p"
            sx={{
              m: 0,
              fontSize: "0.75rem",
              lineHeight: "1rem",
              color: "text.secondary",
            }}
          >
            {draft.length} question{draft.length === 1 ? "" : "s"} · saved as soon
            as you submit
          </Box>
        </Box>
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => setDraft((current) => [...current, emptyQuestion()])}
        >
          <Plus size={16} aria-hidden="true" />
          Add question
        </Button>
      </Box>

      {draft.length === 0 ? (
        <Box
          component="p"
          sx={{
            m: 0,
            borderRadius: "8px",
            border: "1px dashed",
            borderColor: "divider",
            p: 2,
            fontSize: "0.875rem",
            lineHeight: "1.25rem",
            color: "text.secondary",
          }}
        >
          This quiz has no questions yet. Add the first one above.
        </Box>
      ) : null}

      <Box
        component="ol"
        sx={{
          m: 0,
          p: 0,
          listStyle: "none",
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        {draft.map((question, questionIndex) => (
          <Box
            component="li"
            key={questionIndex}
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 1.5,
              borderRadius: "8px",
              border: "1px solid",
              borderColor: "divider",
              backgroundColor: "background.paper",
              p: 2,
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "flex-start",
                justifyContent: "space-between",
                gap: 1,
              }}
            >
              <Box
                component="span"
                sx={{
                  fontSize: "0.75rem",
                  lineHeight: "1rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.025em",
                  color: "text.secondary",
                }}
              >
                Question {questionIndex + 1}
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  aria-label="Move question up"
                  disabled={questionIndex === 0}
                  onClick={() => moveQuestion(questionIndex, -1)}
                >
                  <ArrowUp size={16} aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  aria-label="Move question down"
                  disabled={questionIndex === draft.length - 1}
                  onClick={() => moveQuestion(questionIndex, 1)}
                >
                  <ArrowDown size={16} aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  sx={{
                    color: "error.main",
                    "&:hover": {
                      backgroundColor: (theme) => theme.palette.dangerSoft,
                    },
                  }}
                  aria-label="Delete question"
                  onClick={() =>
                    setDraft((current) =>
                      current.filter((_, index) => index !== questionIndex),
                    )
                  }
                >
                  <Trash2 size={16} aria-hidden="true" />
                </Button>
              </Box>
            </Box>

            <Box
              sx={{
                display: "grid",
                gap: 1.5,
                gridTemplateColumns: {
                  xs: "minmax(0, 1fr)",
                  sm: "minmax(0, 1fr) 10rem",
                },
              }}
            >
              <Box>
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
              </Box>
              <Box>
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
              </Box>
            </Box>

            <Box
              component="fieldset"
              sx={{
                m: 0,
                p: 0,
                border: 0,
                display: "flex",
                flexDirection: "column",
                gap: 1,
              }}
            >
              <Box
                component="legend"
                sx={{
                  p: 0,
                  fontSize: "0.875rem",
                  lineHeight: "1.25rem",
                  fontWeight: 500,
                  color: "text.primary",
                }}
              >
                Options and correct answer
              </Box>
              {question.options.map((option, optionIndex) => (
                <Box
                  key={optionIndex}
                  sx={{ display: "flex", alignItems: "center", gap: 1 }}
                >
                  {question.type === "MULTIPLE" ? (
                    <Checkbox
                      size="small"
                      name={`quiz-correct-${questionIndex}`}
                      checked={question.correct.includes(optionIndex)}
                      onChange={() => toggleCorrect(questionIndex, optionIndex)}
                      slotProps={{
                        input: {
                          "aria-label": `Mark option ${optionIndex + 1} correct`,
                        },
                      }}
                    />
                  ) : (
                    <Radio
                      size="small"
                      name={`quiz-correct-${questionIndex}`}
                      checked={question.correct.includes(optionIndex)}
                      onChange={() => toggleCorrect(questionIndex, optionIndex)}
                      slotProps={{
                        input: {
                          "aria-label": `Mark option ${optionIndex + 1} correct`,
                        },
                      }}
                    />
                  )}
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
                    <Trash2 size={16} aria-hidden="true" />
                  </Button>
                </Box>
              ))}
              <Box>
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
                  <Plus size={16} aria-hidden="true" />
                  Add option
                </Button>
              </Box>
            </Box>

            <Box>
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
            </Box>
          </Box>
        ))}
      </Box>

      {errors.length > 0 ? (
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
          {errors.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </Box>
      ) : null}

      <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1.5 }}>
        <Button type="submit" size="sm" variant="outline" disabled={pending} aria-busy={pending}>
          {pending ? (
            <Box
              component="span"
              aria-hidden="true"
              sx={{
                display: "inline-flex",
                animation: "spin 1s linear infinite",
              }}
            >
              <Loader2 size={16} aria-hidden="true" />
            </Box>
          ) : null}
          {pending ? "Saving…" : "Save quiz questions"}
        </Button>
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
  );
}
