import type { Metadata, Viewport } from "next";
import { Alegreya, Alegreya_SC, Alegreya_Sans } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

/** One superfamily: Alegreya sets display and reading text, Alegreya SC the rubrics, Alegreya Sans the interface. */
const display = Alegreya({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const smallCaps = Alegreya_SC({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-sc", display: "swap" });
const sans = Alegreya_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: site.url ? new URL(site.url) : undefined,
  title: "Saint Central — A little prayer goes a long way.",
  description: site.description,
  applicationName: site.name,
  publisher: site.company,
  ...(site.url ? { alternates: { canonical: site.url } } : {}),
  icons: { icon: "/app-icon.png", apple: "/app-icon.png" },
  openGraph: {
    title: "Saint Central — A little prayer goes a long way.",
    description: site.description,
    type: "website",
    locale: "en_US",
    siteName: site.name,
    ...(site.url ? { url: site.url, images: [{ url: "/app-icon.png", width: 1254, height: 1254, alt: "The Saint Central candle" }] } : {})
  },
  twitter: { card: "summary", title: site.name, description: site.description }
};

export const viewport: Viewport = { themeColor: "#14182a", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${smallCaps.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
