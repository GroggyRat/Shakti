/**
 * The hero arch's content: a gold line-drawn lotus, like the gold lotuses
 * on Shakti's glass. Static. It also carries the KaiTech easter egg's tap
 * target (see components/KaitechEgg.tsx): `data-kaitech-egg`.
 */
export function HeroEmblem() {
  return (
    <div className="flex h-full w-full items-end justify-center pb-[26%]">
      <svg
        data-kaitech-egg
        viewBox="0 0 240 92"
        className="w-[78%]"
        aria-hidden="true"
        focusable="false"
        fill="none"
        stroke="var(--color-gold)"
        strokeWidth="1.2"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {/* centre petal */}
        <path pathLength={1} d="M120 8c15 16 19 38 0 62C101 46 105 24 120 8Z" />
        {/* inner petals */}
        <path pathLength={1} d="M120 70c4-24 20-41 44-46 2 24-16 42-44 46Z" />
        <path pathLength={1} d="M120 70c-4-24-20-41-44-46-2 24 16 42 44 46Z" />
        {/* outer petals */}
        <path pathLength={1} d="M120 70c20-17 47-24 78-19-13 18-42 24-78 19Z" />
        <path
          pathLength={1}
          d="M120 70c-20-17-47-24-78-19 13 18 42 24 78 19Z"
        />
        {/* water line */}
        <path pathLength={1} d="M44 82h152" />
        <path pathLength={1} d="M76 89h88" />
      </svg>
    </div>
  );
}
