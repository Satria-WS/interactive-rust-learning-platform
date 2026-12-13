"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import LessonEditorForm from "@/features/admin-studio/components/lesson-editor-form";

export default function AddLessonForm({
  moduleId,
  orderIndex,
}: {
  moduleId: string;
  orderIndex: number;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <Button
        type="button"
        size="sm"
        variant="outline"
        onClick={() => setOpen((current) => !current)}
      >
        {open ? "Cancel new lesson" : "Add lesson"}
      </Button>
      {open && (
        <div className="mt-4">
          <LessonEditorForm
            lesson={{
              moduleId,
              slug: "",
              title: "",
              lessonType: "CODING",
              contentMarkdown: "",
              starterCode: "",
              solutionCode: "",
              testHarnessCode: "",
              expectedOutput: null,
              hintsJson: [],
              xpReward: 10,
              estimatedMinutes: 5,
              quizPassingScore: 70,
              orderIndex,
            }}
            onSaved={() => setOpen(false)}
          />
        </div>
      )}
    </div>
  );
}
