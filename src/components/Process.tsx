"use client";

import { useRef } from "react";
import { gsap, useIsomorphicLayoutEffect } from "@/lib/gsap";
import { SectionHeading } from "./SectionHeading";

const STEPS = [
  {
    no: "01",
    title: "Kontakt",
    body: "Anruf oder Formular. Wir klären in wenigen Minuten, welches Gutachten Sie brauchen und wer es bezahlt.",
    meta: "Sofort",
  },
  {
    no: "02",
    title: "Besichtigung",
    body: "Termin bei Ihnen, in der Werkstatt oder im Büro. Fotodokumentation, Messung, Aufnahme aller Schadenpositionen.",
    meta: "Meist am Folgetag",
  },
  {
    no: "03",
    title: "Erstellung",
    body: "Kalkulation, Wertermittlung und schriftliche Ausarbeitung. Bei Bedarf Rücksprache mit Werkstatt oder Kanzlei.",
    meta: "2 bis 3 Werktage",
  },
  {
    no: "04",
    title: "Übergabe",
    body: "Gutachten als PDF und in Papierform. Auf Wunsch Direktversand an Versicherung und Rechtsanwalt.",
    meta: "Inklusive Nachfragen",
  },
];

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLSpanElement>(null);

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const steps = gsap.utils.toArray<HTMLElement>(".process-step", section);

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top 72%",
          end: "bottom 82%",
          scrub: true,
        },
      });

      // Die Linie wird gezeichnet, während man an ihr entlangscrollt.
      // Achse und Ursprung setzt CSS, hier zählt nur der Fortschritt.
      tl.fromTo(trackRef.current, { scaleX: 0, scaleY: 0 }, { scaleX: 1, scaleY: 1, duration: 1 }, 0);

      steps.forEach((step, i) => {
        const dot = step.querySelector(".process-dot");
        const at = i / STEPS.length;

        tl.fromTo(
          dot,
          { scale: 0.4, backgroundColor: "#232329" },
          { scale: 1, backgroundColor: "#ff4a1c", duration: 0.12 },
          at,
        ).fromTo(
          step.querySelector(".process-body"),
          { opacity: 0.25, y: 12 },
          { opacity: 1, y: 0, duration: 0.18 },
          at,
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="ablauf"
      className="scroll-mt-24 border-y border-line bg-carbon"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
        <SectionHeading
          index="02 / Ablauf"
          title="Vom Anruf zum fertigen Gutachten in drei bis vier Tagen."
          lead="Nach einem unverschuldeten Unfall haben Sie das Recht, den Sachverständigen selbst zu wählen. Auch dann, wenn die Versicherung des Gegners jemand anderen vorschlägt."
        />

        <div className="relative mt-16 md:mt-24">
          {/* Spur: senkrecht auf Mobile, waagerecht ab lg */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-[11px] w-px bg-line lg:top-[11px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto"
          >
            <span
              ref={trackRef}
              className="block h-full w-full origin-top scale-y-0 bg-linear-to-b from-signal to-signal-dim lg:origin-left lg:scale-y-100 lg:scale-x-0 lg:bg-linear-to-r"
            />
          </div>

          <ol className="grid gap-12 lg:grid-cols-4 lg:gap-8">
            {STEPS.map((step) => (
              <li key={step.no} className="process-step relative pl-10 lg:pt-12 lg:pl-0">
                <span
                  aria-hidden="true"
                  className="process-dot absolute top-1 left-0 size-[23px] rounded-full border-4 border-carbon bg-line lg:top-0 lg:left-0"
                />
                <div className="process-body">
                  <p className="label text-signal">{step.no}</p>
                  <h3 className="mt-3 font-display text-xl font-medium text-chalk md:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-pretty">{step.body}</p>
                  <p className="label mt-5">{step.meta}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
