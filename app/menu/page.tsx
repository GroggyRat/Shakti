import type { Metadata } from "next";
import { openGraphFor } from "@/lib/seo";
import { MenuView } from "@/components/analytics/MenuView";
import { Container } from "@/components/Container";
import { MenuRow } from "@/components/MenuRow";
import {
  categories,
  specials,
  specialsInfo,
  type Category,
} from "@/content/menu";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Menu",
  alternates: { canonical: "/menu" },
  openGraph: openGraphFor("/menu"),
};

const DAY = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const orderedSpecials = [...specials].sort(
  (a, b) => ((a.day + 6) % 7) - ((b.day + 6) % 7),
);

// Specials sit after lunch plates, in serving order.
const SPECIALS_ID = "specials";
const lunchIndex = categories.findIndex((c) => c.id === "lunch");
const links = [
  ...categories.slice(0, lunchIndex + 1),
  { id: SPECIALS_ID, name: "Specials" },
  ...categories.slice(lunchIndex + 1),
];

export default function MenuPage() {
  return (
    <>
      <MenuView />
      <Container className="pt-12 md:pt-16 print:pt-0">
        <h1 className="text-[3.5rem] md:text-[4.5rem] print:text-[2.25rem]">
          Menu
        </h1>
        <p className="mt-3 text-lg text-ink-soft md:text-xl print:mt-1 print:text-base">
          Prices in Fiji dollars. All vegetarian. Order by phone on{" "}
          <a
            href={site.phone.tel}
            className="whitespace-nowrap text-gold-text underline decoration-gold/50 underline-offset-4 hover:text-gold-hover"
          >
            {site.phone.display}
          </a>
          .
        </p>
      </Container>

      <nav
        aria-label="Menu sections"
        className="sticky top-0 z-30 mt-8 border-y border-gold/25 bg-page print:hidden"
      >
        <Container>
          <ul className="-mx-6 flex [scrollbar-width:none] gap-1 overflow-x-auto px-6">
            {links.map((c) => (
              <li key={c.id} className="shrink-0">
                <a
                  href={`#${c.id}`}
                  className="inline-flex min-h-12 items-center px-2.5 text-[0.95rem] font-semibold whitespace-nowrap text-ink-soft hover:text-gold-hover"
                >
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      <Container className="py-12 md:py-16 print:py-4">
        <div className="grid gap-x-16 gap-y-14 md:grid-cols-2 print:grid-cols-3 print:gap-x-8 print:gap-y-4">
          {categories.slice(0, lunchIndex + 1).map((c) => (
            <CategoryBlock key={c.id} category={c} />
          ))}

          <section
            id={SPECIALS_ID}
            aria-labelledby={`${SPECIALS_ID}-h`}
            className="scroll-mt-16 break-inside-avoid print:mb-3.5"
          >
            <CategoryHeading
              id={`${SPECIALS_ID}-h`}
              name="Specials"
              served={specialsInfo.served}
            />
            <ul className="border-t border-gold/30">
              {orderedSpecials.map((s) => (
                <MenuRow key={s.name} item={s} label={DAY[s.day]} />
              ))}
            </ul>
            <p className="mt-3 text-ink-quiet">{specialsInfo.noSpecialDays}</p>
          </section>

          {categories.slice(lunchIndex + 1).map((c) => (
            <CategoryBlock key={c.id} category={c} />
          ))}
        </div>
      </Container>
    </>
  );
}

function CategoryBlock({ category: c }: { category: Category }) {
  return (
    <section
      id={c.id}
      aria-labelledby={`${c.id}-h`}
      className="scroll-mt-16 break-inside-avoid print:mb-3.5"
    >
      <CategoryHeading
        id={`${c.id}-h`}
        name={c.name}
        served={c.served}
        note={c.note}
      />
      <ul className="border-t border-gold/30">
        {c.items.map((item) => (
          <MenuRow key={item.name} item={item} />
        ))}
      </ul>
    </section>
  );
}

function CategoryHeading({
  id,
  name,
  served,
  note,
}: {
  id: string;
  name: string;
  served: string;
  note?: string;
}) {
  return (
    <div className="mb-4 print:mb-1.5">
      <h2
        id={id}
        className="text-[2.25rem] md:text-[2.5rem] print:text-[1.45rem]"
      >
        {name}
      </h2>
      <p className="mt-1 text-ink-soft">
        <span className="font-semibold text-gold-text">{served}</span>
        {note && <span>. {note}</span>}
      </p>
    </div>
  );
}
