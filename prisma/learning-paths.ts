export type SeededLearningPath = {
  slug: string;
  title: string;
  description: string;
  difficulty: "BEGINNER" | "INTERMEDIATE" | "ADVANCED";
  orderIndex: number;
  isPublished: boolean;
  courseSlugs: string[];
};

/**
 * Learning paths owned by the checked-in curriculum seed.
 *
 * The legacy `rust-developer` path is intentionally not reused here: older
 * databases already contain that slug, and the additive seed would not
 * republish an existing unpublished row.
 */
export const SEEDED_LEARNING_PATHS: SeededLearningPath[] = [
  {
    slug: "rust-developer-core",
    title: "Rust Developer",
    description:
      "A guided route through Rust fundamentals, core concepts, and ownership-heavy practice that prepares you to build real Rust programs.",
    difficulty: "INTERMEDIATE",
    orderIndex: 1,
    isPublished: true,
    courseSlugs: [
      "rust-fundamentals",
      "rust-concept-guides",
      "rust-beyond-basics",
    ],
  },
];
