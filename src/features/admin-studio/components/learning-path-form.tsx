"use client";

import { useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Box from "@mui/material/Box";
import { ChevronDown, ChevronUp, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { upsertLearningPath } from "@/features/admin-studio/actions/upsert-learning-path";

export type LearningPathCourseOption = {
  id: string;
  slug: string;
  title: string;
  isPublished: boolean;
};

type LearningPathFormProps = {
  courses: LearningPathCourseOption[];
  defaultOrderIndex: number;
  path?: {
    id: string;
    slug: string;
    title: string;
    description: string;
    difficulty: string;
    orderIndex: number;
    isPublished: boolean;
    courses: LearningPathCourseOption[];
  };
};

export default function LearningPathForm({
  courses,
  defaultOrderIndex,
  path,
}: LearningPathFormProps) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const fieldId = useId();
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const [selectedCourseIds, setSelectedCourseIds] = useState<string[]>(
    path?.courses.map((course) => course.id) ?? [],
  );
  const [nextCourseId, setNextCourseId] = useState("");

  const courseById = new Map(courses.map((course) => [course.id, course]));
  const selectedCourses = selectedCourseIds
    .map((courseId) => courseById.get(courseId))
    .filter((course): course is LearningPathCourseOption => Boolean(course));
  const availableCourses = courses.filter(
    (course) => !selectedCourseIds.includes(course.id),
  );

  function addCourse() {
    if (!nextCourseId || selectedCourseIds.includes(nextCourseId)) return;
    setSelectedCourseIds((current) => [...current, nextCourseId]);
    setNextCourseId("");
  }

  function removeCourse(courseId: string) {
    setSelectedCourseIds((current) =>
      current.filter((selectedId) => selectedId !== courseId),
    );
  }

  function moveCourse(courseId: string, direction: -1 | 1) {
    setSelectedCourseIds((current) => {
      const index = current.indexOf(courseId);
      const targetIndex = index + direction;
      if (index < 0 || targetIndex < 0 || targetIndex >= current.length) {
        return current;
      }
      const next = [...current];
      [next[index], next[targetIndex]] = [next[targetIndex], next[index]];
      return next;
    });
  }

  async function handleSubmit(formData: FormData) {
    if (selectedCourses.length === 0) {
      const message = "Add at least one course to the learning path.";
      setErrors([message]);
      setMessage(message);
      toast.error(message);
      return;
    }

    setPending(true);
    setErrors([]);
    try {
      const result = await upsertLearningPath(null, formData);
      setMessage(result.message);
      if (result.success) {
        toast.success(result.message);
        if (!path) {
          formRef.current?.reset();
          setSelectedCourseIds([]);
          setNextCourseId("");
        }
        router.refresh();
      } else {
        setErrors(Object.values(result.errors ?? {}).flat());
        toast.error(result.message);
      }
    } catch (error) {
      console.error("Could not save learning path.", error);
      setMessage("Could not save the learning path. Check its slug and try again.");
      toast.error("Could not save the learning path.");
    } finally {
      setPending(false);
    }
  }

  return (
    <Box
      component="form"
      ref={formRef}
      action={handleSubmit}
      sx={{
        display: "grid",
        gap: 2,
        gridTemplateColumns: {
          xs: "minmax(0, 1fr)",
          sm: "repeat(2, minmax(0, 1fr))",
        },
      }}
    >
      {path ? <input type="hidden" name="id" value={path.id} /> : null}
      <input
        type="hidden"
        name="courseIdsJson"
        value={JSON.stringify(selectedCourseIds)}
      />
      <Box>
        <Label htmlFor={`${fieldId}-slug`}>Path slug</Label>
        <Input
          id={`${fieldId}-slug`}
          name="slug"
          required
          defaultValue={path?.slug}
        />
      </Box>
      <Box>
        <Label htmlFor={`${fieldId}-title`}>Path title</Label>
        <Input
          id={`${fieldId}-title`}
          name="title"
          required
          defaultValue={path?.title}
        />
      </Box>
      <Box sx={{ gridColumn: { sm: "1 / -1" } }}>
        <Label htmlFor={`${fieldId}-description`}>Description</Label>
        <Textarea
          id={`${fieldId}-description`}
          name="description"
          required
          defaultValue={path?.description}
        />
      </Box>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          gap: 1.5,
          gridColumn: { sm: "1 / -1" },
        }}
      >
        <Box sx={{ gridColumn: "span 2 / span 2" }}>
          <Label htmlFor={`${fieldId}-difficulty`}>Difficulty</Label>
          <Select
            id={`${fieldId}-difficulty`}
            name="difficulty"
            defaultValue={path?.difficulty ?? "BEGINNER"}
          >
            <option value="BEGINNER">Beginner</option>
            <option value="INTERMEDIATE">Intermediate</option>
            <option value="ADVANCED">Advanced</option>
          </Select>
        </Box>
        <Box>
          <Label htmlFor={`${fieldId}-order`}>Order</Label>
          <Input
            id={`${fieldId}-order`}
            name="orderIndex"
            type="number"
            min={1}
            required
            defaultValue={path?.orderIndex ?? defaultOrderIndex}
          />
        </Box>
      </Box>
      <Box sx={{ gridColumn: { sm: "1 / -1" } }}>
        <Label htmlFor={`${fieldId}-published`}>Visibility</Label>
        <Select
          id={`${fieldId}-published`}
          name="isPublished"
          defaultValue={String(path?.isPublished ?? false)}
        >
          <option value="false">Draft</option>
          <option value="true">Published</option>
        </Select>
      </Box>

      <Box
        sx={{
          gridColumn: { sm: "1 / -1" },
          borderRadius: "8px",
          border: "1px solid",
          borderColor: "divider",
          backgroundColor: "background.default",
          p: 2,
        }}
      >
        <Box
          component="p"
          sx={{
            m: 0,
            fontSize: "0.875rem",
            fontWeight: 600,
            color: "text.primary",
          }}
        >
          Course sequence
        </Box>
        <Box
          component="p"
          sx={{
            m: 0,
            mt: 0.5,
            fontSize: "0.75rem",
            lineHeight: 1.5,
            color: "text.secondary",
          }}
        >
          The learner follows these courses from top to bottom. Only published
          courses are shown on the learner path page.
        </Box>

        {selectedCourses.length > 0 ? (
          <Box
            component="ol"
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 1,
              listStyle: "none",
              m: 0,
              mt: 2,
              p: 0,
            }}
          >
            {selectedCourses.map((course, index) => (
              <Box
                component="li"
                key={course.id}
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: 1,
                  borderRadius: "8px",
                  border: "1px solid",
                  borderColor: "divider",
                  backgroundColor: "background.paper",
                  px: 1.5,
                  py: 1,
                }}
              >
                <Box
                  component="span"
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    width: 24,
                    height: 24,
                    borderRadius: "9999px",
                    backgroundColor: "surfaceMuted",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    color: "text.secondary",
                  }}
                >
                  {index + 1}
                </Box>
                <Box sx={{ minWidth: 0, flex: 1 }}>
                  <Box
                    component="span"
                    sx={{
                      display: "block",
                      fontSize: "0.875rem",
                      fontWeight: 600,
                      color: "text.primary",
                    }}
                  >
                    {course.title}
                  </Box>
                  <Box
                    component="span"
                    sx={{
                      display: "block",
                      fontSize: "0.75rem",
                      color: "text.secondary",
                    }}
                  >
                    {course.slug}
                    {course.isPublished ? "" : " · draft"}
                  </Box>
                </Box>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  aria-label={`Move ${course.title} up`}
                  disabled={index === 0}
                  onClick={() => moveCourse(course.id, -1)}
                >
                  <ChevronUp size={16} aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  aria-label={`Move ${course.title} down`}
                  disabled={index === selectedCourses.length - 1}
                  onClick={() => moveCourse(course.id, 1)}
                >
                  <ChevronDown size={16} aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  aria-label={`Remove ${course.title} from the learning path`}
                  onClick={() => removeCourse(course.id)}
                >
                  <X size={16} aria-hidden="true" />
                </Button>
              </Box>
            ))}
          </Box>
        ) : (
          <Box
            component="p"
            sx={{
              m: 0,
              mt: 2,
              fontSize: "0.875rem",
              color: "text.secondary",
            }}
          >
            No courses selected yet.
          </Box>
        )}

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            gap: 1,
            mt: 2,
          }}
        >
          <Box sx={{ minWidth: 0, flex: "1 1 16rem" }}>
            <Label htmlFor={`${fieldId}-add-course`}>Add a course</Label>
            <Select
              id={`${fieldId}-add-course`}
              value={nextCourseId}
              onChange={(event) => setNextCourseId(event.target.value)}
              disabled={availableCourses.length === 0}
            >
              <option value="">
                {availableCourses.length > 0
                  ? "Choose a course"
                  : "All courses are already selected"}
              </option>
              {availableCourses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.title}
                  {course.isPublished ? "" : " (draft)"}
                </option>
              ))}
            </Select>
          </Box>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={addCourse}
            disabled={!nextCourseId}
          >
            Add course
          </Button>
        </Box>
      </Box>

      {errors.length > 0 ? (
        <Box
          component="ul"
          role="alert"
          sx={{
            m: 0,
            gridColumn: "1 / -1",
            listStyle: "disc",
            pl: "28px",
            pr: 1.5,
            py: 1.5,
            borderRadius: "8px",
            backgroundColor: (theme) => theme.palette.dangerSoft,
            color: "error.main",
            fontSize: "0.875rem",
            lineHeight: "1.25rem",
          }}
        >
          {errors.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </Box>
      ) : null}

      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 1.5,
          gridColumn: "1 / -1",
        }}
      >
        <Button
          type="submit"
          size="sm"
          disabled={pending || selectedCourses.length === 0}
        >
          {pending
            ? "Saving…"
            : path
              ? "Save learning path"
              : "Create learning path"}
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
