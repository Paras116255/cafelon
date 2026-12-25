import { venues, type Venue } from "@/data/site";
import { whatsappUrl } from "@/lib/booking";
import styles from "./BookingOptions.module.css";

/** The two WhatsApp choices, shared by the dropdown and the floating widget. */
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
            <span className={styles[id]} aria-hidden="true" />
            <span>
              <span className={styles.action}>{venues[id].action}</span>
              <span className={styles.detail}>{venues[id].label} WhatsApp</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
