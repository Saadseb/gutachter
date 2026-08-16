"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

const ANLIEGEN = [
  "Unfallschaden",
  "Wertgutachten",
  "Kaufberatung",
  "Oldtimer",
  "Reparaturkosten",
  "Versicherung oder Kanzlei",
  "Sonstiges",
];

type Status = "idle" | "sending" | "sent" | "error";

const fieldClass =
  "w-full border-b border-line bg-transparent py-3 text-chalk placeholder:text-mute/50 transition-colors focus:border-signal focus:outline-none";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setErrors({});

    const payload = Object.fromEntries(new FormData(event.currentTarget));

    try {
      const response = await fetch("/api/kontakt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (response.status === 422) {
        setErrors(result.errors ?? {});
        setStatus("idle");
        return;
      }
      if (!response.ok) {
        setMessage(result.error ?? "Es ist ein Fehler aufgetreten.");
        setStatus("error");
        return;
      }

      setMessage(
        result.delivered === false
          ? "Anfrage angenommen. Hinweis für die Entwicklung: Es ist kein E-Mail-Versand konfiguriert."
          : "Ihre Anfrage ist eingegangen. Sie erhalten in der Regel noch am selben Werktag eine Rückmeldung.",
      );
      setStatus("sent");
    } catch {
      setMessage("Die Verbindung ist fehlgeschlagen. Bitte rufen Sie uns an.");
      setStatus("error");
    }
  }

  return (
    <section id="kontakt" className="scroll-mt-24 bg-void">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <SectionHeading
              index="06 / Kontakt"
              title="Schildern Sie kurz, worum es geht."
              lead="Nach einem Unfall zählt die erste Stunde. Rufen Sie an, bevor Sie das Fahrzeug reparieren oder verwerten lassen."
            />

            <Reveal delay={0.14}>
              <dl className="mt-12 space-y-8">
                <div>
                  <dt className="label">Telefon</dt>
                  <dd className="mt-2">
                    <a
                      href="tel:+496912345678"
                      className="font-display text-2xl font-medium text-chalk transition-colors hover:text-signal md:text-3xl"
                    >
                      069 123 456 78
                    </a>
                  </dd>
                  <p className="mt-2 text-sm text-mute/80">
                    Mo–Fr 8–18 Uhr · Unfallschäden auch am Wochenende
                  </p>
                </div>

                <div>
                  <dt className="label">E-Mail</dt>
                  <dd className="mt-2">
                    <a
                      href="mailto:kontakt@example.de"
                      className="text-lg text-chalk transition-colors hover:text-signal"
                    >
                      kontakt@example.de
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="label">Büro</dt>
                  <dd className="mt-2 text-lg text-chalk not-italic">
                    <address className="not-italic">
                      Musterstraße 12
                      <br />
                      60311 Frankfurt am Main
                    </address>
                  </dd>
                  <p className="mt-3 text-sm text-mute/80">
                    Besichtigungen finden auf Wunsch bei Ihnen oder in Ihrer
                    Werkstatt statt.
                  </p>
                </div>
              </dl>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="rounded-xl border border-line bg-carbon p-8 md:p-10">
                <AnimatePresence mode="wait">
                  {status === "sent" ? (
                    <motion.div
                      key="danke"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ type: "spring", visualDuration: 0.4, bounce: 0 }}
                      className="flex min-h-80 flex-col items-start justify-center"
                      role="status"
                    >
                      <span className="label text-signal">[ Eingegangen ]</span>
                      <p className="mt-5 max-w-md font-display text-2xl text-balance text-chalk">
                        Danke für Ihre Anfrage.
                      </p>
                      <p className="mt-4 max-w-md text-pretty">{message}</p>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="formular"
                      onSubmit={handleSubmit}
                      noValidate
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="grid gap-7 sm:grid-cols-2"
                    >
                      {/* Honeypot — für Menschen nicht erreichbar. */}
                      <div className="hidden" aria-hidden="true">
                        <label htmlFor="website">Website</label>
                        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
                      </div>

                      <div>
                        <label htmlFor="name" className="label">
                          Name *
                        </label>
                        <input
                          id="name"
                          name="name"
                          required
                          autoComplete="name"
                          className={fieldClass}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? "name-error" : undefined}
                        />
                        {errors.name ? (
                          <p id="name-error" className="mt-2 text-sm text-signal">
                            {errors.name}
                          </p>
                        ) : null}
                      </div>

                      <div>
                        <label htmlFor="telefon" className="label">
                          Telefon
                        </label>
                        <input
                          id="telefon"
                          name="telefon"
                          type="tel"
                          autoComplete="tel"
                          className={fieldClass}
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor="email" className="label">
                          E-Mail *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          className={fieldClass}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? "email-error" : undefined}
                        />
                        {errors.email ? (
                          <p id="email-error" className="mt-2 text-sm text-signal">
                            {errors.email}
                          </p>
                        ) : null}
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor="anliegen" className="label">
                          Art des Anliegens *
                        </label>
                        <select
                          id="anliegen"
                          name="anliegen"
                          required
                          defaultValue=""
                          className={`${fieldClass} appearance-none`}
                          aria-invalid={Boolean(errors.anliegen)}
                        >
                          <option value="" disabled>
                            Bitte wählen
                          </option>
                          {ANLIEGEN.map((option) => (
                            <option key={option} value={option} className="bg-carbon">
                              {option}
                            </option>
                          ))}
                        </select>
                        {errors.anliegen ? (
                          <p className="mt-2 text-sm text-signal">{errors.anliegen}</p>
                        ) : null}
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor="nachricht" className="label">
                          Nachricht *
                        </label>
                        <textarea
                          id="nachricht"
                          name="nachricht"
                          required
                          rows={4}
                          placeholder="Fahrzeug, Datum des Ereignisses, worum es geht."
                          className={`${fieldClass} resize-y`}
                          aria-invalid={Boolean(errors.nachricht)}
                        />
                        {errors.nachricht ? (
                          <p className="mt-2 text-sm text-signal">{errors.nachricht}</p>
                        ) : null}
                      </div>

                      <div className="sm:col-span-2 flex items-start gap-3">
                        <input
                          id="datenschutz"
                          name="datenschutz"
                          type="checkbox"
                          required
                          className="mt-1 size-4 shrink-0 accent-[#ff4a1c]"
                        />
                        <label htmlFor="datenschutz" className="text-sm text-pretty">
                          Ich bin damit einverstanden, dass meine Angaben zur
                          Bearbeitung der Anfrage gespeichert werden.{" "}
                          <a href="#datenschutz" className="text-chalk underline underline-offset-4">
                            Datenschutzerklärung
                          </a>
                        </label>
                      </div>

                      <div className="sm:col-span-2 flex flex-wrap items-center gap-5">
                        <button
                          type="submit"
                          disabled={status === "sending"}
                          className="inline-flex items-center gap-3 rounded-full bg-chalk px-7 py-3.5 text-sm font-medium text-void transition-colors hover:bg-signal hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {status === "sending" ? "Wird gesendet …" : "Anfrage senden"}
                        </button>
                        {status === "error" ? (
                          <p role="alert" className="text-sm text-signal">
                            {message}
                          </p>
                        ) : null}
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
