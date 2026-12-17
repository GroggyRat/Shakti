import { Suspense } from "react";
import { Section } from "@/components/Section";
import { LiveSpecialsList } from "./LiveLists";
import { SpecialsList } from "./SpecialsList";

export function Specials() {
  return (
    <Section>
      <div
        data-reveal
        className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-10"
      >
        <h2 className="shrink-0 text-[2.75rem] md:text-[3.5rem]">
          Specials, 11 to 2
        </h2>
        <p className="text-lg text-ink-soft md:pb-2">
          Wednesday and Thursday have none, the full menu is on.
        </p>
      </div>

      <div data-reveal>
        <Suspense fallback={<SpecialsList initial={null} />}>
          <LiveSpecialsList />
        </Suspense>
      </div>
    </Section>
  );
}
