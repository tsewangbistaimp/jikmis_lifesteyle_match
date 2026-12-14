import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans, Mukta } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale } from "next-intl/server";
import { DemoBanner } from "@/components/DemoBanner";
import "./globals.css";

// Fonts from the prototype's style guide. Mukta covers Nepali (Devanagari).
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], style: ["normal", "italic"], variable: "--font-cormorant" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });
const mukta = Mukta({ subsets: ["devanagari", "latin"], weight: ["400", "600", "700"], variable: "--font-mukta" });

export const metadata: Metadata = {
  title: { default: "Jikmis LifeMatch", template: "%s · Jikmis LifeMatch" },
  description: "Book the Jikmis flats in Boudha by the night or the month, with a lifestyle match score for each flat.",
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#263D32",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  return (
    <html lang={locale} className={`${cormorant.variable} ${dmSans.variable} ${mukta.variable}`}>
      <body>
        <NextIntlClientProvider>
          <DemoBanner />
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
