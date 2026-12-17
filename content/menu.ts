// Shakti's menu. Prices in FJD. This is the only place dishes and prices
// live: components read from here and never hardcode them.
//
// To change a price, edit the number. To add a dish, copy a line.
// An item with no price shows its priceNote instead.

/** 0 = Sunday … 6 = Saturday, matching Date.getDay(). */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export type Item = {
  name: string;
  /** FJD, whole dollars. Leave out when the price is not known yet. */
  price?: number;
  /** Shown when there is no price. */
  priceNote?: string;
  /** e.g. "4 pcs" */
  qty?: string;
  /** What comes with it, as written on Shakti's menu. */
  includes?: string;
};

export type Category = {
  id: string;
  name: string;
  /** Serving times, e.g. "9 to 11 AM" or "All day". */
  served: string;
  /** One line under the heading. */
  note?: string;
  items: Item[];
};

export type Special = Item & {
  day: Weekday;
  /** How the dish reads mid-sentence: "Today's special: chole bhature". */
  inSentence: string;
};

const ASK = "Ask at the counter";

export const breakfast: Category = {
  id: "breakfast",
  name: "Morning thaali",
  served: "9 to 11 AM",
  note: "$15 each, all with sambar and chutney",
  items: [
    { name: "Thaali 1", price: 15, includes: "pepper pongal, 1 medu vada" },
    { name: "Thaali 2", price: 15, includes: "upma, 1 medu vada" },
    {
      name: "Thaali 3",
      price: 15,
      includes: "3 idli, 1 medu vada, 2 chutneys, masala tea or filter coffee",
    },
  ],
};

export const dosa: Category = {
  id: "dosa",
  name: "Dosa",
  served: "All day",
  items: [
    { name: "Plain", price: 12 },
    { name: "Podi", price: 15 },
    { name: "Ghee Roast / Cone", price: 17 },
    { name: "Masala", price: 17 },
    { name: "Butter", price: 17 },
    { name: "Cheese", price: 17 },
    { name: "Cheesy Masala", price: 22 },
    // TODO: chocolate dosa price
    { name: "Chocolate", priceNote: ASK },
  ],
};

export const vada: Category = {
  id: "vada",
  name: "Vada and snacks",
  served: "All day",
  items: [
    { name: "Medu Vada", qty: "4 pcs", price: 5 },
    { name: "Sambar Vada", qty: "3 pcs", price: 5 },
    { name: "Rasam Vada", qty: "3 pcs", price: 5 },
    { name: "Yogurt Vada", qty: "3 pcs", price: 5 },
    { name: "Bhajia", qty: "4 pcs", price: 2 },
    { name: "Bara", qty: "4 pcs", price: 2 },
  ],
};

export const idli: Category = {
  id: "idli",
  name: "Idli",
  served: "All day",
  items: [
    { name: "Plain", qty: "4 pcs", price: 10 },
    { name: "Rasam", qty: "4 pcs", price: 15 },
    { name: "Podi", qty: "4 pcs", price: 15 },
  ],
};

export const uttapam: Category = {
  id: "uttapam",
  name: "Uttapam",
  served: "All day",
  items: [
    { name: "Plain", price: 15 },
    { name: "Onion", price: 20 },
    { name: "Mix Veg", price: 20 },
    { name: "Podi", price: 20 },
  ],
};

export const lunch: Category = {
  id: "lunch",
  name: "Lunch plates",
  served: "12 to 2 PM",
  items: [
    {
      name: "Veg Biryani plate",
      price: 15,
      includes: "baigan curry, raita, papadam, sweet dish",
    },
    {
      name: "Veg Pulao plate",
      price: 15,
      includes: "veg curry, papadam, sweet dish",
    },
  ],
};

/** Served 11 AM to 2 PM. Wednesday and Thursday have none. */
export const specials: Special[] = [
  {
    day: 2,
    name: "Parotta and Veg Korma",
    inSentence: "parotta and veg korma",
    price: 20,
    includes: "plain parotta, veg korma, chutney, sweet dish",
  },
  {
    day: 2,
    name: "Kothu Parotta",
    inSentence: "kothu parotta",
    price: 20,
    includes: "raita, sweet dish",
  },
  {
    day: 5,
    name: "South Indian Meals",
    inSentence: "South Indian meals",
    price: 20,
    includes: "rice, sambar, rasam, veg curry, chutney, papadam, sweet dish",
  },
  {
    day: 6,
    name: "Poori and Potato Korma",
    inSentence: "poori and potato korma",
    price: 15,
    includes: "with chutney",
  },
  {
    day: 0,
    name: "Chole Bhature",
    inSentence: "chole bhature",
    price: 15,
  },
];

export const specialsInfo = {
  served: "11 AM to 2 PM",
  noSpecialDays: "Wednesday and Thursday: no special",
};

export const preOrder: Category = {
  id: "pre-order",
  name: "Pre-order for groups",
  served: "Call to order",
  // TODO: minimum order and notice needed
  note: "$20 each",
  items: [
    { name: "Lemon Rice", price: 20 },
    { name: "Tamarind Rice", price: 20 },
    { name: "Yogurt Rice", price: 20 },
    { name: "Pepper Rice", price: 20 },
    { name: "Tomato Rice", price: 20 },
    { name: "Sweet Pongal", price: 20 },
    { name: "Kesari", price: 20 },
  ],
};

export const drinks: Category = {
  id: "drinks",
  name: "Drinks",
  served: "All day",
  // TODO: prices for filter coffee, masala tea and buttermilk
  items: [
    { name: "Filter Coffee", priceNote: ASK },
    { name: "Masala Tea", priceNote: ASK },
    { name: "Buttermilk", priceNote: ASK },
  ],
};

/** Every category in menu order, for /menu. Specials are separate. */
export const categories: Category[] = [
  breakfast,
  dosa,
  vada,
  idli,
  uttapam,
  lunch,
  preOrder,
  drinks,
];

export function specialsFor(day: Weekday): Special[] {
  return specials.filter((s) => s.day === day);
}

/** "$12". Whole dollars, no decimals, no currency code. */
export function formatPrice(price: number): string {
  return `$${price}`;
}
