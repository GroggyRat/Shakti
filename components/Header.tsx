import Link from "next/link";
import { site } from "@/content/site";
import { Button } from "./Button";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";

export function Header() {
  return (
    <header className="border-b border-gold/25 bg-page print:hidden">
      <Container className="flex flex-wrap items-center justify-between gap-x-8 py-3">
        <Link href="/" aria-label={`${site.name}, home`} className="py-1">
          <Logo tagline className="h-10 md:h-12" />
        </Link>

        <nav
          aria-label="Main"
          className="order-last w-full md:order-none md:ml-auto md:w-auto"
        >
          <NavLinks />
        </nav>

        {/* On phones the bottom bar carries this button instead */}
        <div className="hidden md:block">
          <Button href={site.directionsUrl}>Get directions</Button>
        </div>
      </Container>
    </header>
  );
}
