// Business facts. The only place they live: components read from here.
// Dishes and prices are in content/menu.ts.

import type { Weekday } from "./menu";

/** Opening and closing time in minutes since midnight, Fiji time. */
export type OpenHours = { open: number; close: number };

/** Index 0 = Sunday … 6 = Saturday. null = closed all day. */
export const weeklyHours: Record<Weekday, OpenHours | null> = {
  0: { open: 9 * 60, close: 14 * 60 },
  1: null,
  2: { open: 9 * 60, close: 17 * 60 },
  3: { open: 9 * 60, close: 17 * 60 },
  4: { open: 9 * 60, close: 17 * 60 },
  5: { open: 9 * 60, close: 17 * 60 },
  6: { open: 9 * 60, close: 14 * 60 },
};

export type SiteImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** false = stand-in photo that may not be Shakti's own food. */
  approved: boolean;
  /** CSS object-position for crops. */
  position?: string;
};

/**
 * Photos in public/images. A stand-in has approved: false: never caption
 * or describe it as Shakti's food. Swap a stand-in by changing its src
 * here and setting approved: true.
 */
export const images = {
  storefront: {
    // TODO: ask Kartik for a sharper photo; this one is 860px wide.
    src: "/images/storefront.webp",
    alt: "Shakti's shop front on Howell Road: the Shakti sign, gold lotuses on the glass and Vanakkam above the door",
    width: 860,
    height: 695,
    approved: true,
    position: "center top",
  },
  interior: {
    src: "/images/interior.webp",
    alt: "Shakti's dining room with green booths, rattan pendant lamps and painted arches on the wall, the first a Kathakali dancer",
    width: 860,
    height: 1147,
    approved: true,
  },
  vadaTable: {
    src: "/images/vada-table.webp",
    alt: "Medu vada, sambar and filter coffee on a table at Shakti",
    width: 512,
    height: 384,
    approved: true,
    position: "55% center",
  },
  dosaSpread: {
    // TODO: stand-in, replace with a photo of Shakti's own dosa.
    src: "/images/dosa-spread-STANDIN.webp",
    alt: "A dosa with chutneys and sambar on a banana leaf",
    width: 1238,
    height: 915,
    approved: false,
  },
  podiIdli: {
    // TODO: stand-in, replace with a photo of Shakti's own podi idli.
    src: "/images/podi-idli-STANDIN.webp",
    alt: "Podi idli on a banana leaf with sambar and chutney",
    width: 800,
    height: 600,
    approved: false,
  },
} satisfies Record<string, SiteImage>;

export const site = {
  name: "Shakti Veg. Restaurant",
  cuisine: "South Indian, 100% vegetarian",
  url: "https://shakti.com.fj",

  address: {
    street: "45 Howell Road",
    suburb: "Samabula",
    city: "Suva",
    country: "Fiji",
    countryCode: "FJ",
    landmark: "Next door to the Sangam Temple",
  },
  plusCode: "VC8V+VFH, Suva",
  // TODO: latitude and longitude from Shakti's Google Maps pin
  geo: null as { lat: number; lng: number } | null,
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=VC8V%2BVFH%2C%20Suva%2C%20Fiji",

  phone: {
    display: "905 5764",
    tel: "tel:+6799055764",
    international: "+679 905 5764",
  },

  timeZone: "Pacific/Fiji",
  // TODO: public holiday hours. Until then the site says "call first".
  publicHolidays: "call first",

  eatIn: true,
  takeAway: true,
  payment: ["Cash", "Card", "M-PAiSA"],
  parkingNearby: true,

  // Google reviews: type these in by hand from Shakti's Google listing.
  // The reviews line stays hidden while any of them is empty.
  // TODO: rating, review count, date checked and listing URL
  // e.g. rating: 4.6, reviewCount: 87, checkedOn: "2026-12-17",
  //      listingUrl: "https://maps.app.goo.gl/..."
  google: {
    rating: null as number | null,
    reviewCount: null as number | null,
    checkedOn: null as string | null,
    listingUrl: null as string | null,
  },

  social: [
    {
      label: "Facebook",
      url: "https://www.facebook.com/people/Shakti-Vegetarian-Restaurant/61583569161408/",
    },
    {
      label: "Instagram",
      url: "https://www.instagram.com/shaktivegeterianrestaurant/",
    },
    { label: "TikTok", url: "https://www.tiktok.com/@shakti.vegetarian" },
  ] as { label: string; url: string }[],

  credit: {
    label: "Pushed to production by KaiTech",
    url: "https://kaitechfj.com",
  },
};

export const nav = [
  { href: "/menu", label: "Menu" },
  { href: "/groups", label: "Groups" },
  { href: "/contact", label: "Contact" },
] as const;
