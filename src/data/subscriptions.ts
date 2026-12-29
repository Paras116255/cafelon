import { menu } from "./menu";
import type { Venue } from "./site";

/**
 * Subscriptions, shown on /subscription and opened from the side tag.
 *
 * To edit: change the prices, what is included, or the rules below.
 * The saving on the combined plan is worked out from the three prices.
 */

export type Plan = {
  id: "cafe" | "salon" | "both";
  name: string;
  summary: string;
  /** Rupees for the whole period. */
  price: number;
  includes: { label?: string; text: string }[];
  /** Whose WhatsApp the request goes to. */
  venue: Venue;
};

export const period = "6 months";

const DRINKS = 180;
const CAFE = 3999;
const SALON = 3999;
const BOTH = 6999;

export const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** Names must match the café menu. The build stops if one does not. */
const drinks = (...names: string[]) => {
  const onMenu = menu.flatMap((c) => c.sections.flatMap((s) => s.items.map((i) => i.name)));
  for (const n of names)
    if (!onMenu.includes(n)) throw new Error(`Subscription drink "${n}" is not on the menu`);
  return names.join(", ");
};

export const plans: Plan[] = [
  {
    id: "cafe",
    name: "Café",
    summary: "Your coffee, sorted for six months.",
    price: CAFE,
    includes: [
      { text: `${DRINKS} drinks, regular size, from this list` },
      { label: "Hot coffees", text: drinks("Cappuccino", "Latte", "Hot Chocolate") },
      { label: "Iced coffees", text: drinks("Iced Americano", "Iced Café Latte", "Vietnamese Cold Coffee") },
      { label: "Frappes", text: drinks("Coffee Frappe", "Hazelnut Frappe", "Mocha Frappe") },
      { label: "Iced teas", text: drinks("Mint Mojito", "Peach Barrel Iced Tea") },
    ],
    venue: "cafe",
  },
  {
    id: "salon",
    name: "Salon",
    summary: "Regular care, without the planning.",
    price: SALON,
    includes: [
      { label: "Men", text: "Unlimited haircuts and beard trims" },
      { label: "Women", text: "Threading and upper lip, plus 10 head washes" },
    ],
    venue: "salon",
  },
  {
    id: "both",
    name: "Café + Salon",
    summary: "The cup and the chair, together.",
    price: BOTH,
    includes: [
      { text: "Everything in Café" },
      { text: "Everything in Salon, men’s or women’s" },
      { text: `${rupees(CAFE + SALON - BOTH)} less than taking them separately` },
    ],
    venue: "cafe",
  },
];

export const rules = [
  {
    title: "How long does it last?",
    text: "Six months from the day it starts. It does not renew by itself.",
  },
  {
    title: "What if I don’t use everything?",
    text: "Unused drinks and services end with the six months and do not carry over.",
  },
  {
    title: "Can I share it?",
    text: "Each subscription is for one person.",
  },
  {
    title: "Do I still book salon visits?",
    text: "Yes. Book your chair as usual and mention your subscription.",
  },
  {
    title: "What costs extra?",
    text: "Food, medium sizes, drinks not on the list and other salon services are charged at the usual price.",
  },
];
