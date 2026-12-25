/**
 * Salon services.
 *
 * SOURCE: "CAFELON Café + Salon Website Preview - Claude.pdf" in the project root.
 * Names, groupings and descriptions follow that document. It contains no prices,
 * so none are shown. When a price list exists, add `price` to a service
 * (e.g. price: "₹1,200" or "From ₹1,200") and it appears on the page.
 */

export type Service = { name: string; description: string; price?: string };
export type ServiceGroup = { title: string; services: Service[] };
export type Studio = {
  id: string;
  title: string;
  intro: string;
  image: { src: string; alt: string };
  groups: ServiceGroup[];
};

const s = (name: string, description: string, price?: string): Service => ({
  name,
  description,
  price,
});

export const studios: Studio[] = [
  {
    id: "hair",
    title: "Hair Studio",
    intro:
      "Discover the art of beautiful hair. From precision haircuts and nourishing rituals to advanced chemical treatments and creative colour transformations, our experts bring your desired look to life.",
    image: { src: "/images/hair.jpg", alt: "A stylist curling a client's highlighted hair" },
    groups: [
      {
        title: "Cut and style",
        services: [
          s("Haircuts & Styling", "Shaped to your face, texture and routine"),
          s("Hair Wash & Blow Dry", "A cleansing wash and smooth finish"),
        ],
      },
      {
        title: "Care and treatments",
        services: [
          s("Hair Spa & Hair Rituals", "Nourishing care for scalp and lengths"),
          s("Hair Treatments", "Care chosen after a look at your hair"),
          s("Hair Botox", "A conditioning treatment for smoother, fuller-feeling hair"),
          s("Keratin Treatment", "For smoother, more manageable hair"),
          s("Hair Smoothening", "Softens frizz for easier styling"),
          s("Hair Straightening", "A sleek, long-lasting straight finish"),
        ],
      },
      {
        title: "Colour",
        services: [
          s("Global Hair Colour", "One shade from root to tip"),
          s("Root Touch-Up", "Blends new growth"),
          s("Highlights & Lowlights", "Lighter and deeper ribbons for dimension"),
          s("Balayage & Ombre", "Hand-painted or graduated colour"),
          s("Creative Hair Colour", "Bold, personal shades"),
        ],
      },
    ],
  },
  {
    id: "skin",
    title: "Skin Aesthetics",
    intro:
      "Give your skin the care and attention it deserves. Our personalised skin rituals are designed to cleanse, nourish, refresh and enhance your natural glow.",
    image: { src: "/images/skin.jpg", alt: "A client resting during a facial, hair wrapped in a towel" },
    groups: [
      {
        title: "Facials and rituals",
        services: [
          s("Professional Facials", "A facial suited to your skin"),
          s("Clean-Ups", "A quick refresh with cleansing and exfoliation"),
          s("Skin Rejuvenation Rituals", "For a refreshed, hydrated look"),
          s("Skin Care Treatments", "Targeted care after consultation"),
        ],
      },
      {
        title: "Tone",
        services: [
          s("D-Tan Treatments", "Helps lift the look of sun tan"),
          s("Skin Bleaching", "Lightens the appearance of facial hair"),
        ],
      },
      {
        title: "Hair removal",
        services: [
          s("Eyebrow & Upper Lip Threading", "Clean, precise shaping"),
          s("Face Waxing", "Gentle removal for a smooth finish"),
          s("Full Facial Hair Removal", "The whole face in one sitting"),
          s("Peel-Off Waxing", "Strip-free wax for delicate areas"),
        ],
      },
    ],
  },
  {
    id: "body",
    title: "Body Care",
    intro:
      "Indulge in refreshing body rituals designed to exfoliate, nourish and revitalise your skin, leaving you feeling refreshed and renewed.",
    image: { src: "/images/body.jpg", alt: "Amber bottles and linen in soft daylight" },
    groups: [
      {
        title: "Body rituals",
        services: [
          s("Body Polishing", "Exfoliation and nourishment for a soft glow"),
          s("Body Scrub", "Sweeps away dry surface skin"),
          s("Body D-Tan", "Helps lift the look of tan"),
          s("Body Bleach", "Lightens the appearance of body hair"),
          s("Full Body Waxing", "Smooth skin from arms to legs"),
        ],
      },
    ],
  },
  {
    id: "relax",
    title: "Relax & Rejuvenate",
    intro:
      "Take a moment for yourself. Experience relaxing therapies and specialised care that help you unwind, refresh and restore your sense of well-being.",
    image: { src: "/images/relax.jpg", alt: "Warm oil poured from a brass vessel during a head therapy" },
    groups: [
      {
        title: "Hands and feet",
        services: [
          s("Manicure", "Shaping, cuticle care and polish"),
          s("Pedicure", "Soak, scrub and tidy for tired feet"),
          s("Medi-Pedi", "A detailed, care-focused pedicure"),
        ],
      },
      {
        title: "Unwind",
        services: [
          s("Spa Bliss", "Our signature time-out"),
          s("Foot Massage", "Eases tired feet"),
          s("Head Massage", "A calming scalp and head massage"),
          s("Relaxing Massage Therapies", "Unhurried therapies to help you switch off"),
        ],
      },
    ],
  },
  {
    id: "makeup",
    title: "Makeup Studio",
    intro:
      "Celebrate every occasion with a look that reflects your personality. From subtle elegance to glamorous transformations, our makeup artists create looks worth remembering.",
    image: { src: "/images/makeup.jpg", alt: "A makeup artist finishing a bride's look" },
    groups: [
      {
        title: "Weddings",
        services: [
          s("Bridal Makeup", "A look planned around you and your outfit"),
          s("Groom Makeup", "Natural, camera-ready grooming"),
          s("Engagement Makeup", "Soft radiance for the ring day"),
        ],
      },
      {
        title: "Celebrations",
        services: [
          s("Party Makeup", "Polished evening glamour"),
          s("Occasion Makeup", "For festivals, shoots and family events"),
        ],
      },
      {
        title: "Techniques and finishing",
        services: [
          s("HD Makeup", "A fine finish made for close-up cameras"),
          s("3D Makeup", "Contour and highlight for depth"),
          s("Hair Styling", "Updos, waves and sleek finishes"),
          s("Draping", "Saree and dupatta, pleated and pinned"),
        ],
      },
    ],
  },
  {
    id: "nails",
    title: "Nail Bar",
    intro:
      "Where creativity meets beautiful details. Explore elegant nail extensions, artistic designs and professional nail care tailored to your style.",
    image: { src: "/images/nails.jpg", alt: "A hand with softly polished nude nails" },
    groups: [
      {
        title: "Extensions",
        services: [
          s("Nail Extensions", "Added length in your chosen shape"),
          s("Gel Nail Extensions", "Lightweight with a glossy finish"),
          s("Acrylic Nail Extensions", "Firm, durable structure"),
        ],
      },
      {
        title: "Art and finish",
        services: [
          s("Nail Art", "Hand-finished designs"),
          s("French Nails", "The classic tipped look"),
          s("Chrome Nails", "Mirror-bright shine"),
          s("Cat-Eye Nails", "A shifting band of light"),
          s("Gel Polish", "Long-wearing colour"),
        ],
      },
      {
        title: "Upkeep",
        services: [
          s("Nail Refills", "Fills regrowth"),
          s("Nail Removal", "Careful take-off"),
          s("Nail Repair", "Fixes chips and breaks"),
          s("Manicure & Nail Care", "Healthy-looking hands and cuticles"),
        ],
      },
    ],
  },
];

/** "Professional ranges we use", from the same PDF. */
export const professionalRanges = [
  "L'Oréal",
  "Skeyndor",
  "Kanpeki",
  "Nashi",
  "Schwarzkopf",
  "Pro-liss",
];
