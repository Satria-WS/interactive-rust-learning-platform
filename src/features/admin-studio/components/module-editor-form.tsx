"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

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

  async function handleSubmit(formData: FormData) {
    setPending(true);
    try {
      const result = await updateModule(null, formData);
      setMessage(result.message);
      if (result.success) router.refresh();
    } catch (error) {
      console.error("Could not update module.", error);
      setMessage("Could not update the module. Check the details and try again.");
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
      <div className="flex items-end gap-3">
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
        <p role="status" className="text-sm text-zinc-600" aria-live="polite">
          {message}
        </p>
      </div>
    </form>
  );
}
