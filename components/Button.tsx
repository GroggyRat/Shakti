import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

const base =
  "inline-flex min-h-11 items-center justify-center rounded-btn px-5 py-2.5 text-base font-bold leading-tight transition-colors lift";

const variants = {
  // Gold fill, dark text
  primary: "bg-gold text-page hover:bg-gold-hover",
  // 1px gold outline, gold text
  secondary:
    "border border-gold text-gold-text hover:border-gold-hover hover:text-gold-hover",
};

/**
 * Links styled as buttons. Internal paths use next/link; tel: and
 * external URLs use a plain <a> (external ones open in a new tab).
 */
export function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: Props) {
  const cls = `${base} ${variants[variant]} ${className}`;

  if (href.startsWith("/")) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }

  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={cls}
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
    >
      {children}
    </a>
  );
}
