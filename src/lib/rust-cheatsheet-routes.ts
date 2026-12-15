import {
  commonRustErrors,
  rustErrorCategories,
} from "@/lib/rust-errors";

import {
  rustCheatSheetCategories,
  rustCheatSheetEntries,
  type RustCheatSheetCategory,
  type RustCheatSheetEntry,
} from "./rust-cheatsheet";

export const COMMON_ERRORS_CHEATSHEET_SLUG = "common-errors";

export type RustCheatSheetCatalogCard = {
  slug: string;
  kind: "category" | "errors";
  title: string;
  description: string;
  itemCount: number;
  searchText: string;
  legacyAnchors?: { id: string; title: string }[];
};

export type RustCheatSheetDetail =
  | {
      kind: "category";
      category: RustCheatSheetCategory;
      entries: RustCheatSheetEntry[];
    }
  | { kind: "errors" };

export const rustCheatSheetCatalogCards: RustCheatSheetCatalogCard[] = [
  ...rustCheatSheetCategories.map((category) => {
    const entries = rustCheatSheetEntries.filter(
      (entry) => entry.categoryId === category.id,
    );

    return {
      slug: category.id,
      kind: "category" as const,
      title: category.title,
      description: category.description,
      itemCount: entries.length,
      searchText: [
        category.title,
        category.description,
        ...entries.flatMap((entry) => [
          entry.title,
          entry.description,
          entry.code,
        ]),
      ]
        .join(" ")
        .toLowerCase(),
    };
  }),
  {
    slug: COMMON_ERRORS_CHEATSHEET_SLUG,
    kind: "errors",
    title: "Common compiler errors",
    description:
      "Understand frequent Rust compiler errors, their causes, and practical fixes.",
    itemCount: commonRustErrors.length,
    searchText: [
      "common compiler errors",
      ...rustErrorCategories.flatMap((category) => [
        category.title,
        category.description,
        category.id,
      ]),
      ...commonRustErrors.flatMap((error) => [
        error.code,
        error.title,
        error.summary,
        error.example,
        error.fix,
      ]),
    ]
      .join(" ")
      .toLowerCase(),
    legacyAnchors: rustErrorCategories.map(({ id, title }) => ({ id, title })),
  },
];

export function getRustCheatSheetDetail(
  slug: string,
): RustCheatSheetDetail | undefined {
  if (slug === COMMON_ERRORS_CHEATSHEET_SLUG) {
    return { kind: "errors" };
  }

  const category = rustCheatSheetCategories.find(
    (candidate) => candidate.id === slug,
  );
  if (!category) return undefined;

  return {
    kind: "category",
    category,
    entries: rustCheatSheetEntries.filter(
      (entry) => entry.categoryId === category.id,
    ),
  };
}
