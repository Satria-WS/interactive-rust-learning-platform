"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Box from "@mui/material/Box";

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
    <Box
      component="form"
      ref={formRef}
      action={handleSubmit}
      sx={{
        display: "grid",
        gap: 1.5,
        borderRadius: "8px",
        border: "1px dashed",
        borderColor: "divider",
        p: 2,
        gridTemplateColumns: {
          xs: "minmax(0, 1fr)",
          sm: "repeat(2, minmax(0, 1fr))",
        },
      }}
    >
      <input type="hidden" name="courseId" value={courseId} />
      <input type="hidden" name="orderIndex" value={orderIndex} />
      <Box>
        <Label htmlFor={`module-title-${courseId}`}>New module title</Label>
        <Input id={`module-title-${courseId}`} name="title" required />
      </Box>
      <Box>
        <Label htmlFor={`module-description-${courseId}`}>Description</Label>
        <Input
          id={`module-description-${courseId}`}
          name="description"
          required
        />
      </Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          gridColumn: { sm: "1 / -1" },
        }}
      >
        <Button type="submit" variant="outline" size="sm" disabled={pending}>
          {pending ? "Creating…" : "Create module"}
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
