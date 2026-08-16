import { Reveal } from "./Reveal";

/**
 * PLATZHALTER — vor dem Livegang durch die tatsächlichen Qualifikationen
 * ersetzen. "Öffentlich bestellt und vereidigt" ist in Deutschland eine
 * geschützte Bezeichnung; sie darf nur führen, wer von einer IHK bestellt ist.
 */
const BADGES = [
  { line1: "Öffentlich bestellt", line2: "und vereidigt · IHK" },
  { line1: "Zertifiziert", line2: "nach DIN EN ISO/IEC 17024" },
  { line1: "BVSK", line2: "Mitglied im Bundesverband" },
  { line1: "DEKRA", line2: "Prüfstützpunkt-Kooperation" },
  { line1: "HUK / VHV", line2: "Gelistetes Sachverständigenbüro" },
];

export default function TrustBar() {
  return (
    <section aria-label="Qualifikationen" className="border-y border-line bg-carbon">
      <div className="mx-auto max-w-7xl px-5 py-10 md:px-10">
        <Reveal>
          <p className="label mb-8">Bestellung · Zertifizierung · Mitgliedschaften</p>
        </Reveal>
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-line sm:grid-cols-3 lg:grid-cols-5">
          {BADGES.map((badge, i) => (
            <Reveal
              as="li"
              key={badge.line1}
              delay={i * 0.05}
              className="flex flex-col justify-center bg-carbon px-5 py-6"
            >
              <span className="font-display text-base font-medium text-chalk">
                {badge.line1}
              </span>
              <span className="mt-1 text-sm text-mute">{badge.line2}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
