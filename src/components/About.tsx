import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const FACTS = [
  { label: "Im Sachverständigenwesen seit", value: "2009" },
  { label: "Gutachten pro Jahr", value: "ca. 420" },
  { label: "Anfahrt im Kerngebiet", value: "kostenfrei" },
  { label: "Erstberatung am Telefon", value: "kostenfrei" },
];

const QUALIFICATIONS = [
  "Kfz-Technikermeister, Handwerkskammer",
  "Geprüfter Kfz-Sachverständiger (zertifiziert nach DIN EN ISO/IEC 17024)",
  "Öffentlich bestellt und vereidigt für Kraftfahrzeugschäden und -bewertung",
  "Regelmäßige Rezertifizierung und Fortbildung nach Verbandsvorgabe",
];

const AREA = [
  "Frankfurt am Main",
  "Offenbach",
  "Hanau",
  "Darmstadt",
  "Wiesbaden",
  "Mainz",
  "Aschaffenburg",
  "Gießen",
];

export default function About() {
  return (
    <section id="buero" className="scroll-mt-24 bg-void">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-7">
            <SectionHeading
              index="05 / Büro"
              title="Ein Sachverständiger, der den Vorgang von Anfang bis Ende selbst führt."
            />

            <Reveal delay={0.1}>
              <div className="mt-8 max-w-2xl space-y-5 text-lg text-pretty">
                <p>
                  Vor der Bestellung als Sachverständiger habe ich vierzehn Jahre in
                  der Karosserie- und Lackinstandsetzung gearbeitet, zuletzt als
                  Werkstattleiter. Diese Zeit prägt bis heute, wie ich Schäden lese:
                  vom Reparaturweg her, nicht von der Tabelle.
                </p>
                <p>
                  Ich arbeite unabhängig. Es gibt keine Beteiligung an Werkstätten,
                  keine Provisionen von Verwertern und keine Rahmenverträge, die
                  vorgeben, wie ein Ergebnis auszusehen hat.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <ul className="mt-10 space-y-3">
                {QUALIFICATIONS.map((item) => (
                  <li key={item} className="flex gap-3 text-pretty">
                    <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 bg-signal" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              {/* Platz für ein Porträtfoto — bis dahin eine bewusst gesetzte
                  Typo-Fläche statt eines grauen Kastens. */}
              <div className="relative flex aspect-4/5 items-end overflow-hidden rounded-xl border border-line bg-linear-to-br from-panel via-carbon to-void p-8">
                <div
                  aria-hidden="true"
                  className="absolute -top-16 -right-16 size-64 rounded-full bg-[radial-gradient(circle,rgba(255,74,28,0.14),transparent_65%)]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-8 top-8 h-px bg-linear-to-r from-signal/60 to-transparent"
                />
                <div>
                  <p className="font-display text-5xl leading-none font-medium text-chalk">
                    T. Mertens
                  </p>
                  <p className="label mt-4">
                    Dipl.-Ing. (FH) · Kfz-Technikermeister
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-line">
                {FACTS.map((fact) => (
                  <div key={fact.label} className="bg-carbon p-5">
                    <dt className="label">{fact.label}</dt>
                    <dd className="mt-2 font-display text-xl font-medium text-chalk">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="mt-8">
                <p className="label">Einzugsgebiet</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {AREA.map((city) => (
                    <li
                      key={city}
                      className="rounded-full border border-line px-3 py-1.5 text-sm"
                    >
                      {city}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-mute/80">
                  Darüber hinaus bundesweit nach Absprache.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
