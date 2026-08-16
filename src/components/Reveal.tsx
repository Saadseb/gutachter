"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "article";
};

/**
 * Kleine Einblendung beim Hereinscrollen. Bewusst ohne Überschwingen —
 * ein Sachverständigenbüro ist keine Startup-Landingpage.
 *
 * Alles Scroll-*gebundene* läuft über GSAP ScrollTrigger; das hier ist nur
 * ein einmaliger Trigger bei Sichtbarkeit.
 */
export function Reveal({ children, className, delay = 0, as = "div" }: RevealProps) {
  const Component = motion[as];

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ type: "spring", visualDuration: 0.5, bounce: 0, delay }}
    >
      {children}
    </Component>
  );
}
