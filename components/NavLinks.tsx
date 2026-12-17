"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/content/site";

export function NavLinks() {
  const pathname = usePathname();

  return (
    <ul className="flex items-center gap-5 md:gap-7">
      {nav.map((item) => {
        const current = pathname === item.href;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={current ? "page" : undefined}
              className={`hover:text-gold-hover inline-flex min-h-11 items-center text-[0.95rem] font-semibold transition-colors ${
                current ? "text-gold-text" : "text-ink-soft"
              }`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
