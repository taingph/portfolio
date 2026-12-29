import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
});

export const metadata: Metadata = {
  title: "Tai Nguyen Phu — LLM & AI Agent Engineer",
  description:
    "LLM and AI Agent Engineer building reliable agentic RAG systems, multimodal document intelligence, and applied AI products.",
  openGraph: {
    title: "Tai Nguyen Phu — LLM & AI Agent Engineer",
    description:
      "LLM and AI Agent Engineer building reliable agentic RAG systems, multimodal document intelligence, and applied AI products.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
    >
      <body>
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
