import type { Metadata } from "next";
import { openGraphFor } from "@/lib/seo";
import Link from "next/link";
import { ArchFrame } from "@/components/ArchFrame";
import { Section } from "@/components/Section";
import { images, site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "/about" },
  openGraph: openGraphFor("/about"),
};

// "Cash, card and M-PAiSA"
const payment = site.payment
  .map((p, i) => (i > 0 && p === "Card" ? "card" : p))
  .join(", ")
  .replace(/, ([^,]*)$/, " and $1");

// "next door to the Sangam Temple"
const landmark =
  site.address.landmark.charAt(0).toLowerCase() +
  site.address.landmark.slice(1);

export default function AboutPage() {
  return (
    <>
      <Section>
        <div className="grid items-center gap-12 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
          <ArchFrame
            image={{
              ...images.interior,
              priority: true,
              sizes: "(min-width: 768px) 420px, 300px",
            }}
            className="mx-auto aspect-[3/4] w-full max-w-[300px] md:max-w-[420px]"
          />

          <div>
            <h1 className="text-[3.5rem] md:text-[4.5rem]">The room</h1>
            <div className="mt-6 space-y-5 text-lg text-ink-soft md:text-xl">
              <p>
                Green booths, rattan pendant lamps and timber walls. Shakti
                cooks South Indian food and all of it is vegetarian.
              </p>
              <p>
                The arches on the dining room wall each hold a painting. The
                first is a Kathakali dancer.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* TODO: the owner's or chef's story, once Shakti sends it. Don't write one. */}

      <Section band>
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="text-[2.5rem] md:text-[3rem]">
              Eat in or take away
            </h2>
            <p className="mt-4 text-lg text-ink-soft md:text-xl">
              Sit at the booths, or call {site.phone.display} to order and pick
              it up. The full{" "}
              <Link
                href="/menu"
                className="text-gold-text underline decoration-gold/50 underline-offset-4 hover:text-gold-hover"
              >
                menu and prices
              </Link>{" "}
              are online.
            </p>
          </div>
          <div>
            <h2 className="text-[2.5rem] md:text-[3rem]">Paying</h2>
            <p className="mt-4 text-lg text-ink-soft md:text-xl">
              {payment} are all fine. There&apos;s parking nearby, and Shakti is{" "}
              <Link
                href="/contact"
                className="text-gold-text underline decoration-gold/50 underline-offset-4 hover:text-gold-hover"
              >
                {landmark}
              </Link>
              .
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
