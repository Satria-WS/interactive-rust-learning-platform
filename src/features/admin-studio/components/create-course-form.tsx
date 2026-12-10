"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
        <form
          ref={formRef}
          action={handleSubmit}
          className="grid gap-4 sm:grid-cols-2"
        >
          <div>
            <Label htmlFor="course-slug">Slug</Label>
            <Input id="course-slug" name="slug" required />
          </div>
          <div>
            <Label htmlFor="course-title">Title</Label>
            <Input id="course-title" name="title" required />
          </div>
          <div>
            <Label htmlFor="course-description">Description</Label>
            <Input id="course-description" name="description" required />
          </div>
          <div>
            <Label htmlFor="course-difficulty">Difficulty</Label>
            <select
              id="course-difficulty"
              name="difficulty"
              defaultValue="BEGINNER"
              className="h-9 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950"
            >
              <option value="BEGINNER">Beginner</option>
              <option value="INTERMEDIATE">Intermediate</option>
              <option value="ADVANCED">Advanced</option>
            </select>
          </div>
          <div>
            <Label htmlFor="course-published">Visibility</Label>
            <select
              id="course-published"
              name="isPublished"
              defaultValue="false"
              className="h-9 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950"
            >
              <option value="false">Draft</option>
              <option value="true">Published</option>
            </select>
            <p className="mt-1 text-xs text-zinc-500">
              New courses start as drafts. Publish when the outline is ready.
            </p>
          </div>
          <input type="hidden" name="orderIndex" value={orderIndex} />
          {errors.length > 0 ? (
            <ul className="list-disc space-y-1 rounded-lg bg-danger-soft p-3 pl-7 text-sm text-danger sm:col-span-2" role="alert">
              {errors.map((error) => (
                <li key={error}>{error}</li>
              ))}
            </ul>
          ) : null}
          <div className="flex items-center gap-3 sm:col-span-2">
            <Button type="submit" disabled={pending}>
              {pending ? "Creating…" : "Create course"}
            </Button>
            <p role="status" className="text-sm text-zinc-600" aria-live="polite">
              {message}
            </p>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
