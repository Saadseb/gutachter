import { NextResponse } from "next/server";

export const runtime = "nodejs";

const ANLIEGEN = [
  "Unfallschaden",
  "Wertgutachten",
  "Kaufberatung",
  "Oldtimer",
  "Reparaturkosten",
  "Versicherung oder Kanzlei",
  "Sonstiges",
] as const;

type Payload = {
  name: string;
  email: string;
  telefon: string;
  anliegen: string;
  nachricht: string;
  /** Honeypot: für Menschen unsichtbar, Bots füllen es aus. */
  website?: string;
};

function validate(data: Partial<Payload>) {
  const errors: Record<string, string> = {};

  if (!data.name?.trim() || data.name.trim().length < 2) {
    errors.name = "Bitte geben Sie Ihren Namen an.";
  }
  if (!data.email?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) {
    errors.email = "Bitte geben Sie eine gültige E-Mail-Adresse an.";
  }
  if (!data.anliegen || !ANLIEGEN.includes(data.anliegen as (typeof ANLIEGEN)[number])) {
    errors.anliegen = "Bitte wählen Sie ein Anliegen.";
  }
  if (!data.nachricht?.trim() || data.nachricht.trim().length < 10) {
    errors.nachricht = "Bitte beschreiben Sie Ihr Anliegen in einem Satz.";
  }

  return errors;
}

export async function POST(request: Request) {
  let data: Partial<Payload>;

  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: "Ungültige Anfrage." }, { status: 400 });
  }

  // Bots bekommen dieselbe Erfolgsmeldung wie Menschen — sonst lernen sie dazu.
  if (data.website) {
    return NextResponse.json({ ok: true });
  }

  const errors = validate(data);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ errors }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.KONTAKT_EMPFAENGER;
  const from = process.env.KONTAKT_ABSENDER;

  // Ohne konfigurierten Versand läuft das Formular trotzdem durch, damit die
  // Seite lokal testbar bleibt. Zugestellt wird dabei nichts.
  if (!apiKey || !to || !from) {
    console.warn(
      "[kontakt] RESEND_API_KEY, KONTAKT_EMPFAENGER oder KONTAKT_ABSENDER fehlt — Anfrage wurde nicht versendet.",
      { name: data.name, email: data.email, anliegen: data.anliegen },
    );
    return NextResponse.json({ ok: true, delivered: false });
  }

  const text = [
    `Name:     ${data.name}`,
    `E-Mail:   ${data.email}`,
    `Telefon:  ${data.telefon || "—"}`,
    `Anliegen: ${data.anliegen}`,
    "",
    data.nachricht,
  ].join("\n");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: data.email,
      subject: `Anfrage über die Website: ${data.anliegen}`,
      text,
    }),
  });

  if (!response.ok) {
    console.error("[kontakt] Versand fehlgeschlagen:", await response.text());
    return NextResponse.json(
      { error: "Die Nachricht konnte nicht zugestellt werden. Bitte rufen Sie an." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true, delivered: true });
}
