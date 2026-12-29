/** Business details used across the site. Change them here only. */
export const site = {
  name: "Cafelon",
  tagline: "Sip. Style. Relax.",
  description:
    "Cafelon is a café and salon under one roof in Kharadi, Pune. Exceptional coffee, an all-day kitchen, and hair, skin, nail and makeup studios.",
  /** The live address, used for Google, the sitemap and link previews. NEXT_PUBLIC_SITE_URL overrides it. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://cafelon.in",
  address: {
    line1: "Shop A6 & A7, SSR Tower",
    line2: "South Main Road, Kharadi",
    line3: "Pune 411014",
    landmark: "Next to EON School",
  },
  /** Shown on the contact page only. Also sets the times offered in the booking form. */
  hours: { label: "Every day, 10 AM to 6 PM", opens: "10:00", closes: "18:00" },
  instagram: "https://www.instagram.com/thecafelon",
} as const;

export type Venue = "cafe" | "salon";

export const venues = {
  cafe: {
    label: "Café",
    phone: "+91 96651 44661",
    tel: "+919665144661",
    whatsapp: "919665144661",
    action: "Book a Table",
    greeting: "Hello Cafelon, I would like to book a table at the café.",
  },
  salon: {
    label: "Salon",
    phone: "+91 96651 44361",
    tel: "+919665144361",
    whatsapp: "919665144361",
    action: "Book a Chair",
    greeting: "Hello Cafelon, I would like to book a chair at the salon.",
  },
} as const satisfies Record<Venue, object>;

/** Shown on /join-our-team, whose form opens WhatsApp to this number. */
export const careers = {
  phone: venues.cafe.phone,
  tel: venues.cafe.tel,
  whatsapp: venues.cafe.whatsapp,
  email: "admin@cafelon.in",
};

/**
 * The building name, not the full shop address: Google resolves the full string
 * to Koregaon Park, whereas this lands on SSR Tower itself.
 */
const mapQuery = encodeURIComponent("SSR Tower, Kharadi, Pune 411014");

export const maps = {
  embed: `https://www.google.com/maps?q=${mapQuery}&z=16&output=embed`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`,
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/cafe", label: "Café" },
  { href: "/salon", label: "Salon" },
  { href: "/join-our-team", label: "Join Our Team" },
  { href: "/contact", label: "Contact Us" },
];
