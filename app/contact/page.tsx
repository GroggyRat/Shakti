import type { Metadata } from "next";
import Image from "next/image";
import { Suspense, type CSSProperties } from "react";
import { openGraphFor } from "@/lib/seo";
import { ArchFrame } from "@/components/ArchFrame";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { HoursTable } from "@/components/home/HoursTable";
import { LiveHoursTable } from "@/components/home/LiveLists";
import { LiveBadge } from "@/components/home/LiveStatus";
import { ReviewsLine } from "@/components/home/ReviewsLine";
import { SocialLinks } from "@/components/SocialLinks";
import { StatusBadgePlaceholder } from "@/components/home/StatusBadge";
import { images, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  alternates: { canonical: "/contact" },
  openGraph: openGraphFor("/contact"),
};

const { storefront, interior } = images;

// "Cash, card and M-PAiSA"
const payment = site.payment
  .map((p, i) => (i > 0 && p === "Card" ? "card" : p))
  .join(", ")
  .replace(/, ([^,]*)$/, " and $1")
  // Keep "M-PAiSA" on one line
  .replace("-", "\u2011");

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export default function ContactPage() {
  return (
    <>
      <section data-track-place="contact" className="py-12 md:py-20">
        <Container className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <div className="rise-in">
              <Suspense fallback={<StatusBadgePlaceholder />}>
                <LiveBadge />
              </Suspense>
            </div>

            <h1
              style={delay(90)}
              className="rise-in mt-6 font-display-italic text-[3.75rem] leading-[0.95] italic sm:text-[4.5rem] lg:text-[5.5rem]"
            >
              Call{" "}
              <a
                href={site.phone.tel}
                className="whitespace-nowrap text-gold-text hover:text-gold-hover"
              >
                {site.phone.display}
              </a>
              .
            </h1>

            <p
              style={delay(180)}
              className="rise-only mt-6 max-w-[30rem] text-lg text-ink-soft md:text-xl"
            >
              Orders and group pre-orders are by phone. Or come in: Shakti is on
              Howell Road in Samabula, next door to the Sangam Temple.
            </p>

            <div
              style={delay(260)}
              className="rise-in mt-8 flex flex-wrap gap-3"
            >
              <Button href={site.directionsUrl}>Get directions</Button>
              <Button href={site.phone.tel} variant="secondary">
                Call {site.phone.display}
              </Button>
            </div>
          </div>

          {/* Never in an arch. Shown near its own 860px width so it stays sharp. */}
          <div
            style={delay(200)}
            className="rise-only rounded-[4px] border border-gold p-1.5 md:p-2"
          >
            <Image
              src={storefront.src}
              alt={storefront.alt}
              width={storefront.width}
              height={storefront.height}
              priority
              sizes="(min-width: 1160px) 540px, (min-width: 768px) 46vw, 100vw"
              className="aspect-[5/4] w-full rounded-[2px] object-cover"
              style={{ objectPosition: storefront.position }}
            />
          </div>
        </Container>
      </section>

      <Section band>
        <div
          data-reveal
          data-track-place="find-us"
          className="grid gap-10 md:grid-cols-2 md:gap-16"
        >
          <div>
            <h2 className="text-[2.75rem] md:text-[3.5rem]">
              {site.address.street}, {site.address.suburb}
            </h2>
            <p className="mt-4 text-lg text-ink-soft md:text-xl">
              {site.address.landmark}. From the road you&apos;ll see the Shakti
              sign, gold lotuses on the glass and &ldquo;Vanakkam&rdquo; above
              the door. There&apos;s parking nearby.
            </p>
            <p className="mt-4 text-ink-quiet">Plus Code {site.plusCode}.</p>
            <SocialLinks className="mt-4 text-ink-soft" />
            <ReviewsLine />
          </div>

          <div>
            <Suspense fallback={<HoursTable initial={null} />}>
              <LiveHoursTable />
            </Suspense>
            <p className="mt-4 text-ink-quiet">Public holidays, call first.</p>
          </div>
        </div>
      </Section>

      {/* TODO: the owner's or chef's story, once Shakti sends it. It brings
          /about back. Don't write one. */}
      <Section>
        <div className="grid items-center gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <ArchFrame
            image={{ ...interior, sizes: "(min-width: 768px) 380px, 300px" }}
            className="mx-auto aspect-[3/4] w-full max-w-[300px] md:max-w-[380px]"
          />

          <div data-reveal>
            <h2 className="text-[2.75rem] md:text-[3.5rem]">Inside</h2>
            <div className="mt-4 space-y-5 text-lg text-ink-soft md:text-xl">
              <p>
                Green booths, rattan pendant lamps and timber walls. The arches
                on the dining room wall each hold a painting, and the first is a
                Kathakali dancer.
              </p>
              <p>Eat in or take it away. {payment} are all fine.</p>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
