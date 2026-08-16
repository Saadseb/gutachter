import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/**
 * PLATZHALTER — anonymisierte Beispielfälle. Vor dem Livegang durch echte,
 * anonymisierte Vorgänge ersetzen. Zahlen, die nicht belegbar sind, gehören
 * nicht auf die Seite.
 */
const CASES = [
  {
    tag: "Unfallschaden · Mittelklasse-Kombi",
    title: "Restwertangebot der Versicherung um 4.100 € korrigiert",
    body: "Der Versicherer setzte einen Restwert aus einer überregionalen Restwertbörse an. Die Nachbewertung auf dem regional zugänglichen Markt ergab einen deutlich niedrigeren Wert — die Differenz ging an den Geschädigten.",
    from: { label: "Angesetzt", value: "9.600 €" },
    to: { label: "Korrigiert", value: "5.500 €" },
    delta: "+4.100 € für den Geschädigten",
  },
  {
    tag: "Kaufberatung · Youngtimer",
    title: "Verschwiegener Vorschaden vor Kaufabschluss festgestellt",
    body: "Lackschichtmessung an sieben Bauteilen und Prüfung der Karosserieverbindungen zeigten eine nicht deklarierte Instandsetzung der hinteren Seitenwand. Der Kauf kam nicht zustande.",
    from: { label: "Kaufpreis", value: "28.500 €" },
    to: { label: "Realer Wert", value: "21.200 €" },
    delta: "7.300 € Fehlinvestition vermieden",
  },
  {
    tag: "Wertgutachten · Oldtimer",
    title: "Zustandsnote 2− statt 3 nach Vollrestaurierung",
    body: "Nach abgeschlossener Restaurierung wurde der Wagen neu bewertet. Die dokumentierte Substanz rechtfertigte eine höhere Note — Grundlage für die Anpassung der Liebhaberversicherung.",
    from: { label: "Bisher versichert", value: "42.000 €" },
    to: { label: "Neuer Marktwert", value: "67.500 €" },
    delta: "Unterversicherung von 25.500 € beseitigt",
  },
];

export default function Cases() {
  return (
    <section id="referenzen" className="scroll-mt-24 bg-void">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
        <SectionHeading
          index="03 / Fallbeispiele"
          title="Was ein zweiter Blick wert sein kann."
          lead="Drei anonymisierte Vorgänge. Namen, Kennzeichen und Aktenzeichen bleiben außen vor."
        />

        <div className="mt-16 flex flex-col gap-px overflow-hidden rounded-xl bg-line md:mt-20">
          {CASES.map((item, i) => (
            <Reveal
              as="article"
              key={item.title}
              delay={i * 0.05}
              className="grid gap-8 bg-carbon p-8 md:grid-cols-12 md:gap-10 md:p-12"
            >
              <div className="md:col-span-7">
                <p className="label text-signal">{item.tag}</p>
                <h3 className="mt-4 font-display text-xl leading-snug font-medium text-balance text-chalk md:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-4 max-w-xl text-pretty">{item.body}</p>
              </div>

              <div className="md:col-span-5 md:border-l md:border-line md:pl-10">
                <div className="flex items-end gap-6">
                  <div>
                    <p className="label">{item.from.label}</p>
                    <p className="mt-2 font-display text-2xl text-mute line-through decoration-signal/60 decoration-2">
                      {item.from.value}
                    </p>
                  </div>
                  <span aria-hidden="true" className="pb-2 text-line-strong">
                    →
                  </span>
                  <div>
                    <p className="label">{item.to.label}</p>
                    <p className="mt-2 font-display text-3xl font-medium text-chalk">
                      {item.to.value}
                    </p>
                  </div>
                </div>
                <p className="mt-6 inline-block border border-signal/30 bg-signal/5 px-3 py-1.5 text-sm text-signal">
                  {item.delta}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
