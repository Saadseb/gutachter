"use client";

import { useRef } from "react";
import { gsap, useIsomorphicLayoutEffect } from "@/lib/gsap";
import { BACKGROUND_SIZE, TILES } from "@/lib/tiles";

/** Austauschbar: jedes Bild mit Seitenverhältnis 16:10 funktioniert hier. */
const HERO_IMAGE = "/hero-lack.svg";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const mosaicRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLHeadingElement>(null);
  const scanRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const outroRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    const mosaic = mosaicRef.current;
    if (!section || !mosaic) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        motionOk: "(prefers-reduced-motion: no-preference)",
        wide: "(min-width: 768px)",
      },
      (context) => {
        const { motionOk, wide } = context.conditions as {
          motionOk: boolean;
          wide: boolean;
        };

        const tiles = gsap.utils.toArray<HTMLElement>(".hero-tile", mosaic);

        // Ohne Bewegungswunsch: fertiges Bild, keine Bindung an den Scroll.
        if (!motionOk) {
          gsap.set(tiles, {
            xPercent: 0,
            yPercent: 0,
            rotate: 0,
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
          });
          gsap.set([wordmarkRef.current, outroRef.current, frameRef.current], {
            opacity: 1,
            scale: 1,
            y: 0,
          });
          gsap.set(hintRef.current, { opacity: 0 });
          return;
        }

        // Auf schmalen Viewports weniger Streuung — sonst fliegen die Kacheln
        // komplett aus dem Bild und die Montage wird unlesbar.
        const spread = wide ? 1 : 0.5;

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            // Layer-Promotion kostet Speicher — nur solange der Hero läuft.
            onToggle: (self) =>
              gsap.set(tiles, {
                willChange: self.isActive
                  ? "transform, filter, opacity"
                  : "auto",
              }),
            onUpdate: (self) => {
              const el = counterRef.current;
              if (el) {
                el.textContent = String(Math.round(self.progress * 100)).padStart(
                  2,
                  "0",
                );
              }
            },
          },
        });

        // 1 — Die Kacheln fahren in ihr Raster.
        // `from: "center"` mit `grid` heißt: die Mitte rastet zuerst ein,
        // die Ecken kommen zuletzt. Das Bild wächst von innen nach außen.
        tl.fromTo(
          tiles,
          {
            xPercent: (i: number) => TILES[i].scatterX * spread,
            yPercent: (i: number) => TILES[i].scatterY * spread,
            rotate: (i: number) => (wide ? TILES[i].rotate : 0),
            scale: (i: number) => TILES[i].scale,
            opacity: 0.55,
            // Pro-Kachel-Blur nur auf Desktop. Auf Mobile liegt ein einziger
            // Filter auf dem Container — 1 Layer statt 15.
            ...(wide ? { filter: "blur(8px)" } : {}),
          },
          {
            xPercent: 0,
            yPercent: 0,
            rotate: 0,
            scale: 1,
            opacity: 1,
            ...(wide ? { filter: "blur(0px)" } : {}),
            duration: 0.66,
            stagger: { amount: 0.34, grid: [3, 5], from: "center" },
          },
          0,
        );

        if (!wide) {
          tl.fromTo(
            mosaic,
            { filter: "blur(8px)" },
            { filter: "blur(0px)", duration: 0.6 },
            0,
          );
        }

        // 2 — Der Schriftzug zieht sich zusammen, während das Bild entsteht.
        tl.fromTo(
          wordmarkRef.current,
          {
            opacity: 0,
            scale: 1.24,
            ...(wide ? { letterSpacing: "0.38em" } : {}),
          },
          {
            opacity: 1,
            scale: 1,
            // Nur auf Desktop: `letterSpacing` löst pro Frame ein Layout aus.
            // Bei einer einzelnen Textzeile vertretbar, auf Mobile nicht.
            ...(wide ? { letterSpacing: "0.02em" } : {}),
            duration: 0.5,
          },
          0.1,
        );

        // 3 — Ein Lichtstrich läuft durch die Montage, wie ein Messvorgang.
        tl.fromTo(
          scanRef.current,
          { yPercent: -120, opacity: 0 },
          { yPercent: 120, opacity: 1, duration: 0.42 },
          0.2,
        ).to(scanRef.current, { opacity: 0, duration: 0.1 }, 0.58);

        // 4 — Rahmen und Eckmarken schließen die Komposition ab.
        tl.fromTo(
          frameRef.current,
          { opacity: 0, scale: 1.04 },
          { opacity: 1, scale: 1, duration: 0.12 },
          0.7,
        );

        // 5 — Erst wenn das Bild steht, kommt die Aussage.
        tl.fromTo(
          hintRef.current,
          { opacity: 1 },
          { opacity: 0, duration: 0.1 },
          0,
        ).fromTo(
          outroRef.current,
          { opacity: 0, y: 26 },
          { opacity: 1, y: 0, duration: 0.18 },
          0.76,
        );
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Einstieg"
      className="relative h-[340svh] motion-reduce:h-svh"
    >
      <div
        ref={stageRef}
        className="sticky top-0 flex h-svh flex-col items-center justify-center overflow-hidden px-5"
      >
        {/* Streulicht hinter der Montage */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[70vmax] w-[70vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,74,28,0.07),transparent_62%)]"
        />

        {/* Fortschrittsanzeige der Montage */}
        <div
          aria-hidden="true"
          className="label absolute top-24 right-5 hidden sm:block md:right-10"
        >
          [ Montage <span ref={counterRef}>00</span>% ]
        </div>

        {/* Die Montage selbst */}
        <div
          ref={mosaicRef}
          className="relative aspect-16/10 w-[min(1400px,92vw,calc(62svh*1.6))]"
        >
          {TILES.map((tile) => (
            <div
              key={tile.id}
              className="hero-tile absolute bg-no-repeat will-change-transform"
              style={{
                left: `${tile.left}%`,
                top: `${tile.top}%`,
                width: `${tile.width}%`,
                height: `${tile.height}%`,
                backgroundImage: `url(${HERO_IMAGE})`,
                backgroundSize: BACKGROUND_SIZE,
                backgroundPosition: `${tile.bgX}% ${tile.bgY}%`,
                backfaceVisibility: "hidden",
              }}
            />
          ))}

          {/* Lichtstrich */}
          <div
            ref={scanRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-signal to-transparent opacity-0 shadow-[0_0_24px_4px_rgba(255,74,28,0.35)]"
          />

          {/* Rahmen mit Eckmarken */}
          <div
            ref={frameRef}
            aria-hidden="true"
            className="pointer-events-none absolute -inset-3 opacity-0 md:-inset-5"
          >
            {[
              "top-0 left-0 border-t border-l",
              "top-0 right-0 border-t border-r",
              "bottom-0 left-0 border-b border-l",
              "bottom-0 right-0 border-b border-r",
            ].map((pos) => (
              <span
                key={pos}
                className={`absolute size-6 border-signal/70 md:size-9 ${pos}`}
              />
            ))}
          </div>

          {/* Wortmarke über der Montage */}
          <h1
            ref={wordmarkRef}
            className="absolute inset-0 flex items-center justify-center text-center font-display text-[clamp(1.75rem,7vw,5.5rem)] leading-none font-medium text-chalk opacity-0 [text-shadow:0_2px_40px_rgba(0,0,0,0.55)]"
          >
            KFZ&#8209;GUTACHTEN
          </h1>
        </div>

        {/* Aussage und Handlungsaufforderung, sobald das Bild steht */}
        <div
          ref={outroRef}
          className="absolute inset-x-0 bottom-10 flex flex-col items-center gap-5 px-5 opacity-0 md:bottom-14"
        >
          <p className="max-w-xl text-center text-lg text-balance text-chalk md:text-2xl">
            Unabhängige Gutachten. Klare Fakten.
          </p>
          <a
            href="#kontakt"
            className="group inline-flex items-center gap-3 rounded-full bg-chalk px-7 py-3.5 text-sm font-medium text-void transition-colors hover:bg-signal hover:text-white"
          >
            Gutachten anfordern
            <span
              aria-hidden="true"
              className="transition-transform duration-300 ease-out-expo group-hover:translate-x-1"
            >
              →
            </span>
          </a>
        </div>

        {/* Scroll-Hinweis, verschwindet beim ersten Rad-Tick */}
        <div
          ref={hintRef}
          aria-hidden="true"
          className="label absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
        >
          Scrollen
          <span className="block h-10 w-px bg-linear-to-b from-line-strong to-transparent" />
        </div>
      </div>
    </section>
  );
}
