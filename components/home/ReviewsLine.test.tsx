import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";
import { site } from "@/content/site";
import { ReviewsLine } from "./ReviewsLine";

const empty = { ...site.google };
afterEach(() => Object.assign(site.google, empty));

describe("ReviewsLine", () => {
  it("is hidden while the Google values are empty", () => {
    expect(renderToStaticMarkup(<ReviewsLine />)).toBe("");
  });

  it("is hidden if any one value is missing", () => {
    Object.assign(site.google, {
      rating: 4.6,
      reviewCount: 87,
      checkedOn: "2026-12-17",
    });
    expect(renderToStaticMarkup(<ReviewsLine />)).toBe("");
  });

  it("shows the typed-in numbers and the link once all are filled", () => {
    Object.assign(site.google, {
      rating: 4.6,
      reviewCount: 87,
      checkedOn: "2026-12-17",
      listingUrl: "https://maps.app.goo.gl/example",
    });
    const html = renderToStaticMarkup(<ReviewsLine />);
    expect(html).toContain(
      "4.6 on Google from 87 reviews, checked 17 December 2026.",
    );
    expect(html).toContain('href="https://maps.app.goo.gl/example"');
    expect(html).toContain("Read the reviews on Google");
  });
});
