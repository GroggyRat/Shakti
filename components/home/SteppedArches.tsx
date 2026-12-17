import { ArchFrame } from "@/components/ArchFrame";
import { Section } from "@/components/Section";
import { images, type SiteImage } from "@/content/site";

// Three arches that step down left to right, like the painted arches on
// Shakti's dining room wall. Not an even row.
const arches: { image: SiteImage; flex: number; border: number }[] = [
  { image: images.interior, flex: 1.25, border: 1 },
  { image: images.dosaSpread, flex: 1.05, border: 0.7 },
  { image: images.vadaTable, flex: 0.85, border: 0.4 },
];

export function SteppedArches() {
  return (
    <Section>
      <div className="grid items-end gap-10 md:grid-cols-[1.55fr_1fr] md:gap-14">
        <div className="flex items-end gap-3 sm:gap-5">
          {arches.map(({ image, flex, border }) => (
            <ArchFrame
              key={image.src}
              image={{
                ...image,
                sizes:
                  "(min-width: 1160px) 260px, (min-width: 768px) 22vw, 33vw",
              }}
              borderOpacity={border}
              className="aspect-[3/5] min-w-0"
              style={{ flex }}
            />
          ))}
        </div>

        <div className="space-y-5 text-lg text-ink-soft md:pb-4 md:text-xl">
          <p>
            The arches are from the dining room wall. Each one holds a painting,
            and the first is a Kathakali dancer.
          </p>
          <p>
            Eat in at the green booths or take it away. Card and M-PAiSA are
            fine.
          </p>
        </div>
      </div>
    </Section>
  );
}
