import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const SERVICES = [
  {
    no: "01",
    title: "Unfallschadengutachten",
    body: "Beweissichere Dokumentation von Schadenbild, Reparaturweg, Wertminderung und Nutzungsausfall. Nach einem unverschuldeten Unfall trägt die gegnerische Versicherung die Kosten.",
    meta: "In der Regel binnen 24 h vor Ort",
  },
  {
    no: "02",
    title: "Wertgutachten",
    body: "Ermittlung von Händlereinkaufs-, Händlerverkaufs- und Wiederbeschaffungswert. Für Verkauf, Erbauseinandersetzung, Zugewinnausgleich oder Leasingrückgabe.",
    meta: "Marktdaten nach DAT und Schwacke",
  },
  {
    no: "03",
    title: "Kaufberatung",
    body: "Zustandsbericht vor dem Kauf: Unfallfreiheit, Lackschichtmessung, Karosserie, Technik. Sie erfahren vor der Unterschrift, was Sie tatsächlich kaufen.",
    meta: "Auch bundesweit als Vor-Ort-Termin",
  },
  {
    no: "04",
    title: "Oldtimer-Gutachten",
    body: "Zustandsnoten-Bewertung 1 bis 5, Marktwert und Wiederbeschaffungswert. Grundlage für die Zulassung nach § 23 StVZO und für Liebhaberversicherungen.",
    meta: "Inklusive H-Kennzeichen-Begutachtung",
  },
  {
    no: "05",
    title: "Reparaturkostenkalkulation",
    body: "Kalkulation auf Basis der Herstellervorgaben mit Audatex oder DAT. Nachvollziehbar aufgeschlüsselt nach Arbeitswerten, Ersatzteilen und Lackierung.",
    meta: "Prüfbericht gegen Werkstattrechnung",
  },
  {
    no: "06",
    title: "Für Versicherer und Kanzleien",
    body: "Gutachten und Stellungnahmen für Regulierung und Prozess. Plausibilitäts- und Kompatibilitätsprüfung, Nachbesichtigung, gerichtsfeste Formulierung.",
    meta: "Auch als Parteigutachten im Verfahren",
  },
];

export default function Services() {
  return (
    <section id="leistungen" className="scroll-mt-24 bg-void">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
        <SectionHeading
          index="01 / Leistungen"
          title="Sechs Anlässe, für die Sie ein Gutachten brauchen."
          lead="Jedes Gutachten wird persönlich erstellt. Keine Weitergabe an Dritte, keine Textbausteine aus der Datenbank."
        />

        <ul className="mt-16 grid gap-px overflow-hidden rounded-xl bg-line md:mt-20 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <Reveal
              as="li"
              key={service.no}
              delay={(i % 3) * 0.06}
              className="group relative bg-carbon p-8 transition-colors duration-500 hover:bg-panel md:p-10"
            >
              {/* Akzentkante wächst beim Hovern von links ein */}
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-px origin-top scale-y-0 bg-signal transition-transform duration-500 ease-out-expo group-hover:scale-y-100"
              />
              <p className="label text-line-strong transition-colors duration-500 group-hover:text-signal">
                {service.no}
              </p>
              <h3 className="mt-6 font-display text-xl font-medium text-chalk md:text-2xl">
                {service.title}
              </h3>
              <p className="mt-4 text-pretty">{service.body}</p>
              <p className="mt-6 border-t border-line pt-4 text-sm text-mute/80">
                {service.meta}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
