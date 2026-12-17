import { Suspense } from "react";
import { Section } from "@/components/Section";
import { LiveSpecialsList } from "./LiveLists";
import { SpecialsList } from "./SpecialsList";

export function Specials() {
  return (
    <Section>
      <h2 data-reveal className="mb-8 text-[2.75rem] md:text-[3.5rem]">
        Specials, 11 to 2
      </h2>

      <div data-reveal>
        <Suspense fallback={<SpecialsList initial={null} />}>
          <LiveSpecialsList />
        </Suspense>
      </div>
    </Section>
  );
}
