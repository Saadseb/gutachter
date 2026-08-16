const LEGAL = [
  { href: "#impressum", label: "Impressum" },
  { href: "#datenschutz", label: "Datenschutz" },
  { href: "#agb", label: "Honorartabelle" },
];

const SOCIAL = [
  { href: "https://www.linkedin.com", label: "LinkedIn" },
  { href: "https://www.xing.com", label: "Xing" },
  { href: "https://www.google.com/maps", label: "Google Profil" },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-line bg-carbon">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-10">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display text-2xl font-medium tracking-tight text-chalk">
              MERTENS<span className="text-signal">.</span>
            </p>
            <p className="label mt-3">Kfz-Sachverständigenbüro · Frankfurt am Main</p>
            <p className="mt-6 max-w-sm text-sm text-pretty text-mute/80">
              Unabhängige Begutachtung von Kraftfahrzeugschäden und
              Fahrzeugbewertung. Öffentlich bestellt und vereidigt.
            </p>
          </div>

          <div className="flex gap-16">
            <nav aria-label="Rechtliches">
              <p className="label mb-4">Rechtliches</p>
              <ul className="space-y-2.5">
                {LEGAL.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-sm transition-colors hover:text-chalk"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Profile">
              <p className="label mb-4">Profile</p>
              <ul className="space-y-2.5">
                {SOCIAL.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm transition-colors hover:text-chalk"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-line pt-8 text-sm text-mute/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Kfz-Sachverständigenbüro Mertens</p>
          <p className="label">Alle Angaben ohne Gewähr</p>
        </div>
      </div>
    </footer>
  );
}
