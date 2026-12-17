import { ChilliMark } from "../ChilliMark";

/**
 * Flat hero emblem: Shakti's chilli standing on a gold line-drawn lotus.
 * Shown before the 3D chilli loads and whenever 3D is skipped.
 */
export function HeroEmblem() {
  return (
    <div className="relative flex h-full w-full items-end justify-center pb-[14%]">
      <div className="relative flex w-[62%] flex-col items-center">
        <ChilliMark className="relative z-10 -mb-[9%] h-auto w-[30%] rotate-[8deg]" />
        <Lotus className="w-full" />
      </div>
    </div>
  );
}

function Lotus({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 92"
      className={className}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="var(--color-gold)"
      strokeWidth="1.4"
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
  );
}
