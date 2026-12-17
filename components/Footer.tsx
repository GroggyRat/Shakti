import Link from "next/link";
import { site } from "@/content/site";
import { Container } from "./Container";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  const { address, phone, credit } = site;

  return (
    <footer className="border-t border-gold/25 py-10 text-[0.95rem] text-ink-quiet print:hidden">
      <Container className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2">
          <p>
            {site.name}, {address.street}, {address.suburb}.{" "}
            <a
              href={phone.tel}
              className="whitespace-nowrap text-ink-soft underline decoration-gold/50 underline-offset-4 hover:text-gold-hover"
            >
              {phone.display}
            </a>
          </p>
          <SocialLinks />
        </div>
        <p className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link
            href="/privacy"
            className="text-ink-soft underline-offset-4 hover:text-gold-hover hover:underline"
          >
            Privacy
          </Link>
          <a
            href={credit.url}
            target="_blank"
            rel="noopener"
            className="text-gold-text underline-offset-4 hover:text-gold-hover hover:underline"
          >
            {credit.label}
          </a>
        </p>
      </Container>
    </footer>
  );
}
