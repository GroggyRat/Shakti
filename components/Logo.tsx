import { logoPaths, POTRACE_TRANSFORM } from "./logo-paths";

/** Colours sampled from Shakti's logo artwork. */
const LOGO = {
  brown: "#2a1308",
  cream: "#f8f3e9",
  red: "#ec4b1d",
  green: "#3eae2b",
};

type Props = {
  /** "light" = cream letters for dark backgrounds (the site). */
  tone?: "light" | "dark";
  /** Show "Veg. Restaurant" under the wordmark, as on the sign. */
  tagline?: boolean;
  /** Sizes the wordmark, e.g. "h-10". */
  className?: string;
};

/**
 * Shakti wordmark, traced from the logo artwork: serif "Shakti" with the
 * banana leaf, the chilli as the "k" and the trident over the "i".
 * Decorative: give the surrounding link or heading the accessible name.
 */
export function Logo({
  tone = "light",
  tagline = false,
  className = "",
}: Props) {
  const letters = tone === "light" ? LOGO.cream : LOGO.brown;

  return (
    <span className="inline-flex flex-col items-center">
      <svg
        viewBox="0 0 2000 812"
        className={`block w-auto ${className}`}
        aria-hidden="true"
        focusable="false"
      >
        <g transform={POTRACE_TRANSFORM}>
          <path d={logoPaths.letters} fill={letters} />
          <path d={logoPaths.chilli} fill={LOGO.red} />
          <path d={logoPaths.chilliShine} fill={LOGO.cream} />
          <path d={logoPaths.leaves} fill={LOGO.green} />
          <path d={logoPaths.chilliLeaf} fill={LOGO.green} />
        </g>
      </svg>
      {tagline && (
        <span className="text-leaf mt-0.5 text-[0.68rem] leading-none font-semibold tracking-[0.02em]">
          Veg. Restaurant
        </span>
      )}
    </span>
  );
}
