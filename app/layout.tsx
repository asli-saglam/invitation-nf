import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Great_Vibes } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap"
});

const script = Great_Vibes({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  variable: "--font-script",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Nazlı & Fatih | Nişan Davetiyesi",
  description: "Nazlı ve Fatih'in nişan davetiyesi · 10 Mart 2027 · Ordu",
};

export const viewport: Viewport = { themeColor: "#4b1724" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr" className={`${serif.variable} ${script.variable}`}>
      <body>{children}</body>
    </html>
  );
}
