import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookingBand } from "@/components/BookingBand";
import { BookMenu } from "@/components/BookMenu";
import { HeroVideo, VideoToggle } from "@/components/HeroVideo";
import { StudioIndex } from "@/components/StudioIndex";
import { menu } from "@/data/menu";
import { studios } from "@/data/salon";
import { maps, site } from "@/data/site";
import styles from "./home.module.css";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** Pulled from the menu so names and prices can never drift from it. */
const signatures = ["Flat White", "Cold Brew", "Matcha Latte", "Truffle Mushroom Pizza", "Makhani Boss"].map(
  (name) => {
    const item = menu.flatMap((c) => c.sections.flatMap((s) => s.items)).find((i) => i.name === name);
    if (!item) throw new Error(`Home page signature "${name}" is not on the menu`);
    if (item.price === undefined) throw new Error(`Home page signature "${name}" has no price`);
    const price = Array.isArray(item.price) ? `From ₹${item.price[0]}` : `₹${item.price}`;
    return { name, description: item.description, price };
  },
);

const pairings = [
  {
    moment: "A slow morning",
    cafe: { name: "Flat White", src: "/images/latte-reflection.jpg" },
    salon: { name: "Hair Spa & Hair Rituals", src: "/images/hair-colour.jpg" },
  },
  {
    moment: "An hour to yourself",
    cafe: { name: "Matcha Latte", src: "/images/matcha.jpg" },
    salon: { name: "Manicure & Pedicure", src: "/images/nails.jpg" },
  },
  {
    moment: "Before the evening",
    cafe: { name: "Cold Brew", src: "/images/iced-coffee.jpg" },
    salon: { name: "Party Makeup", src: "/images/makeup.jpg" },
  },
];

const reasons = [
  {
    title: "One address",
    text: "Café and salon share a roof, so an appointment can become an afternoon and a coffee can become a new look.",
  },
  {
    title: "Six studios",
    text: "Hair, skin, body, relaxation, makeup and nails, from a quick refresh to a full bridal look.",
  },
  {
    title: "Ranges professionals trust",
    text: "Our salon works with L'Oréal, Skeyndor, Kanpeki, Nashi, Schwarzkopf and Pro-liss.",
  },
  {
    title: "Open until late",
    text: "Every day from 10 in the morning to 11 at night, for early flat whites and last-minute blow dries.",
  },
];

export default function Home() {
  return (
    <>
      <section className={`${styles.hero} dark`}>
        <div className={styles.panels}>
          <div className={styles.panel}>
            <HeroVideo name="home-cafe" alt="Milk poured into a cappuccino" sizes="(min-width: 64rem) 62vw, 100vw" />
          </div>
          <div className={styles.panel}>
            <HeroVideo name="home-salon" alt="A makeup artist brushing highlighter on a client's cheek" sizes="(min-width: 64rem) 62vw, 100vw" />
          </div>
        </div>
        <div className={`${styles.heroContent} wrap`}>
          <h1 className="display enter">
            Where Beauty Meets <br />
            the Art of Coffee.
          </h1>
          <div className={`${styles.heroSide} enter`} style={{ "--i": 2 } as React.CSSProperties}>
            <p className="lede">
              An elevated experience of indulgence, beauty, and connection. Discover the perfect blend
              of exceptional coffee and refined salon experiences at Cafelon.
            </p>
            <div className="actions">
              <Link className={`btn ${styles.toCafe}`} href="/cafe">Explore Café</Link>
              <Link className={`btn ${styles.toSalon}`} href="/salon">Discover Salon</Link>
              <BookMenu side="up" align="end" />
            </div>
          </div>
        </div>
        <VideoToggle />
      </section>

      <section className="section">
        <div className={`${styles.intro} wrap`}>
          <div className={`${styles.introText} reveal`}>
            <h2 className="title">A café, a salon, and the pleasure of not choosing between them.</h2>
            <p className="lede">
              Cafelon brings together the world of beauty, self-care and café culture. A thoughtfully
              designed destination where professional expertise meets comfort, creativity and
              personalised attention.
            </p>
            <Link className="link" href="/contact">Plan your visit</Link>
          </div>
          <div className={`${styles.mirror} reveal`}>
            <div className="frame">
              <Image src="/images/woman-coffee.jpg" alt="A guest in cream linen enjoying a coffee" fill sizes="(min-width: 64rem) 32vw, 75vw" />
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.cafe} section`}>
        <div className={`${styles.cafeGrid} wrap`}>
          <div className={`${styles.cafeImage} frame reveal`}>
            <Image src="/images/latte-reflection.jpg" alt="Milk poured into a cappuccino, reflected in a dark counter" fill sizes="(min-width: 64rem) 48vw, 100vw" />
          </div>
          <div className={`${styles.cafeText} reveal`}>
            <h2 className="title">The Café</h2>
            <p className="lede">
              Espresso pulled with care, cold brew and matcha, and a kitchen that moves easily from
              crisp starters to pizza and pasta.
            </p>
            <ul className={styles.signatures}>
              {signatures.map((s) => (
                <li key={s.name}>
                  <span>
                    <span className={styles.sigName}>{s.name}</span>
                    {s.description && <span className={styles.sigText}>{s.description}</span>}
                  </span>
                  <span className={styles.sigPrice}>{s.price}</span>
                </li>
              ))}
            </ul>
            <Link className="btn" href="/cafe#menu">View the full menu</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className={`${styles.salonHead} reveal`}>
            <h2 className="title">The Salon</h2>
            <p className="lede">
              Six studios for hair, skin, body and the finishing touches, with care chosen around you.
            </p>
          </div>
          <StudioIndex studios={studios.map(({ id, title, image }) => ({ id, title, image }))} />
        </div>
      </section>

      <section className={styles.gallery} aria-label="Life at Cafelon">
        <div className={`${styles.g1} frame reveal`}>
          <Image src="/images/cafe-interior.jpg" alt="Low chairs and warm lamps in a café" fill sizes="(min-width: 48rem) 34vw, 50vw" />
        </div>
        <div className={`${styles.g2} frame reveal`}>
          <Image src="/images/hair-tools.jpg" alt="Hands smoothing a length of dark hair" fill sizes="(min-width: 48rem) 66vw, 100vw" />
        </div>
        <div className={`${styles.g3} frame reveal`}>
          <Image src="/images/pasta.jpg" alt="Spaghetti with grated Parmesan on a stoneware plate" fill sizes="(min-width: 48rem) 33vw, 50vw" />
        </div>
        <div className={`${styles.g4} frame reveal`}>
          <Image src="/images/body.jpg" alt="Amber bottles and dried grasses in soft daylight" fill sizes="(min-width: 48rem) 33vw, 50vw" />
        </div>
      </section>

      <section className={`${styles.connect} section dark`}>
        <div className="wrap">
          <div className={`${styles.connectHead} reveal`}>
            <h2 className="title">Made to be enjoyed together.</h2>
            <p className="lede">Three ways to spend a little longer at Cafelon.</p>
          </div>
          <ul className={styles.pairings}>
            {pairings.map((p) => (
              <li key={p.moment} className="reveal">
                <div className={styles.shapes}>
                  <div className={`${styles.cup} frame`}>
                    <Image src={p.cafe.src} alt="" fill sizes="(min-width: 56rem) 16vw, 45vw" />
                  </div>
                  <div className={`${styles.oval} frame`}>
                    <Image src={p.salon.src} alt="" fill sizes="(min-width: 56rem) 13vw, 38vw" />
                  </div>
                </div>
                <h3 className="subtitle">{p.moment}</h3>
                <p>
                  {p.cafe.name}, then {p.salon.name}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className={`${styles.why} wrap`}>
          <h2 className="title reveal">Why Cafelon</h2>
          <dl>
            {reasons.map((r) => (
              <div key={r.title} className="reveal">
                <dt className="subtitle">{r.title}</dt>
                <dd>{r.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={styles.location}>
        <div className={`${styles.locationImage} frame`}>
          <Image src="/images/cafe-afternoon.jpg" alt="Late sun across a café wall and plants" fill sizes="(min-width: 64rem) 50vw, 100vw" />
        </div>
        <div className={`${styles.locationText} reveal`}>
          <h2 className="title">Find us in Kharadi</h2>
          <address className={styles.address}>
            {site.address.line1}
            <br />
            {site.address.line2}
            <br />
            {site.address.line3}
          </address>
          <p>
            {site.address.landmark}
            <br />
            {site.hours.label}
          </p>
          <div className="actions">
            <a className="btn" href={maps.directions} target="_blank" rel="noopener noreferrer">Open in Maps</a>
            <Link className="link" href="/contact">Contact and map</Link>
          </div>
        </div>
      </section>

      <BookingBand
        title="Your table is waiting. So is your chair."
        text="Tell us when suits you on WhatsApp and we will take it from there."
        image="/images/cafe-interior-dusk.jpg"
      />
    </>
  );
}
