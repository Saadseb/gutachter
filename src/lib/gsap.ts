"use client";

import { useEffect, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Registrierung ist idempotent, aber sie darf nur im Browser laufen —
// ScrollTrigger fasst beim Registrieren window an.
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };

/**
 * `useLayoutEffect` warnt beim Server-Rendering. Auf dem Server passiert
 * ohnehin nichts, also fällt der Hook dort auf `useEffect` zurück.
 */
export const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;
