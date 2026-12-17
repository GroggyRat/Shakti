import type { Metadata } from "next";
import { ArchFrame } from "@/components/ArchFrame";
import { Button } from "@/components/Button";
import { Section } from "@/components/Section";
import { HeroEmblem } from "@/components/home/HeroEmblem";

export const metadata: Metadata = {
  title: "Page not found",
};

/** Shown for any address the site doesn't have. */
export default function NotFound() {
  return (
    <Section data-track-place="not-found">
      <div className="grid items-center gap-12 md:grid-cols-[1.08fr_0.92fr] md:gap-16">
        <div>
          <h1 className="rise-in font-display-italic text-[3.5rem] leading-[1] italic md:text-[5rem]">
            That page isn&apos;t here.
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg text-ink-soft md:text-xl">
            The address may have a typo, or the page has moved. The menu is
            still here, and so is Shakti, at 45 Howell Road next door to the
            Sangam Temple.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/menu">See the menu</Button>
            <Button href="/" variant="secondary">
              Home
            </Button>
          </div>
        </div>

        <ArchFrame
          fill
          reveal={false}
          className="mx-auto hidden aspect-[3/4] w-full max-w-[340px] md:block"
        >
          <HeroEmblem sign={null} />
        </ArchFrame>
      </div>
    </Section>
  );
}
