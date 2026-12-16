"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Box from "@mui/material/Box";
import { toast } from "@/components/ui/toast";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { createCourse } from "@/features/admin-studio/actions/create-course";

export default function CreateCourseForm({
  orderIndex,
}: {
  orderIndex: number;
}) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<string[]>([]);

  async function handleSubmit(formData: FormData) {
    setPending(true);
    setErrors([]);
    try {
      const result = await createCourse(null, formData);
      setMessage(result.message);
      if (result.success) {
        formRef.current?.reset();
        toast.success(result.message);
        router.refresh();
      } else {
        setErrors(Object.values(result.errors ?? {}).flat());
        toast.error(result.message);
      }
    } catch (error) {
      console.error("Could not create course.", error);
      setMessage("Could not create the course. Check its slug and try again.");
      toast.error("Could not create the course.");
    } finally {
      setPending(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create course</CardTitle>
      </CardHeader>
      <CardContent>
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
          <Box>
            <Label htmlFor="course-slug">Slug</Label>
            <Input id="course-slug" name="slug" required />
          </Box>
          <Box>
            <Label htmlFor="course-title">Title</Label>
            <Input id="course-title" name="title" required />
          </Box>
          <Box>
            <Label htmlFor="course-description">Description</Label>
            <Input id="course-description" name="description" required />
          </Box>
          <Box>
            <Label htmlFor="course-difficulty">Difficulty</Label>
            <Select
              id="course-difficulty"
              name="difficulty"
              defaultValue="BEGINNER"
            >
              <option value="BEGINNER">Beginner</option>
              <option value="INTERMEDIATE">Intermediate</option>
              <option value="ADVANCED">Advanced</option>
            </Select>
          </Box>
          <Box>
            <Label htmlFor="course-published">Visibility</Label>
            <Select
              id="course-published"
              name="isPublished"
              defaultValue="false"
            >
              <option value="false">Draft</option>
              <option value="true">Published</option>
            </Select>
            <Box
              component="p"
              sx={{
                m: 0,
                mt: 0.5,
                fontSize: "0.75rem",
                lineHeight: "1rem",
                color: "text.secondary",
              }}
            >
              New courses start as drafts. Publish when the outline is ready.
            </Box>
          </Box>
          <input type="hidden" name="orderIndex" value={orderIndex} />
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
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              gridColumn: "1 / -1",
            }}
          >
            <Button type="submit" disabled={pending}>
              {pending ? "Creating…" : "Create course"}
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
      </CardContent>
    </Card>
  );
}
