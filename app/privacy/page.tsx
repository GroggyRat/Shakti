import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { site } from "@/content/site";
import { openGraphFor } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Privacy",
  alternates: { canonical: "/privacy" },
  openGraph: openGraphFor("/privacy"),
};

// TODO: have Shakti's owner read this through. Update the date when it changes.
const updated = "17 December 2026";

/** Plain privacy policy: only what this site actually does. */
export default function PrivacyPage() {
  const linkClass =
    "text-gold-text underline decoration-gold/50 underline-offset-4 hover:text-gold-hover";

  return (
    <Section data-track-place="privacy">
      <div className="max-w-[44rem]">
        <h1 className="rise-in text-[3.5rem] md:text-[4.5rem]">Privacy</h1>
        <p className="mt-2 text-ink-quiet">Last updated {updated}.</p>

        <div className="mt-10 space-y-10 text-lg text-ink-soft [&_h2]:mb-3 [&_h2]:text-[2rem] [&_h2]:text-ink">
          <section>
            <h2>The short version</h2>
            <p>
              This site has no forms, no accounts and no cookies. You can&apos;t
              order or pay through it. Orders are by phone, on{" "}
              <a href={site.phone.tel} className={linkClass}>
                {site.phone.display}
              </a>
              , or at the counter on Howell Road.
            </p>
          </section>

          <section>
            <h2>Cookies</h2>
            <p>
              The site sets no cookies. The one thing it keeps in your browser
              is a note that you closed the cookie notice, so it doesn&apos;t
              show again. That note stays on your device and is never sent
              anywhere. Clearing your browser data removes it.
            </p>
          </section>

          <section>
            <h2>Visit counts</h2>
            <p>
              Shakti uses Vercel Web Analytics to count visits: which pages are
              opened, roughly where from (country), the kind of device and
              browser, and the site that sent you here. It also counts taps on
              &ldquo;Get directions&rdquo; and &ldquo;Call&rdquo;, and visits to
              the menu. It works without cookies and doesn&apos;t identify you,
              and Shakti can&apos;t see who you are from it.
            </p>
          </section>

          <section>
            <h2>Hosting</h2>
            <p>
              The site runs on Vercel. Like any web host, Vercel handles your IP
              address and browser details to deliver the pages and keep the site
              secure. Fonts and photos come from this site itself, not from
              other services.
            </p>
          </section>

          <section>
            <h2>Links to other services</h2>
            <p>
              &ldquo;Get directions&rdquo; opens Google Maps, and the call
              buttons open your phone&apos;s dialler. Once you leave this site,
              that service&apos;s own privacy policy applies.
            </p>
          </section>

          <section>
            <h2>Questions</h2>
            <p>
              Call Shakti on{" "}
              <a href={site.phone.tel} className={linkClass}>
                {site.phone.display}
              </a>{" "}
              or ask at the counter. For questions about how the site is built,
              contact{" "}
              <a
                href={site.credit.url}
                target="_blank"
                rel="noopener"
                className={linkClass}
              >
                KaiTech
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </Section>
  );
}
