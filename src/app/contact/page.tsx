import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { InstagramIcon } from "@/components/icons";
import { maps, site, venues, type Venue } from "@/data/site";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Find and call Cafelon Café and Salon. Shop A6 & A7, SSR Tower, South Main Road, Kharadi, Pune 411014. Open every day, 10 AM to 6 PM.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        short
        title="Come and see us."
        text="Find us in Kharadi, or call the café or the salon directly."
        image={{ src: "/images/iced-table.jpg", alt: "Iced coffee on a wooden table by a window" }}
      />

      <section className="section">
        <div className={`${styles.details} wrap`}>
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
            </div>
          ))}
          <div>
            <h2 className="subtitle">Instagram</h2>
            <p>
              <a className={styles.social} href={site.instagram} target="_blank" rel="noopener noreferrer">
                <InstagramIcon size={22} />
                @thecafelon
              </a>
            </p>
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
