"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

import { upsertLesson } from "@/features/admin-studio/actions/upsert-lesson";

export default function LessonEditorForm({
  lesson,
}: {
  lesson: {
    id?: string;
    moduleId: string;
    slug: string;
    title: string;
    lessonType: string;
    contentMarkdown: string;
    starterCode: string;
    solutionCode: string;
    testHarnessCode: string;
    hintsJson: string[];
    xpReward: number;
    orderIndex: number;
  };
}) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);

  async function handleSubmit(formData: FormData) {
    setSaving(true);
    const result = await upsertLesson(null, formData);
    if (result.success) router.push("/learn");
    setSaving(false);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Edit lesson</CardTitle>
      </CardHeader>
      <CardContent>
        <form action={handleSubmit}>
          <input type="hidden" name="id" value={lesson.id ?? ""} />
          <input type="hidden" name="moduleId" value={lesson.moduleId} />
          <input type="hidden" name="slug" value={lesson.slug} />
          <input type="hidden" name="lessonType" value={lesson.lessonType} />

          <div className="space-y-4">
            <div>
              <Label htmlFor="title">Title</Label>
              <Input id="title" name="title" defaultValue={lesson.title} />
            </div>

            <div>
              <Label htmlFor="content">Content (Markdown)</Label>
              <textarea
                id="content"
                name="contentMarkdown"
                rows={5}
                defaultValue={lesson.contentMarkdown}
                className="w-full rounded-lg border border-zinc-300 p-3 text-sm"
              />
            </div>

            <div>
              <Label htmlFor="starter">Starter code</Label>
              <textarea
                id="starter"
                name="starterCode"
                rows={4}
                defaultValue={lesson.starterCode}
                className="w-full rounded-lg border border-zinc-300 p-3 text-sm"
              />
            </div>

            <div>
              <Label htmlFor="solution">Solution code</Label>
              <textarea
                id="solution"
                name="solutionCode"
                rows={4}
                defaultValue={lesson.solutionCode}
                className="w-full rounded-lg border border-zinc-300 p-3 text-sm"
              />
            </div>

            <div>
              <Label htmlFor="harness">Test harness code</Label>
              <textarea
                id="harness"
                name="testHarnessCode"
                rows={4}
                defaultValue={lesson.testHarnessCode}
                className="w-full rounded-lg border border-zinc-300 p-3 text-sm"
              />
            </div>

            <div>
              <Label htmlFor="xp">XP reward</Label>
              <Input id="xp" name="xpReward" type="number" defaultValue={lesson.xpReward} />
            </div>

            <div>
              <Label htmlFor="hints">Hints (JSON array)</Label>
              <Input
                id="hints"
                name="hintsJson"
                defaultValue={JSON.stringify(lesson.hintsJson)}
              />
            </div>

            <div className="flex items-center gap-3">
              <Button type="submit" disabled={saving}>
                {saving && "Saving..."}
                Save
              </Button>
              <Badge>{lesson.orderIndex}</Badge>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}