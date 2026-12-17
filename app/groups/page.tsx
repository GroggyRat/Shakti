import type { Metadata } from "next";
import { openGraphFor } from "@/lib/seo";
import { Button } from "@/components/Button";
import { MenuRow } from "@/components/MenuRow";
import { Section } from "@/components/Section";
import { formatPrice, preOrder } from "@/content/menu";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Groups and catering",
  alternates: { canonical: "/groups" },
  openGraph: openGraphFor("/groups"),
};

const price = preOrder.items[0]?.price;

export default function GroupsPage() {
  return (
    <Section data-track-place="groups">
      <div className="grid gap-12 md:grid-cols-[1fr_1fr] md:gap-16">
        <div>
          <h1 className="text-[3.5rem] md:text-[4.5rem]">
            Groups and catering
          </h1>
          <p className="mt-6 text-lg text-ink-soft md:text-xl">
            Rice dishes for groups are made to pre-order
            {price !== undefined ? `, ${formatPrice(price)} each` : ""}. Orders
            are by phone only.
          </p>
          {/* TODO: minimum order and how much notice Shakti needs */}
          <p className="mt-4 text-lg text-ink-soft md:text-xl">
            For catering, call and tell Shakti how many people and when.
          </p>

          <Button
            href={site.phone.tel}
            className="mt-9 w-full px-8 py-4 text-lg sm:w-auto"
          >
            Call {site.phone.display} to pre-order
          </Button>
        </div>

        <div>
          <h2 className="mb-4 text-[2.25rem] md:text-[2.5rem]">
            {preOrder.name}
          </h2>
          <ul className="border-t border-gold/30">
            {preOrder.items.map((item) => (
              <MenuRow key={item.name} item={item} />
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
