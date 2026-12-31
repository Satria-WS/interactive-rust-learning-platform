import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: vi.fn() }),
}));

import LearningPathForm from "./learning-path-form";

const courses = [
  {
    id: "course-1",
    slug: "rust-fundamentals",
    title: "Rust Fundamentals",
    isPublished: true,
  },
  {
    id: "course-2",
    slug: "rust-concept-guides",
    title: "Rust Concept Guides",
    isPublished: true,
  },
];

describe("LearningPathForm", () => {
  it("starts a new path with no selected courses", () => {
    const html = renderToStaticMarkup(
      <LearningPathForm courses={courses} defaultOrderIndex={2} />,
    );

    expect(html).toContain("Path slug");
    expect(html).toContain("Course sequence");
    expect(html).toContain("No courses selected yet.");
    expect(html).toContain("Add a course");
    expect(html).toContain("Create learning path");
  });

  it("renders the saved course order for an existing path", () => {
    const html = renderToStaticMarkup(
      <LearningPathForm
        courses={courses}
        defaultOrderIndex={1}
        path={{
          id: "path-1",
          slug: "rust-developer-core",
          title: "Rust Developer",
          description: "A guided route.",
          difficulty: "INTERMEDIATE",
          orderIndex: 1,
          isPublished: true,
          courses,
        }}
      />,
    );

    expect(html).toContain("rust-developer-core");
    expect(html).toContain("Rust Fundamentals");
    expect(html).toContain("Rust Concept Guides");
    expect(html).toContain("Save learning path");
    expect(html).not.toContain("No courses selected yet.");
  });
});
