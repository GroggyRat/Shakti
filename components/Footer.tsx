import { site } from "@/content/site";
import { Container } from "./Container";

export function Footer() {
  const { address, phone, credit } = site;

  return (
    <footer className="border-t border-gold/25 py-10 text-[0.95rem] text-ink-quiet print:hidden">
      <Container className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <p>
          {site.name}, {address.street}, {address.suburb}.{" "}
          <a
            href={phone.tel}
            className="whitespace-nowrap text-ink-soft underline decoration-gold/50 underline-offset-4 hover:text-gold-hover"
          >
            {phone.display}
          </a>
        </p>
        <p>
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
