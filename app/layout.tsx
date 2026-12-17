import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Mulish } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileBar } from "@/components/MobileBar";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500"],
  style: ["normal", "italic"],
  display: "swap",
});

const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shakti.com.fj"),
  title: {
    default: "Shakti Veg. Restaurant · South Indian in Samabula, Suva",
    template: "%s · Shakti Veg. Restaurant, Suva",
  },
  // TODO (step 6): final 150-character description, Open Graph image,
  // canonical URLs, favicons from the traced chilli.
};

export const viewport: Viewport = {
  themeColor: "#1d0d06",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-FJ"
      className={`${cormorant.variable} ${mulish.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col pb-[76px] md:pb-0">
        <a
          href="#main"
          className="rounded-btn bg-gold text-page sr-only px-4 py-2 font-bold focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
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
      </body>
    </html>
  );
}
