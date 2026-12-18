import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jagaban AI Chart Scanner — Forex & Crypto Trading Scanner",
  description: "Upload any Forex or Crypto chart and get BUY/SELL, Entry, SL, TP, confidence score, LIMIT vs STOP broker plan and a 50-year trader breakdown. Plus one-tap live market scans with real prices.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#05070d] text-slate-100 antialiased">{children}</body>
    </html>
  );
}
