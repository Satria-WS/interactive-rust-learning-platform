"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { updateModule } from "@/features/admin-studio/actions/update-module";

export default function ModuleEditorForm({
  module,
}: {
  module: {
    id: string;
    title: string;
    description: string;
    orderIndex: number;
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
      const result = await updateModule(null, formData);
      setMessage(result.message);
      if (result.success) {
        toast.success(result.message);
        router.refresh();
      } else {
        setErrors(Object.values(result.errors ?? {}).flat());
        toast.error(result.message);
      }
    } catch (error) {
      console.error("Could not update module.", error);
      setMessage("Could not update the module. Check the details and try again.");
      toast.error("Could not update the module.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form
      action={handleSubmit}
      className="grid gap-3 rounded-lg bg-zinc-50 p-3 sm:grid-cols-2"
    >
      <input type="hidden" name="id" value={module.id} />
      <div>
        <Label htmlFor={`module-edit-title-${module.id}`}>Module title</Label>
        <Input
          id={`module-edit-title-${module.id}`}
          name="title"
          required
          defaultValue={module.title}
        />
      </div>
      <div>
        <Label htmlFor={`module-edit-description-${module.id}`}>Description</Label>
        <Input
          id={`module-edit-description-${module.id}`}
          name="description"
          required
          defaultValue={module.description}
        />
      </div>
      {errors.length > 0 ? (
        <ul className="list-disc space-y-1 rounded-lg bg-danger-soft p-3 pl-7 text-sm text-danger sm:col-span-2" role="alert">
          {errors.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </ul>
      ) : null}
      <div className="flex flex-wrap items-end gap-3">
        <div>
          <Label htmlFor={`module-edit-order-${module.id}`}>Order</Label>
          <Input
            id={`module-edit-order-${module.id}`}
            name="orderIndex"
            type="number"
            min={1}
            required
            defaultValue={module.orderIndex}
          />
        </div>
        <Button type="submit" size="sm" variant="outline" disabled={pending}>
          {pending ? "Saving…" : "Update module"}
        </Button>
        <p role="status" className="text-sm text-muted-foreground" aria-live="polite">
          {message}
        </p>
      </div>
    </form>
  );
}
