import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KŌREN",
  description:
    "Contemporary Japanese dining. A seat at our table, from the first cut of sashimi to the last drop of broth.",
  robots: { index: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Critical images must show on open, not pop in after JS loads */}
        <link rel="preload" as="image" href="/ko-res/img/hero.svg" fetchPriority="high" />
        <link rel="preload" as="image" href="/ko-res/img/people0.svg" />
        <link rel="preload" as="image" href="/ko-res/img/food0.svg" />
        <link rel="preload" as="image" href="/ko-res/img/food3.svg" />
        <link rel="preload" as="image" href="/ko-res/img/food2.svg" />
        <link rel="preload" as="image" href="/ko-res/img/food1.svg" />
      </head>
      <body>{children}</body>
    </html>
  );
}
