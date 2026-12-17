import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Mulish } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ClickTracking } from "@/components/analytics/ClickTracking";
import { CookieNotice } from "@/components/CookieNotice";
import { RevealObserver } from "@/components/RevealObserver";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileBar } from "@/components/MobileBar";
import { site } from "@/content/site";
import { description, openGraphFor, shareImage } from "@/lib/seo";
import "./globals.css";

// Headings. Only used below the hero on most pages, so not preloaded.
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500"],
  style: ["normal"],
  display: "swap",
  preload: false,
});

// The hero's italic "Vanakkam.": preloaded for the first paint.
const cormorantItalic = Cormorant_Garamond({
  variable: "--font-cormorant-italic",
  subsets: ["latin"],
  weight: ["500"],
  style: ["italic"],
  display: "swap",
});

const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  // Stop iOS Safari turning the address into a Maps link with its own
  // dotted underline. Phone numbers are already real tel: links.
  formatDetection: { address: false, telephone: false, email: false },
  metadataBase: new URL(site.url),
  title: {
    default: "Shakti Veg. Restaurant · South Indian in Samabula, Suva",
    template: "%s · Shakti Veg. Restaurant, Suva",
  },
  description,
  applicationName: site.name,
  openGraph: openGraphFor("/"),
  twitter: { card: "summary_large_image", images: [shareImage] },
};

export const viewport: Viewport = {
  themeColor: "#1d0d06",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-FJ"
      className={`${cormorant.variable} ${cormorantItalic.variable} ${mulish.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col pb-[76px] md:pb-0">
        <a
          href="#main"
          className="sr-only rounded-btn bg-gold px-4 py-2 font-bold text-page focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileBar />
        <Analytics />
        <ClickTracking />
        <RevealObserver />
        <CookieNotice />
      </body>
    </html>
  );
}
