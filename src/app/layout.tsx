import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://example.de"),
  title: {
    default: "Kfz-Sachverständigenbüro — Unabhängige Gutachten",
    template: "%s — Kfz-Sachverständigenbüro",
  },
  description:
    "Unabhängiger Kfz-Sachverständiger für Unfallschäden, Wertgutachten, Kaufberatung und Oldtimer. Gutachten für Versicherungen, Rechtsanwälte und Privatpersonen.",
  keywords: [
    "Kfz-Gutachter",
    "Kfz-Sachverständiger",
    "Unfallgutachten",
    "Wertgutachten",
    "Oldtimer-Gutachten",
    "Schadensgutachten",
  ],
  openGraph: {
    type: "website",
    locale: "de_DE",
    title: "Kfz-Sachverständigenbüro — Unabhängige Gutachten",
    description:
      "Unfallschäden, Wertermittlung, Kaufberatung und Oldtimer. Beweissicher dokumentiert, gerichtsfest formuliert.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="de"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-void">
        <div className="grain-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
