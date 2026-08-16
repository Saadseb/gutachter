# Kfz-Sachverständigenbüro — One-Pager

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · GSAP ScrollTrigger · Motion

```bash
npm run dev
```

## Vor dem Livegang ersetzen

Die Seite ist inhaltlich ein Gerüst. Diese Stellen enthalten **erfundene
Platzhalter** und müssen durch Belegbares ersetzt werden:

| Datei | Was |
| --- | --- |
| `src/components/TrustBar.tsx` | Bestellung, Zertifizierung, Mitgliedschaften |
| `src/components/Cases.tsx` | Fallbeispiele inklusive aller Beträge |
| `src/components/Testimonials.tsx` | Kundenstimmen |
| `src/components/About.tsx` | Name, Werdegang, Qualifikationen, Einzugsgebiet |
| `src/components/Contact.tsx` | Telefonnummer, E-Mail, Anschrift |
| `src/components/SiteFooter.tsx` | Firmierung, Rechtstexte, Profile |
| `src/app/layout.tsx` | `metadataBase`, Titel, Beschreibung |

Rechtlich heikel und deshalb gesondert erwähnt:

- **„Öffentlich bestellt und vereidigt"** darf nur führen, wer tatsächlich von
  einer IHK bestellt ist. Die Angabe steht aktuell im Header-Untertitel, in der
  Vertrauens-Leiste und im Footer.
- **Erfundene Testimonials und Fallzahlen** sind wettbewerbswidrig. Entweder
  echte, freigegebene Zitate oder die Sektion entfernen.
- **Impressum und Datenschutzerklärung** fehlen noch. Die Links im Footer und
  die Checkbox im Formular zeigen auf leere Anker.

## Hero-Bild austauschen

Die Montage funktioniert mit jedem Bild im Seitenverhältnis **16:10**.

1. Datei nach `public/` legen.
2. In `src/components/Hero.tsx` die Konstante `HERO_IMAGE` anpassen.

Bei anderem Seitenverhältnis zusätzlich `aspect-16/10` am Mosaik-Container
ändern, sonst wird das Bild verzerrt. Raster und Streuung liegen in
`src/lib/tiles.ts` (`COLS`, `ROWS`).

`public/hero-lack.svg` ist ein selbst erzeugtes, abstraktes Karosserie-Motiv —
gedacht als Platzhalter für eine echte Aufnahme.

## Kontaktformular

`src/app/api/kontakt/route.ts` validiert serverseitig und versendet über
[Resend](https://resend.com). Ohne konfigurierte Umgebungsvariablen nimmt die
Route Anfragen an, versendet aber nichts und antwortet mit
`{ ok: true, delivered: false }` — so bleibt das Formular lokal testbar.

```bash
cp .env.example .env.local
```

| Variable | Zweck |
| --- | --- |
| `RESEND_API_KEY` | API-Key |
| `KONTAKT_EMPFAENGER` | Zieladresse der Anfragen |
| `KONTAKT_ABSENDER` | Verifizierte Absenderdomain bei Resend |

Für Formspree stattdessen das `fetch` in der Route auf den Formspree-Endpunkt
umbiegen — die Validierung davor bleibt gleich.

## Animationen

**Scroll-gebunden (GSAP ScrollTrigger, `scrub: true`)**

- `Hero.tsx` — die Kachelmontage. 15 Kacheln (5 × 3) fahren aus verstreuten,
  unscharfen Startpositionen ins Raster. `stagger` mit `grid` und
  `from: "center"`: die Bildmitte rastet zuerst ein, die Ecken zuletzt.
- `Process.tsx` — die Zeitachse wird beim Scrollen gezeichnet, die Punkte
  schalten auf den Akzent um, sobald die Linie sie erreicht.

**Nicht scroll-gebunden (Motion)** — `Reveal.tsx`, Mobilmenü, Formularwechsel.
Einmalige Einblendungen bei Sichtbarkeit, ohne Überschwingen.

### Zwei bewusste Kompromisse

- **Blur pro Kachel** ist der teuerste Teil: 15 Filter-Layer, die pro Frame neu
  gerechnet werden. Auf Desktop akzeptabel, auf Mobile (`< 768px`) liegt
  stattdessen **ein** Filter auf dem Container. `will-change` wird nur gesetzt,
  solange der ScrollTrigger aktiv ist.
- **`letterSpacing`** am Schriftzug löst pro Frame ein Layout aus. Deshalb nur
  auf Desktop und nur an dieser einen Textzeile.

`scrub: true` bindet die Animation exakt an die Scroll-Position. Ein Zahlenwert
(`scrub: 0.6`) fügt Nachlauf hinzu — weicher, aber nicht mehr exakt gekoppelt.

Bei `prefers-reduced-motion: reduce` entfällt die Montage, das Bild steht sofort
fertig und der Hero schrumpft auf eine Bildschirmhöhe.

## Bekannte Lücke

Es gibt keine Karte im Kontaktbereich. Ein Google-Maps-Embed lädt beim
Seitenaufruf Daten zu Google und braucht in der EU eine Einwilligung vor dem
Laden. Sinnvoll wäre OpenStreetMap oder eine Zwei-Klick-Lösung — beides zusammen
mit der Datenschutzerklärung.
