"use client";

// Wrapper around next/link for use as MUI's `component` prop. Passing
// next/link directly can trigger "Functions cannot be passed directly to
// Client Components"; this module re-export keeps the boundary clean.
export { default } from "next/link";