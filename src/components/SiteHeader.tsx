"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const NAV = [
  { href: "#leistungen", label: "Leistungen" },
  { href: "#ablauf", label: "Ablauf" },
  { href: "#referenzen", label: "Referenzen" },
  { href: "#buero", label: "Büro" },
  { href: "#kontakt", label: "Kontakt" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="flex items-center justify-between px-5 py-6 md:px-10">
        <a
          href="#top"
          className="font-display text-lg leading-none font-medium tracking-tight text-chalk"
        >
          MERTENS
          <span className="text-signal">.</span>
          <span className="label ml-2 hidden align-middle sm:inline">
            Kfz-Sachverständige
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Hauptnavigation">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="label transition-colors hover:text-chalk"
            >
              [&nbsp;{item.label}&nbsp;]
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="label flex items-center gap-2 md:hidden"
        >
          [&nbsp;{open ? "Schliessen" : "Menü"}&nbsp;]
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-nav"
            aria-label="Hauptnavigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ type: "spring", visualDuration: 0.32, bounce: 0 }}
            className="overflow-hidden border-y border-line bg-carbon/95 backdrop-blur-md md:hidden"
          >
            <ul className="flex flex-col px-5 py-2">
              {NAV.map((item) => (
                <li key={item.href} className="border-b border-line last:border-0">
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block py-4 font-display text-xl text-chalk"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
