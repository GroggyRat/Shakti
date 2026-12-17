import type { Metadata } from "next";
import Image from "next/image";
import { ChilliMark } from "@/components/ChilliMark";
import { Logo } from "@/components/Logo";
import { Section } from "@/components/Section";

// Approval page for the traced logo. Not linked; remove after sign-off.
export const metadata: Metadata = {
  title: "Logo check",
  robots: { index: false, follow: false },
};

export default function LogoCheck() {
  return (
    <Section>
      <h1 className="text-4xl">Logo check</h1>

      <div className="mt-10 grid gap-10 md:grid-cols-2">
        <figure>
          <Image
            src="/images/logo-from-sign.png"
            alt="Logo cropped from the sign photo"
            width={618}
            height={300}
            className="rounded-btn w-full"
          />
          <figcaption className="text-ink-quiet mt-2">
            Sign photo crop
          </figcaption>
        </figure>
        <figure className="flex flex-col justify-center">
          <Logo tagline className="h-40" />
          <figcaption className="text-ink-quiet mt-4">
            Traced SVG, light tone
          </figcaption>
        </figure>
      </div>

      <div className="mt-12 flex flex-wrap items-end gap-10">
        <Logo tagline className="h-16" />
        <Logo tagline className="h-12" />
        <Logo tagline className="h-8" />
        <ChilliMark className="h-24" />
        <ChilliMark className="h-8" />
      </div>

      <div className="rounded-btn bg-ink mt-12 p-8">
        <Logo tone="dark" className="h-24" />
      </div>
    </Section>
  );
}
