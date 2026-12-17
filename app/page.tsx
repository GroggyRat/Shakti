import { ArchFrame } from "@/components/ArchFrame";
import { Button } from "@/components/Button";
import { ChilliMark } from "@/components/ChilliMark";
import { Section } from "@/components/Section";
import { site } from "@/content/site";

// Step 1 shell. The full home page (badge, hero copy, stepped arches,
// breakfast, specials, find us) is built in step 3 from
// design/home-reference.html.
export default function Home() {
  return (
    <Section>
      <div className="grid items-center gap-12 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h1 className="text-[4.5rem] italic md:text-[7.5rem]">Vanakkam.</h1>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={site.directionsUrl}>Get directions</Button>
            <Button href={site.phone.tel} variant="secondary">
              Call {site.phone.display}
            </Button>
          </div>
        </div>

        <ArchFrame
          fill
          className="mx-auto aspect-[3/4] w-full max-w-[300px] md:max-w-[420px]"
        >
          <div className="flex h-full items-center justify-center">
            <ChilliMark className="h-1/2 w-auto" />
          </div>
        </ArchFrame>
      </div>
    </Section>
  );
}
