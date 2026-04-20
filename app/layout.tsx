import type { Metadata } from "next";
import { Young_Serif, Manrope } from "next/font/google";
import "./globals.css";

const youngSerif = Young_Serif({
  weight: "400",
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Christopher Nelson Roofing — Tulare County's Family Roofer Since 2007",
  description:
    "Family-owned roofing in Tulare, CA. Christopher answers his own phone. Composition, metal, tile, flat roofs, and seamless gutters — 18+ years of craftsmanship across the southern San Joaquin Valley.",
  openGraph: {
    title: "Christopher Nelson Roofing — Tulare, CA",
    description:
      "Family roofer. 18+ years. Composition, metal, tile, flat. Tulare County.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${youngSerif.variable} ${manrope.variable} antialiased`}>
        <a href="#main" className="skip-link">Skip to main content</a>
        {children}
      </body>
    </html>
  );
}
