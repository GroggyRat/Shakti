import type { Metadata } from "next";
import { Section } from "@/components/Section";

export const metadata: Metadata = { title: "Contact" };

// TODO (step 4): build this page from content/menu.ts and content/site.ts.
export default function ContactPage() {
  return (
    <Section>
      <h1 className="text-5xl md:text-6xl">Contact</h1>
    </Section>
  );
}
