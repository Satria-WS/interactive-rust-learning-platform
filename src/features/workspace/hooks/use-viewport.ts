"use client";

import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

export function useViewportMatch(query: string) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const matches = useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );

  return { mounted, matches };
}

export function usePrefersReducedMotion() {
  return useViewportMatch("(prefers-reduced-motion: reduce)").matches;
}
