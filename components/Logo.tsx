import { ChilliMark } from "./ChilliMark";

/**
 * TODO: temporary wordmark. CLAUDE.md asks for a clean SVG traced from
 * the sign (white serif "Shakti", red chilli, green leaf, small trident,
 * "Veg. Restaurant" in green), shown next to logo-from-sign.png for
 * approval. Swap this out once the sign photo is in public/images.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <ChilliMark className="h-9 w-auto" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-ink text-[1.75rem] font-medium">
          Shakti
        </span>
        <span className="text-leaf mt-0.5 text-[0.7rem] font-semibold">
          Veg. Restaurant
        </span>
      </span>
    </span>
  );
}
