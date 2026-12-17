import Link from "next/link";
import { ArchFrame } from "@/components/ArchFrame";
import { Section } from "@/components/Section";
import { breakfast, formatPrice } from "@/content/menu";
import { images } from "@/content/site";

const thaaliPrice = breakfast.items[0]?.price;

export function Breakfast() {
  return (
    <Section band>
      <div className="grid items-center gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
        <ArchFrame
          image={{
            ...images.podiIdli,
            sizes: "(min-width: 768px) 380px, 300px",
          }}
          className="mx-auto aspect-[4/5] w-full max-w-[300px] md:max-w-[380px]"
        />

        <div data-reveal>
          <h2 className="text-[2.75rem] md:text-[3.5rem]">
            Breakfast, 9 to 11
          </h2>
          <p className="mt-4 text-lg text-ink-soft md:text-xl">
            Any morning thaali is{" "}
            {thaaliPrice !== undefined ? formatPrice(thaaliPrice) : ""} and
            comes with sambar and chutney.
          </p>

          <ul className="mt-8 border-t border-gold/30">
            {breakfast.items.map((item) => (
              <li
                key={item.name}
                className="flex items-baseline gap-4 border-b border-gold/30 py-4"
              >
                <span className="w-20 shrink-0 font-bold text-ink sm:w-24">
                  {item.name}
                </span>
                <span className="flex-1 text-ink-soft">{item.includes}</span>
                {item.price !== undefined && (
                  <span className="font-semibold text-gold-text tabular-nums">
                    {formatPrice(item.price)}
                  </span>
                )}
              </li>
            ))}
          </ul>

          <Link
            href="/menu"
            className="mt-7 inline-flex min-h-11 items-center font-bold text-gold-text underline decoration-gold/50 underline-offset-[6px] hover:text-gold-hover hover:decoration-gold-hover"
          >
            Full menu and prices
          </Link>
        </div>
      </div>
    </Section>
  );
}
