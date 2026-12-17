import type { Metadata } from "next";
import { jsonLdString, restaurantJsonLd } from "@/lib/seo";
import { Breakfast } from "@/components/home/Breakfast";
import { FindUs } from "@/components/home/FindUs";
import { Hero } from "@/components/home/Hero";
import { Specials } from "@/components/home/Specials";
import { SteppedArches } from "@/components/home/SteppedArches";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(restaurantJsonLd()) }}
      />
      <Hero />
      <SteppedArches />
      <Breakfast />
      <Specials />
      <FindUs />
    </>
  );
}
