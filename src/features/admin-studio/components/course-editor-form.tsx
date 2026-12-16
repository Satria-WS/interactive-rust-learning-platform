"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Box from "@mui/material/Box";
import { toast } from "@/components/ui/toast";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { updateCourse } from "@/features/admin-studio/actions/update-course";

export default function CourseEditorForm({
  course,
}: {
  course: {
    id: string;
    slug: string;
    title: string;
    description: string;
    difficulty: string;
    orderIndex: number;
    isPublished: boolean;
  };
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<string[]>([]);

  async function handleSubmit(formData: FormData) {
    setPending(true);
    setErrors([]);
    try {
      const result = await updateCourse(null, formData);
      setMessage(result.message);
      if (result.success) {
        toast.success(result.message);
        router.refresh();
      } else {
        setErrors(Object.values(result.errors ?? {}).flat());
        toast.error(result.message);
      }
    } catch (error) {
      console.error("Could not update course.", error);
      setMessage("Could not update the course. Check its slug and try again.");
      toast.error("Could not update the course.");
    } finally {
      setPending(false);
    }
  }

  return (
    <Box
      component="form"
      action={handleSubmit}
      sx={{
        display: "grid",
        gap: 1.5,
        borderRadius: "8px",
        backgroundColor: "background.default",
        p: 2,
        gridTemplateColumns: {
          xs: "minmax(0, 1fr)",
          sm: "repeat(2, minmax(0, 1fr))",
        },
      }}
    >
      <input type="hidden" name="id" value={course.id} />
      <Box>
        <Label htmlFor={`course-edit-slug-${course.id}`}>Course slug</Label>
        <Input
          id={`course-edit-slug-${course.id}`}
          name="slug"
          required
          defaultValue={course.slug}
        />
      </Box>
      <Box>
        <Label htmlFor={`course-edit-title-${course.id}`}>Course title</Label>
        <Input
          id={`course-edit-title-${course.id}`}
          name="title"
          required
          defaultValue={course.title}
        />
      </Box>
      <Box>
        <Label htmlFor={`course-edit-description-${course.id}`}>Description</Label>
        <Input
          id={`course-edit-description-${course.id}`}
          name="description"
          required
          defaultValue={course.description}
        />
      </Box>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          gap: 1.5,
        }}
      >
        <Box sx={{ gridColumn: "span 2 / span 2" }}>
          <Label htmlFor={`course-edit-difficulty-${course.id}`}>Difficulty</Label>
          <Select
            id={`course-edit-difficulty-${course.id}`}
            name="difficulty"
            defaultValue={course.difficulty}
          >
            <option value="BEGINNER">Beginner</option>
            <option value="INTERMEDIATE">Intermediate</option>
            <option value="ADVANCED">Advanced</option>
          </Select>
        </Box>
        <Box>
          <Label htmlFor={`course-edit-order-${course.id}`}>Order</Label>
          <Input
            id={`course-edit-order-${course.id}`}
            name="orderIndex"
            type="number"
            min={1}
            required
            defaultValue={course.orderIndex}
          />
        </Box>
      </Box>
      <Box sx={{ gridColumn: { sm: "1 / -1" } }}>
        <Label htmlFor={`course-edit-published-${course.id}`}>Visibility</Label>
        <Select
          id={`course-edit-published-${course.id}`}
          name="isPublished"
          defaultValue={String(course.isPublished)}
        >
          <option value="true">Published</option>
          <option value="false">Draft</option>
        </Select>
      </Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          gridColumn: { sm: "1 / -1" },
        }}
      >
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
        <Button type="submit" size="sm" variant="outline" disabled={pending}>
          {pending ? "Saving…" : "Update course"}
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
