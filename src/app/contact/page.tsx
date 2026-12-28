import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/PageHero";
import { ReservationForm } from "@/components/ReservationForm";
import { VenueIcon } from "@/components/icons";
import { maps, site, venues, type Venue } from "@/data/site";
import { studios } from "@/data/salon";
import { whatsappUrl } from "@/lib/booking";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact & Reservations",
  description:
    "Reserve a table or book a salon chair at Cafelon. Shop A6 & A7, SSR Tower, South Main Road, Kharadi, Pune 411014. Open every day, 10 AM to 11 PM.",
  alternates: { canonical: "/contact" },
};

const serviceOptions = studios.map((s) => ({
  studio: s.title,
  services: s.groups.flatMap((g) => g.services.map((x) => x.name)),
}));

export default function ContactPage() {
  return (
    <>
      <PageHero
        short
        title="Come and see us."
        text="Reserve a table, book a chair, or simply ask. We are here every day until 11 at night."
        image={{ src: "/images/iced-table.jpg", alt: "Iced coffee on a wooden table by a window" }}
      />

      <section className="section">
        <div className={`${styles.grid} wrap`}>
          <div className={styles.details}>
            <div>
              <h2 className="subtitle">Address</h2>
              <address>
                {site.address.line1}
                <br />
                {site.address.line2}
                <br />
                {site.address.line3}
              </address>
              <p>{site.address.landmark}</p>
            </div>
            <div>
              <h2 className="subtitle">Hours</h2>
              <p>{site.hours.label}</p>
            </div>
            {(Object.keys(venues) as Venue[]).map((v) => (
              <div key={v}>
                <h2 className="subtitle">{venues[v].label}</h2>
                <p>
                  <a href={`tel:${venues[v].tel}`}>{venues[v].phone}</a>
                </p>
                <a className={styles.book} href={whatsappUrl(v)} target="_blank" rel="noopener noreferrer">
                  <VenueIcon venue={v} size={22} />
                  {venues[v].action}
                </a>
              </div>
            ))}
          </div>

          <div id="reserve" className={styles.reserve}>
            <h2 className="title">Make a reservation</h2>
            <Suspense>
              <ReservationForm serviceOptions={serviceOptions} />
            </Suspense>
          </div>
        </div>
      </section>

      <section className={styles.map} aria-labelledby="map-title">
        <div className={`${styles.mapHead} wrap`}>
          <div>
            <h2 id="map-title" className="title">SSR Tower, Kharadi</h2>
            <p>South Main Road, next to EON School</p>
          </div>
          <a className="btn" href={maps.directions} target="_blank" rel="noopener noreferrer">
            Open in Maps
          </a>
        </div>
        <iframe
          src={maps.embed}
          title="Map showing Cafelon at SSR Tower, Kharadi, Pune"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
}
