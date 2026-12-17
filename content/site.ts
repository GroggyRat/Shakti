// The only place business facts live. Components read from here.
// Step 2 fills this out (hours, images, Google rating).

export const site = {
  name: "Shakti Veg. Restaurant",
  address: {
    street: "45 Howell Road",
    suburb: "Samabula",
    city: "Suva",
    country: "Fiji",
  },
  phone: {
    display: "905 5764",
    tel: "tel:+6799055764",
  },
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=VC8V%2BVFH%2C%20Suva%2C%20Fiji",
  credit: {
    label: "Website by KaiTech",
    url: "https://kaitechfj.com",
  },
} as const;

export const nav = [
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/groups", label: "Groups" },
  { href: "/contact", label: "Contact" },
] as const;
