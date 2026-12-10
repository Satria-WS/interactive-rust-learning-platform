"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
    <form
      action={handleSubmit}
      className="grid gap-3 rounded-lg bg-zinc-50 p-4 sm:grid-cols-2"
    >
      <input type="hidden" name="id" value={course.id} />
      <div>
        <Label htmlFor={`course-edit-slug-${course.id}`}>Course slug</Label>
        <Input
          id={`course-edit-slug-${course.id}`}
          name="slug"
          required
          defaultValue={course.slug}
        />
      </div>
      <div>
        <Label htmlFor={`course-edit-title-${course.id}`}>Course title</Label>
        <Input
          id={`course-edit-title-${course.id}`}
          name="title"
          required
          defaultValue={course.title}
        />
      </div>
      <div>
        <Label htmlFor={`course-edit-description-${course.id}`}>Description</Label>
        <Input
          id={`course-edit-description-${course.id}`}
          name="description"
          required
          defaultValue={course.description}
        />
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div className="col-span-2">
          <Label htmlFor={`course-edit-difficulty-${course.id}`}>Difficulty</Label>
          <select
            id={`course-edit-difficulty-${course.id}`}
            name="difficulty"
            defaultValue={course.difficulty}
            className="h-9 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950"
          >
            <option value="BEGINNER">Beginner</option>
            <option value="INTERMEDIATE">Intermediate</option>
            <option value="ADVANCED">Advanced</option>
          </select>
        </div>
        <div>
          <Label htmlFor={`course-edit-order-${course.id}`}>Order</Label>
          <Input
            id={`course-edit-order-${course.id}`}
            name="orderIndex"
            type="number"
            min={1}
            required
            defaultValue={course.orderIndex}
          />
        </div>
      </div>
      <div className="sm:col-span-2">
        <Label htmlFor={`course-edit-published-${course.id}`}>Visibility</Label>
        <select
          id={`course-edit-published-${course.id}`}
          name="isPublished"
          defaultValue={String(course.isPublished)}
          className="h-9 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950"
        >
          <option value="true">Published</option>
          <option value="false">Draft</option>
        </select>
      </div>
      <div className="flex items-center gap-3 sm:col-span-2">
        {errors.length > 0 ? (
          <ul className="list-disc space-y-1 rounded-lg bg-danger-soft p-3 pl-7 text-sm text-danger" role="alert">
            {errors.map((error) => (
              <li key={error}>{error}</li>
            ))}
          </ul>
        ) : null}
        <Button type="submit" size="sm" variant="outline" disabled={pending}>
          {pending ? "Saving…" : "Update course"}
        </Button>
        <p role="status" className="text-sm text-zinc-600" aria-live="polite">
          {message}
        </p>
      </div>
    </form>
  );
}
