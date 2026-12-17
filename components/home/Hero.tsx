import { Suspense } from "react";
import { ArchFrame } from "@/components/ArchFrame";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { dosa, formatPrice, vada } from "@/content/menu";
import { site } from "@/content/site";
import { HeroArt } from "@/components/hero3d/HeroArt";
import { LiveBadge, LiveNowLine } from "./LiveStatus";
import { StatusBadgePlaceholder } from "./StatusBadge";

const dosaFrom = Math.min(
  ...dosa.items.flatMap((i) => (i.price === undefined ? [] : [i.price])),
);
const meduVada = vada.items.find((i) => i.name === "Medu Vada");

export function Hero() {
  return (
    <section data-track-place="hero" className="py-12 md:py-20">
      <Container className="grid items-center gap-12 md:grid-cols-[1.08fr_0.92fr] md:gap-16">
        <div>
          <Suspense fallback={<StatusBadgePlaceholder />}>
            <LiveBadge />
          </Suspense>

          <h1 className="mt-6 font-display-italic text-[4.5rem] leading-[0.95] italic sm:text-[6rem] lg:text-[7.5rem]">
            Vanakkam.
          </h1>

          <p className="mt-6 max-w-[34rem] text-lg text-ink-soft md:text-xl">
            Dosa from {formatPrice(dosaFrom)}, four medu vada for{" "}
            {formatPrice(meduVada?.price ?? 0)}. All vegetarian, on Howell Road
            next door to the Sangam Temple.
          </p>

          <div className="mt-4 min-h-7">
            <Suspense fallback={null}>
              <LiveNowLine />
            </Suspense>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Button href={site.directionsUrl}>Get directions</Button>
            <Button href={site.phone.tel} variant="secondary">
              Call {site.phone.display}
            </Button>
          </div>
        </div>

        <ArchFrame
          fill
          className="mx-auto aspect-[3/4] w-full max-w-[300px] md:max-w-[440px]"
        >
          {/* 3D chilli on capable devices, flat SVG chilli otherwise */}
          <HeroArt />
        </ArchFrame>
      </Container>
    </section>
  );
}
