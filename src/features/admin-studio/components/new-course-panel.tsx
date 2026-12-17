"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import { Plus, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import CreateCourseForm from "@/features/admin-studio/components/create-course-form";

export function NewCoursePanel({ orderIndex }: { orderIndex: number }) {
  const [open, setOpen] = useState(false);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <Box sx={{ display: "flex" }}>
        <Button
          type="button"
          size="sm"
          variant={open ? "outline" : "default"}
          aria-expanded={open}
          aria-controls={open ? "new-course-panel" : undefined}
          onClick={() => setOpen((current) => !current)}
        >
          {open ? (
            <X size={16} aria-hidden="true" />
          ) : (
            <Plus size={16} aria-hidden="true" />
          )}
          {open ? "Cancel new course" : "New course"}
        </Button>
      </Box>
      {open ? (
        <Box id="new-course-panel">
          <CreateCourseForm orderIndex={orderIndex} />
        </Box>
      ) : null}
    </Box>
  );
}
