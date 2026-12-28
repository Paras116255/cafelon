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
  includes: string[];
  /** Whose WhatsApp the request goes to. */
  venue: Venue;
};

export const period = "3 months";

const DRINKS = 20;
const CAFE = 3999;
const SALON = 3999;
const BOTH = 6999;

export const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const plans: Plan[] = [
  {
    id: "cafe",
    name: "Café",
    summary: "Your coffee, sorted for the season.",
    price: CAFE,
    includes: [
      `${DRINKS} drinks, whenever you like`,
      "Any regular-size hot, iced or cold brew",
      `About ${rupees(Math.round(CAFE / DRINKS))} a drink`,
    ],
    venue: "cafe",
  },
  {
    id: "salon",
    name: "Salon",
    summary: "Regular care, without the planning.",
    price: SALON,
    includes: ["1 hair wash and blow dry", "1 facial clean-up", "1 manicure", "1 pedicure"],
    venue: "salon",
  },
  {
    id: "both",
    name: "Café + Salon",
    summary: "The cup and the chair, together.",
    price: BOTH,
    includes: [
      "Everything in Café",
      "Everything in Salon",
      `${rupees(CAFE + SALON - BOTH)} less than taking them separately`,
    ],
    venue: "cafe",
  },
];

export const rules = [
  {
    title: "How long does it last?",
    text: "Three months from the day it starts. It does not renew by itself.",
  },
  {
    title: "What if I don’t use everything?",
    text: "Unused drinks and services end with the three months and do not carry over.",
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
    text: "Food, medium sizes, other drinks and other salon services are charged at the usual price.",
  },
];
