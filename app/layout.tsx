import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import { ADXVERSE, SITE_URL } from "@/lib/site";
import { Header } from "@/components/navigation/Header";
import { Footer } from "@/components/navigation/Footer";
import { AdxBotWidget } from "@/components/chatbot/AdxBotWidget";
import { AnalyticsScripts } from "@/components/analytics/AnalyticsScripts";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { CinemaPreloader } from "@/components/motion/CinemaPreloader";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { ScrollTelemetry } from "@/components/motion/ScrollTelemetry";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/schema/jsonld";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#070708",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ADXverse | Building Businesses. Creating Technology. Scaling Innovation.",
    template: "%s",
  },
  description: ADXVERSE.description,
  applicationName: ADXVERSE.name,
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#070708] font-sans text-[#F2EFE9] antialiased selection:bg-[#D4AF37]/30 selection:text-white">
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        {/* Subtle 35mm cinema grain overlay */}
        <div className="film-grain pointer-events-none fixed inset-0 z-[60]" aria-hidden="true" />
        <CinemaPreloader />
        <SmoothScrollProvider>
          <Header />
          <ScrollTelemetry />
          <CustomCursor />
          <main id="main-content" className="min-h-screen">
            {children}
          </main>
          <Footer />
        </SmoothScrollProvider>
        <AdxBotWidget />
        <AnalyticsScripts />
      </body>
    </html>
  );
}
