import type { Metadata } from "next";
import Image from "next/image";
import { BookingBand } from "@/components/BookingBand";
import { PageHero } from "@/components/PageHero";
import { professionalRanges, studios } from "@/data/salon";
import { venues } from "@/data/site";
import { VenueIcon } from "@/components/icons";
import { whatsappUrl } from "@/lib/booking";
import styles from "./salon.module.css";

export const metadata: Metadata = {
  title: "Salon & Services",
  description:
    "Hair, skin, body care, relaxation, makeup and nails at Cafelon Salon in Kharadi, Pune. Explore every service and book your chair.",
  alternates: { canonical: "/salon" },
};

const hasPrices = studios.some((s) => s.groups.some((g) => g.services.some((x) => x.price)));

export default function SalonPage() {
  return (
    <>
      <PageHero
        title="The quiet luxury of being looked after."
        text="Six studios for hair, skin, body and the finishing touches. Take a chair, and take your time."
        video={{ name: "salon", alt: "A makeup artist at work beside a round lit mirror" }}
      >
        <a className="btn btn-solid" href={whatsappUrl("salon")} target="_blank" rel="noopener noreferrer">
          <VenueIcon venue="salon" />
          {venues.salon.action}
        </a>
        <a className="btn" href="#services">See our services</a>
      </PageHero>

      <section className="section">
        <div className={`${styles.intro} wrap`}>
          <h2 className="title reveal">Every visit begins with a conversation.</h2>
          <div className="reveal">
            <p className="lede">
              Every individual is different. Tell us what concerns you, and let our experts guide you
              towards the right care, whether that is a fresh cut, a calmer complexion or a look for the
              biggest day of the year.
            </p>
          </div>
        </div>
      </section>

      <div id="services" className={styles.services}>
        <nav className={styles.bar} aria-label="Salon studios">
          <ul>
            {studios.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.title}</a>
              </li>
            ))}
          </ul>
        </nav>

        {studios.map((s) => (
          <section key={s.id} id={s.id} className={styles.studio} aria-labelledby={`${s.id}-title`}>
            <div className={`${styles.studioGrid} wrap`}>
              <div className={styles.aside}>
                <div className={`${styles.photo} frame reveal`}>
                  <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width: 64rem) 40vw, 100vw" />
                </div>
              </div>
              <div className={styles.body}>
                <header className={`${styles.studioHead} reveal`}>
                  <h2 id={`${s.id}-title`} className="title">{s.title}</h2>
                  <p className="lede">{s.intro}</p>
                </header>
                {s.groups.map((g) => (
                  <div key={g.title} className={`${styles.group} reveal`}>
                    <h3 className="subtitle">{g.title}</h3>
                    <ul>
                      {g.services.map((x) => (
                        <li key={x.name}>
                          <h4>{x.name}</h4>
                          <p>{x.description}</p>
                          {x.price && <p className={styles.price}>{x.price}</p>}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <a
                  className="btn"
                  href={whatsappUrl(
                    "salon",
                    `Hello Cafelon, I would like to book a chair at the salon. I'm interested in: ${s.title}.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book {s.title}
                </a>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className={`${styles.ranges} section`}>
        <div className="wrap">
          <h2 className="subtitle reveal">Professional ranges we use</h2>
          <ul className="reveal">
            {professionalRanges.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          {!hasPrices && (
            <p className={styles.quote}>
              Pricing depends on the service and what suits you.{" "}
              <a
                className="link"
                href={whatsappUrl("salon", "Hello Cafelon, could you please share your salon prices?")}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ask for current prices on WhatsApp
              </a>
            </p>
          )}
        </div>
      </section>

      <BookingBand
        lead="salon"
        title="Take a seat. We'll take care of the rest."
        text="Send us a date, a time and what you have in mind. Your chair is reserved once we reply."
        image="/images/salon-interior.jpg"
      />
    </>
  );
}
