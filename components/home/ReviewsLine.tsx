import { site } from "@/content/site";

/**
 * "4.6 on Google from 87 reviews, checked 17 December 2026." Real numbers
 * only, typed into content/site.ts by hand. Hidden while any are empty.
 */
export function ReviewsLine() {
  const { rating, reviewCount, checkedOn, listingUrl } = site.google;
  if (
    rating === null ||
    reviewCount === null ||
    checkedOn === null ||
    listingUrl === null
  ) {
    return null;
  }

  const checked = new Date(`${checkedOn}T12:00:00Z`).toLocaleDateString(
    "en-GB",
    { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" },
  );

  return (
    <p className="mt-8 text-ink-quiet">
      {rating.toFixed(1)} on Google from {reviewCount}{" "}
      {reviewCount === 1 ? "review" : "reviews"}, checked {checked}.{" "}
      <a
        href={listingUrl}
        target="_blank"
        rel="noopener"
        className="whitespace-nowrap text-gold-text underline decoration-gold/50 underline-offset-4 hover:text-gold-hover"
      >
        Read the reviews on Google
      </a>
    </p>
  );
}
