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
      <body>{children}</body>
    </html>
  );
}
