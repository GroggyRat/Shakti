import type { Metadata } from "next";
import { openGraphFor } from "@/lib/seo";
import { Container } from "@/components/Container";
import { FindUs } from "@/components/home/FindUs";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  alternates: { canonical: "/contact" },
  openGraph: openGraphFor("/contact"),
};

export default function ContactPage() {
  return (
    <>
      <Container className="py-12 md:py-16">
        <h1 className="text-[3.5rem] md:text-[4.5rem]">Contact</h1>
        <p className="mt-4 text-lg text-ink-soft md:text-xl">
          Call{" "}
          <a
            href={site.phone.tel}
            className="font-semibold whitespace-nowrap text-gold-text underline decoration-gold/50 underline-offset-4 hover:text-gold-hover"
          >
            {site.phone.display}
          </a>{" "}
          for orders and group pre-orders. Plus Code {site.plusCode}.
        </p>
      </Container>
      <FindUs priority />
    </>
  );
}
