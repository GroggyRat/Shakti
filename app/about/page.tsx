import type { Metadata } from "next";
import { Section } from "@/components/Section";

export const metadata: Metadata = { title: "About" };

// TODO (step 4): build this page from content/menu.ts and content/site.ts.
export default function AboutPage() {
  return (
    <Section>
      <h1 className="text-5xl md:text-6xl">About</h1>
    </Section>
  );
}
