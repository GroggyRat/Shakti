export type EmblemSign = { open: boolean; title: string; detail: string };

/**
 * The hero arch's content: a gold line-drawn lotus, like the gold lotuses
 * on Shakti's glass. Lit while Shakti is open, dimmed while it is closed,
 * with a small sign under it. Static: no motion.
 */
export function HeroEmblem({ sign }: { sign: EmblemSign | null }) {
  const dim = sign !== null && !sign.open;
  return (
    <div className="flex h-full w-full flex-col items-center justify-end pb-[16%]">
      <svg
        viewBox="0 0 240 92"
        className="w-[74%]"
        aria-hidden="true"
        focusable="false"
        fill="none"
        stroke="var(--color-gold)"
        strokeOpacity={dim ? 0.3 : 1}
        strokeWidth="1.2"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {/* centre petal */}
        <path d="M120 8c15 16 19 38 0 62C101 46 105 24 120 8Z" />
        {/* inner petals */}
        <path d="M120 70c4-24 20-41 44-46 2 24-16 42-44 46Z" />
        <path d="M120 70c-4-24-20-41-44-46-2 24 16 42 44 46Z" />
        {/* outer petals */}
        <path d="M120 70c20-17 47-24 78-19-13 18-42 24-78 19Z" />
        <path d="M120 70c-20-17-47-24-78-19 13 18 42 24 78 19Z" />
        {/* water line */}
        <path d="M44 82h152" />
        <path d="M76 89h88" />
      </svg>

      {/* Height reserved so the lotus doesn't move when the sign arrives. */}
      <p className="mt-4 min-h-[4.25rem] text-center md:mt-5 md:min-h-[5rem]">
        {sign && (
          <>
            <span
              className={`block font-display-italic text-[1.65rem] leading-tight italic md:text-[2rem] ${sign.open ? "text-gold-text" : "text-ink-quiet"}`}
            >
              {sign.title}
            </span>
            <span className="mt-1.5 block text-sm text-ink-quiet md:text-base">
              {sign.detail}
            </span>
          </>
        )}
      </p>
    </div>
  );
}
