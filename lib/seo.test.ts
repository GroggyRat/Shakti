import { describe, expect, it } from "vitest";
import { description, jsonLdString, restaurantJsonLd } from "./seo";

describe("meta description", () => {
  it("names dosa, idli and the Sangam Temple and stays near 150 characters", () => {
    expect(description).toMatch(/dosa/i);
    expect(description).toMatch(/idli/i);
    expect(description).toMatch(/Sangam Temple/);
    expect(description.length).toBeGreaterThanOrEqual(120);
    expect(description.length).toBeLessThanOrEqual(160);
  });
});

describe("Restaurant JSON-LD", () => {
  const ld = restaurantJsonLd();

  it("has the fields the brief asks for", () => {
    expect(ld["@type"]).toBe("Restaurant");
    expect(ld.name).toBe("Shakti Veg. Restaurant");
    expect(ld.telephone).toBe("+679 905 5764");
    expect(ld.servesCuisine).toEqual(["South Indian", "Vegetarian"]);
    expect(ld.priceRange).toBe("$");
    expect(ld.paymentAccepted).toBe("Cash, Card, M-PAiSA");
    expect(ld.hasMenu).toBe("https://shakti.com.fj/menu");
    expect(ld.address.streetAddress).toBe("45 Howell Road");
  });

  it("lists opening hours for the six open days, none on Monday", () => {
    const days = ld.openingHoursSpecification.map((h) => h.dayOfWeek);
    expect(days).toHaveLength(6);
    expect(days).not.toContain("https://schema.org/Monday");
    expect(ld.openingHoursSpecification).toContainEqual({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "https://schema.org/Saturday",
      opens: "09:00",
      closes: "14:00",
    });
  });

  it("leaves geo out until the coordinates are known", () => {
    expect("geo" in ld).toBe(false);
  });

  it("escapes < so the script tag can't be closed early", () => {
    expect(jsonLdString({ x: "</script>" })).not.toContain("<");
  });
});
