import type { Metadata } from "next";
import { Playfair_Display, Lora } from "next/font/google";
import "./globals.css";
import { SITE } from "@/data/site";
import { RestaurantJsonLd } from "@/components/JsonLd";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileOrderBar } from "@/components/MobileOrderBar";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: {
    default: `${SITE.name} | Wood-Fired Brick Oven Pizza in Red Hook, NY`,
    template: `%s | ${SITE.name} — Red Hook, NY`,
  },
  description: SITE.description,
  keywords: [
    "brick oven pizza Red Hook NY",
    "wood fired pizza Red Hook",
    "Lucoli Red Hook",
    "vegan pizza Red Hook NY",
    "folded pizza Lucoli",
    "pizza near Bard College",
    "takeout pizza 12571",
    "Hudson Valley artisanal pizza",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.domain,
    siteName: SITE.fullName,
    title: `${SITE.name} | Wood-Fired Brick Oven Pizza in Red Hook, NY`,
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | Wood-Fired Brick Oven Pizza in Red Hook, NY`,
    description: SITE.description,
  },
  alternates: {
    canonical: SITE.domain,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${lora.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#f4ede0] text-[#1e1814] pb-16 md:pb-0 selection:bg-[#9c3219] selection:text-white">
        <RestaurantJsonLd />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileOrderBar />
      </body>
    </html>
  );
}
