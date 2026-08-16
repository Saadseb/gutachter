import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/**
 * PLATZHALTER — erfundene Stimmen. Vor dem Livegang durch echte, freigegebene
 * Zitate ersetzen. Erfundene Bewertungen sind wettbewerbswidrig.
 */
const VOICES = [
  {
    quote:
      "Das Gutachten lag zwei Tage nach der Besichtigung vor und war so aufgebaut, dass wir es ohne Rückfragen regulieren konnten.",
    name: "Sachbearbeitung Kfz-Schaden",
    role: "Regionalversicherer",
  },
  {
    quote:
      "In zwei Verfahren hat die Gegenseite die Kalkulation angegriffen. Beide Male hat die Stellungnahme gehalten.",
    name: "Fachanwalt für Verkehrsrecht",
    role: "Kanzlei, Region Rhein-Main",
  },
  {
    quote:
      "Nach dem Unfall wusste ich nicht, dass ich den Gutachter selbst aussuchen darf. Der Anruf hat sich am Ende deutlich gelohnt.",
    name: "Privatkunde",
    role: "Unfallschaden, unverschuldet",
  },
  {
    quote:
      "Wir schicken Kunden mit strittigen Schäden gezielt dorthin. Die Kalkulation ist nachvollziehbar und deckt sich mit unseren Arbeitswerten.",
    name: "Werkstattleitung",
    role: "Freie Karosseriefachwerkstatt",
  },
];

export default function Testimonials() {
  return (
    <section aria-label="Kundenstimmen" className="border-y border-line bg-carbon">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
        <SectionHeading index="04 / Stimmen" title="Wer mit uns arbeitet." />

        <ul className="mt-16 grid gap-6 md:mt-20 md:grid-cols-2">
          {VOICES.map((voice, i) => (
            <Reveal
              as="li"
              key={voice.quote}
              delay={(i % 2) * 0.06}
              className="flex h-full flex-col justify-between rounded-xl border border-line bg-void p-8 md:p-10"
            >
              <blockquote className="font-display text-lg leading-relaxed text-pretty text-chalk md:text-xl">
                <span aria-hidden="true" className="mr-1 text-signal">
                  „
                </span>
                {voice.quote}
              </blockquote>
              <footer className="mt-8 border-t border-line pt-5">
                <p className="text-sm font-medium text-chalk">{voice.name}</p>
                <p className="label mt-1">{voice.role}</p>
              </footer>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
