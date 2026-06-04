import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Rubber Pros | Seamless Rubber Paving & Surfacing",
  description:
    "Rubber Pros installs premium poured rubber surfacing for driveways, playgrounds, pool decks, courts and community spaces. Eco-friendly, slip-resistant, and built to last.",
  keywords: [
    "rubber paving",
    "rubber surfacing",
    "playground surfacing",
    "poured rubber",
    "driveway resurfacing",
  ],
  openGraph: {
    title: "Rubber Pros | Seamless Rubber Paving & Surfacing",
    description:
      "Premium poured rubber surfacing built to last. Eco-friendly, slip-resistant, and beautiful.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-cream text-ink">{children}</body>
    </html>
  );
}
