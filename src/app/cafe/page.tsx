import type { Metadata } from "next";
import Image from "next/image";
import { BookingBand } from "@/components/BookingBand";
import { MenuBrowser } from "@/components/MenuBrowser";
import { PageHero } from "@/components/PageHero";
import { VenueIcon } from "@/components/icons";
import { menu } from "@/data/menu";
import { venues } from "@/data/site";
import { whatsappUrl } from "@/lib/booking";
import styles from "./cafe.module.css";

export const metadata: Metadata = {
  title: "Café & Menu",
  description:
    "The Cafelon café menu in Kharadi, Pune: espresso, cold brew, matcha, frappes, shakes, salads, burgers, pizza and pasta, with prices.",
  alternates: { canonical: "/cafe" },
};

export default function CafePage() {
  return (
    <>
      <PageHero
        title="Coffee, taken seriously. Time, taken slowly."
        text="Espresso, cold brew, matcha and an all-day kitchen, from 10 in the morning until 11 at night."
        video={{ name: "cafe", alt: "A barista steaming milk at an espresso machine" }}
      >
        <a className="btn btn-solid" href={whatsappUrl("cafe")} target="_blank" rel="noopener noreferrer">
          <VenueIcon venue="cafe" />
          {venues.cafe.action}
        </a>
        <a className="btn" href="#menu">See the menu</a>
      </PageHero>

      <section className="section">
        <div className={`${styles.intro} wrap`}>
          <div className={`${styles.small} frame reveal`}>
            <Image src="/images/tea.jpg" alt="Tea poured from a glass pot" fill sizes="(min-width: 64rem) 22vw, 45vw" />
          </div>
          <div className={`${styles.text} reveal`}>
            <h2 className="title">A table for every kind of day.</h2>
            <p className="lede">
              A quick cortado before work. A long lunch over pasta. Something iced while you wait for a
              friend in the salon. The café keeps its own unhurried rhythm, and the kitchen keeps up.
            </p>
          </div>
          <div className={`${styles.large} frame reveal`}>
            <Image src="/images/cooler.jpg" alt="Layered citrus cooler with a slice of lemon" fill sizes="(min-width: 64rem) 28vw, 50vw" />
          </div>
        </div>
      </section>

      <MenuBrowser menu={menu} />

      <BookingBand
        title="Save your favourite corner."
        text="Send us a date and time. Your table is reserved once we reply."
        image="/images/iced-table.jpg"
      />
    </>
  );
}
