import { dosa, formatPrice } from "@/content/menu";
import { images, site } from "@/content/site";
import { openingHoursSpecification } from "./hours";

const dosaFrom = Math.min(
  ...dosa.items.flatMap((i) => (i.price === undefined ? [] : [i.price])),
);

/** The site's meta description, about 150 characters. */
export const description = `South Indian vegetarian food on Howell Road, Samabula, next door to the Sangam Temple in Suva. Dosa from ${formatPrice(dosaFrom)}, idli, vada and morning thaali.`;

/** schema.org Restaurant for the home page. */
export function restaurantJsonLd() {
  const { address, phone, geo } = site;
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${site.url}/#restaurant`,
    name: site.name,
    url: site.url,
    image: `${site.url}${images.storefront.src}`,
    telephone: phone.international,
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: `${address.suburb}, ${address.city}`,
      addressCountry: address.countryCode,
    },
    // TODO: add geo once the coordinates from Shakti's Google pin are in site.ts
    ...(geo && {
      geo: {
        "@type": "GeoCoordinates",
        latitude: geo.lat,
        longitude: geo.lng,
      },
    }),
    servesCuisine: ["South Indian", "Vegetarian"],
    priceRange: "$",
    paymentAccepted: site.payment.join(", "),
    currenciesAccepted: "FJD",
    acceptsReservations: false,
    openingHoursSpecification: openingHoursSpecification(),
    hasMenu: `${site.url}/menu`,
    ...(site.social.length > 0 && { sameAs: site.social.map((s) => s.url) }),
  };
}

/** JSON for a <script type="application/ld+json">, safe against "</script>". */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** The 1200 × 630 share image, cropped from the storefront photo. */
export const shareImage = {
  url: "/images/og-storefront.jpg",
  width: 1200,
  height: 630,
  alt: "Shakti Veg. Restaurant's shop front on Howell Road, Samabula, with the Shakti sign and gold lotuses on the glass",
};

/**
 * Open Graph settings for a page. A page's own openGraph replaces the
 * layout's, so every page builds it from here.
 */
export function openGraphFor(path: string) {
  return {
    type: "website" as const,
    siteName: site.name,
    locale: "en_FJ",
    url: path,
    images: [shareImage],
  };
}
