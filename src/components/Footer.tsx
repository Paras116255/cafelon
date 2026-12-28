import Image from "next/image";
import Link from "next/link";
import { maps, nav, site, venues, type Venue } from "@/data/site";
import { whatsappUrl } from "@/lib/booking";
import { VenueIcon } from "./icons";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={`${styles.footer} dark`}>
      <div className="wrap">
        <div className={styles.top}>
          <div className={styles.brand}>
            <Image className={styles.logo} src="/images/logo.png" alt="Cafelon Café & Salon" width={1000} height={337} sizes="18rem" />
            <p className={styles.about}>
              A café and salon under one roof in Kharadi, Pune. Come for the coffee, stay for the
              chair, or the other way around.
            </p>
            <div className="actions">
              {(Object.keys(venues) as Venue[]).map((v) => (
                <a key={v} className="btn" href={whatsappUrl(v)} target="_blank" rel="noopener noreferrer">
                  <VenueIcon venue={v} />
                  {venues[v].action}
                </a>
              ))}
            </div>
          </div>

          <nav className={styles.col} aria-label="Footer">
            <h2>Explore</h2>
            {nav.map((n) => (
              <Link key={n.href} href={n.href}>
                {n.label}
              </Link>
            ))}
            {site.instagram ? (
              <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            ) : (
              <span className={styles.pending}>Instagram, coming soon</span>
            )}
          </nav>

          <div className={styles.col}>
            <h2>Visit</h2>
            <address>
              <a href={maps.directions} target="_blank" rel="noopener noreferrer">
                {site.address.line1}
                <br />
                {site.address.line2}
                <br />
                {site.address.line3}
              </a>
            </address>
            <p>{site.address.landmark}</p>
            <p>{site.hours.label}</p>
          </div>

          <div className={styles.col}>
            <h2>Call</h2>
            {(Object.keys(venues) as Venue[]).map((v) => (
              <a key={v} href={`tel:${venues[v].tel}`}>
                <span className={styles.label}>{venues[v].label}</span>
                {venues[v].phone}
              </a>
            ))}
          </div>
        </div>
        <p className={styles.legal}>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
