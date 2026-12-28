import Image from "next/image";
import { venues, type Venue } from "@/data/site";
import { whatsappUrl } from "@/lib/booking";
import { VenueIcon } from "./icons";
import styles from "./BookingBand.module.css";

type Props = {
  title: string;
  text: string;
  image: string;
  /** Which booking to lead with. Both are always offered. */
  lead?: Venue;
};

/** Closing call to action, used at the foot of the home, café and salon pages. */
export function BookingBand({ title, text, image, lead = "cafe" }: Props) {
  const order: Venue[] = lead === "cafe" ? ["cafe", "salon"] : ["salon", "cafe"];
  return (
    <section className={`${styles.band} dark`}>
      <Image src={image} alt="" fill sizes="100vw" />
      <div className={`${styles.content} wrap reveal`}>
        <h2 className="title">{title}</h2>
        <p className="lede">{text}</p>
        <div className="actions">
          {order.map((v, i) => (
            <a
              key={v}
              className={`btn ${i === 0 ? "btn-solid" : ""}`}
              href={whatsappUrl(v)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <VenueIcon venue={v} />
              {venues[v].action}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
