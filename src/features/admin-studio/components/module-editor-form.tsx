"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Box from "@mui/material/Box";
import { toast } from "@/components/ui/toast";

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
    <Box
      component="form"
      action={handleSubmit}
      sx={{
        display: "grid",
        gap: 1.5,
        borderRadius: "8px",
        backgroundColor: "background.default",
        p: 1.5,
        gridTemplateColumns: {
          xs: "minmax(0, 1fr)",
          sm: "repeat(2, minmax(0, 1fr))",
        },
      }}
    >
      <input type="hidden" name="id" value={module.id} />
      <Box>
        <Label htmlFor={`module-edit-title-${module.id}`}>Module title</Label>
        <Input
          id={`module-edit-title-${module.id}`}
          name="title"
          required
          defaultValue={module.title}
        />
      </Box>
      <Box>
        <Label htmlFor={`module-edit-description-${module.id}`}>Description</Label>
        <Input
          id={`module-edit-description-${module.id}`}
          name="description"
          required
          defaultValue={module.description}
        />
      </Box>
      {errors.length > 0 ? (
        <Box
          component="ul"
          role="alert"
          sx={{
            m: 0,
            gridColumn: { sm: "1 / -1" },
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
          flexWrap: "wrap",
          alignItems: "flex-end",
          gap: 1.5,
        }}
      >
        <Box>
          <Label htmlFor={`module-edit-order-${module.id}`}>Order</Label>
          <Input
            id={`module-edit-order-${module.id}`}
            name="orderIndex"
            type="number"
            min={1}
            required
            defaultValue={module.orderIndex}
          />
        </Box>
        <Button type="submit" size="sm" variant="outline" disabled={pending}>
          {pending ? "Saving…" : "Update module"}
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
