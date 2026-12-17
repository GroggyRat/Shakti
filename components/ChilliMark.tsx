import { logoPaths, POTRACE_TRANSFORM } from "./logo-paths";

/**
 * The chilli from Shakti's logo on its own, with its leaf and highlight.
 * Used for the flat hero chilli and the favicon.
 */
export function ChilliMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="1190 140 185 640"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <g transform={POTRACE_TRANSFORM}>
        <path d={logoPaths.chilli} fill="#ec4b1d" />
        <path d={logoPaths.chilliShine} fill="#f8f3e9" />
        <path d={logoPaths.chilliLeaf} fill="#3eae2b" />
      </g>
    </svg>
  );
}
