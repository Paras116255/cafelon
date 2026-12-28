import { venues, type Venue } from "@/data/site";
import { whatsappUrl } from "@/lib/booking";
import { VenueIcon } from "./icons";
import styles from "./BookingOptions.module.css";

/** The two booking choices, shared by the dropdown and the floating widget. */
export function BookingOptions({ onChoose }: { onChoose: () => void }) {
  return (
    <ul className={styles.list}>
      {(Object.keys(venues) as Venue[]).map((id) => (
        <li key={id}>
          <a
            className={styles.option}
            href={whatsappUrl(id)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onChoose}
          >
            <VenueIcon venue={id} size={30} />
            <span>
              <span className={styles.action}>{venues[id].action}</span>
              <span className={styles.detail}>{venues[id].label}</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
