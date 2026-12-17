import Link from "next/link";
import { site } from "@/content/site";
import { Container } from "./Container";
import { SocialLinks } from "./SocialLinks";

const quietLink = "text-ink-soft hover:text-gold-hover";

export function Footer() {
  const { address, phone, credit } = site;

  return (
    <footer className="border-t border-gold/25 py-10 text-[0.95rem] text-ink-quiet print:hidden">
      <Container className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-4">
          {/* One line on desktop; name, address and phone on their own lines on phones */}
          <p className="leading-relaxed">
            <span className="block md:inline">{site.name}</span>
            <span className="hidden md:inline">, </span>
            <span className="block md:inline">
              {address.street}, {address.suburb}
            </span>
            <span className="hidden md:inline">. </span>
            <a
              href={phone.tel}
              className="block whitespace-nowrap text-gold-text hover:text-gold-hover md:inline"
            >
              {phone.display}
            </a>
          </p>
          <SocialLinks linkClassName={quietLink} />
        </div>

        <p className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-gold/15 pt-5 md:border-0 md:pt-0">
          <Link href="/privacy" className={quietLink}>
            Privacy
          </Link>
          <a
            href={credit.url}
            target="_blank"
            rel="noopener"
            className="text-gold-text hover:text-gold-hover"
          >
            {credit.label}
          </a>
        </p>
      </Container>
    </footer>
  );
}
