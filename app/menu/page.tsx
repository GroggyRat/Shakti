import type { Metadata } from "next";
import { Section } from "@/components/Section";

export const metadata: Metadata = { title: "Menu" };

// TODO (step 4): build this page from content/menu.ts and content/site.ts.
export default function MenuPage() {
  return (
    <Section>
      <h1 className="text-5xl md:text-6xl">Menu</h1>
    </Section>
  );
}
