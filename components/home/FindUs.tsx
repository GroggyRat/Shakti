import Image from "next/image";
import { Suspense } from "react";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { images, site } from "@/content/site";
import { HoursTable } from "./HoursTable";
import { LiveHoursTable } from "./LiveLists";
import { ReviewsLine } from "./ReviewsLine";

const { storefront } = images;

/**
 * The Find us block. On /contact it follows the page's h1, so the storefront
 * photo is in the first screen there and loads with priority.
 */
export function FindUs({
  id = "find-us",
  priority = false,
}: {
  id?: string;
  priority?: boolean;
}) {
  return (
    <section
      id={id}
      data-track-place="find-us"
      className="bg-band pb-14 md:pb-20"
    >
      {/* Never in an arch: full width so the sign is recognisable */}
      <Image
        src={storefront.src}
        alt={storefront.alt}
        width={storefront.width}
        height={storefront.height}
        sizes="100vw"
        priority={priority}
        className="h-[420px] w-full object-cover md:h-[600px]"
        style={{ objectPosition: storefront.position }}
      />

      <Container className="mt-12 grid gap-10 md:mt-16 md:grid-cols-2 md:gap-16">
        <div>
          <h2 className="text-[2.75rem] md:text-[3.5rem]">
            {site.address.street}, {site.address.suburb}
          </h2>
          <p className="mt-4 text-lg text-ink-soft md:text-xl">
            {site.address.landmark}. From the road you&apos;ll see gold lotuses
            on the glass and &ldquo;Vanakkam&rdquo; above the door. There&apos;s
            parking nearby.
          </p>
        </div>

        <div>
          <Suspense fallback={<HoursTable initial={null} />}>
            <LiveHoursTable />
          </Suspense>
          <p className="mt-4 text-ink-quiet">Public holidays, call first.</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={site.directionsUrl}>Get directions</Button>
            <Button href={site.phone.tel} variant="secondary">
              Call {site.phone.display}
            </Button>
          </div>
          <ReviewsLine />
        </div>
      </Container>
    </section>
  );
}
