import { site } from "@/content/site";

/** Shakti's Facebook, Instagram and TikTok as plain text links. Hidden while the list in site.ts is empty. */
export function SocialLinks({
  className = "",
  linkClassName = "underline decoration-gold/50 underline-offset-4 hover:text-gold-hover",
}: {
  className?: string;
  linkClassName?: string;
}) {
  if (site.social.length === 0) return null;

  return (
    <ul
      aria-label="Shakti on social media"
      className={`flex flex-wrap gap-x-5 gap-y-1 ${className}`}
    >
      {site.social.map((s) => (
        <li key={s.url}>
          <a
            href={s.url}
            target="_blank"
            rel="noopener"
            className={linkClassName}
          >
            {s.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
