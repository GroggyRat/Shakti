import type { ComponentProps } from "react";
import { Container } from "./Container";

type Props = ComponentProps<"section"> & {
  /** Alternate band background (#2a1209). */
  band?: boolean;
};

/** A page section: about 80px top and bottom, content width 1160px. */
export function Section({ band, className = "", children, ...rest }: Props) {
  return (
    <section
      className={`py-14 md:py-20 ${band ? "bg-band" : ""} ${className}`}
      {...rest}
    >
      <Container>{children}</Container>
    </section>
  );
}
