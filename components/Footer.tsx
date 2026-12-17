import { site } from "@/content/site";
import { Container } from "./Container";

export function Footer() {
  const { address, phone, credit } = site;

  return (
    <footer className="border-gold/25 text-ink-quiet border-t py-10 text-[0.95rem]">
      <Container className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <p>
          {site.name}, {address.street}, {address.suburb}.{" "}
          <a
            href={phone.tel}
            className="text-ink-soft hover:text-gold-hover whitespace-nowrap"
          >
            {phone.display}
          </a>
        </p>
        <p>
          <a
            href={credit.url}
            target="_blank"
            rel="noopener"
            className="text-gold-text hover:text-gold-hover underline-offset-4 hover:underline"
          >
            {credit.label}
          </a>
        </p>
      </Container>
    </footer>
  );
}
