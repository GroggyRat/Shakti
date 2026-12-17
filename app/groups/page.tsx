import type { Metadata } from "next";
import { Section } from "@/components/Section";

export const metadata: Metadata = { title: "Groups and catering" };

// TODO (step 4): build this page from content/menu.ts and content/site.ts.
export default function GroupsPage() {
  return (
    <Section>
      <h1 className="text-5xl md:text-6xl">Groups and catering</h1>
    </Section>
  );
}
