export type PracticeModuleSpec = {
  id: string;
  title: string;
  description: string;
  /** One-based exercise number where this module starts. */
  start: number;
  /** One-based exercise number where this module ends, inclusive. */
  end: number;
};

export const PRACTICE_MODULES: PracticeModuleSpec[] = [
  {
    id: "rust-practice-exercises-module-01",
    title: "Printing, Variables & Types",
    description:
      "Print output, declare bindings and constants, shadow values, and work with the basic scalar types.",
    start: 1,
    end: 15,
  },
  {
    id: "rust-practice-exercises-module-02",
    title: "Type Conversion, Operators & Comparisons",
    description:
      "Cast between numeric types, apply arithmetic and comparison operators, combine conditions, and parse text into numbers.",
    start: 16,
    end: 30,
  },
  {
    id: "rust-practice-exercises-module-03",
    title: "Conditionals, Loops & Basic Functions",
    description:
      "Branch with if/else, repeat work with loops and ranges, and write and call your first functions.",
    start: 31,
    end: 46,
  },
  {
    id: "rust-practice-exercises-module-04",
    title: "Functions, Tuples, Arrays & Slices",
    description:
      "Return values from functions, group data in tuples, and index, initialize, and borrow arrays and slices.",
    start: 47,
    end: 62,
  },
  {
    id: "rust-practice-exercises-module-05",
    title: "Vectors",
    description:
      "Create vectors, push and pop values, look up items safely, and iterate through or extend a vector.",
    start: 63,
    end: 70,
  },
  {
    id: "rust-practice-exercises-module-06",
    title: "Strings & Borrowing",
    description:
      "Work with owned strings, string slices, references, clones, and Rust's shared and mutable borrow rules.",
    start: 71,
    end: 82,
  },
  {
    id: "rust-practice-exercises-module-07",
    title: "Structs, Enums & Error Handling",
    description:
      "Model values with structs and enums, handle variants with match and if let, and use Option, Result, and the question-mark operator.",
    start: 83,
    end: 98,
  },
  {
    id: "rust-practice-exercises-module-08",
    title: "Closures & Capstone",
    description:
      "Use typed closures and combine the course concepts in a final discount calculator.",
    start: 99,
    end: 100,
  },
];
