"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createModule } from "@/features/admin-studio/actions/create-module";

export default function CreateModuleForm({
  courseId,
  orderIndex,
}: {
  courseId: string;
  orderIndex: number;
}) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(formData: FormData) {
    setPending(true);
    try {
      const result = await createModule(null, formData);
      setMessage(result.message);
      if (result.success) {
        formRef.current?.reset();
        router.refresh();
      }
    } catch (error) {
      console.error("Could not create module.", error);
      setMessage("Could not create the module. Check the details and try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form
      ref={formRef}
      action={handleSubmit}
      className="grid gap-3 rounded-lg border border-dashed border-zinc-300 p-4 sm:grid-cols-2"
    >
      <input type="hidden" name="courseId" value={courseId} />
      <input type="hidden" name="orderIndex" value={orderIndex} />
      <div>
        <Label htmlFor={`module-title-${courseId}`}>New module title</Label>
        <Input id={`module-title-${courseId}`} name="title" required />
      </div>
      <div>
        <Label htmlFor={`module-description-${courseId}`}>Description</Label>
        <Input
          id={`module-description-${courseId}`}
          name="description"
          required
        />
      </div>
      <div className="flex items-center gap-3 sm:col-span-2">
        <Button type="submit" variant="outline" size="sm" disabled={pending}>
          {pending ? "Creating…" : "Create module"}
        </Button>
        <p role="status" className="text-sm text-zinc-600" aria-live="polite">
          {message}
        </p>
      </div>
    </form>
  );
}
