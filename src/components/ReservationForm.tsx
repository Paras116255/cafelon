"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { venues, type Venue } from "@/data/site";
import {
  bookingMessage,
  formatTime,
  nowInPune,
  timeSlots,
  validateBooking,
  whatsappUrl,
  type Booking,
  type BookingErrors,
} from "@/lib/booking";
import { VenueIcon } from "./icons";
import styles from "./ReservationForm.module.css";

type Props = { serviceOptions: { studio: string; services: string[] }[] };

const guestOptions = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "More than 10"];

const choices: { venue: Venue; title: string }[] = [
  { venue: "cafe", title: "Reserve a Table" },
  { venue: "salon", title: "Book a Chair" },
];

function Field({
  id,
  label,
  error,
  wide,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={styles.field} data-wide={wide} data-invalid={!!error}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error && (
        <p id={`${id}-error`} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}

export function ReservationForm({ serviceOptions }: Props) {
  const [booking, setBooking] = useState<Booking>({
    venue: "cafe",
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    service: "",
    requests: "",
  });
  const [errors, setErrors] = useState<BookingErrors>({});
  const [sentUrl, setSentUrl] = useState("");
  const [minDate, setMinDate] = useState<string>();
  const form = useRef<HTMLFormElement>(null);

  // After mount, because the server's "today" may not be the visitor's.
  useEffect(() => setMinDate(nowInPune().date), []);

  const set = (key: keyof Booking, value: string) => {
    setBooking((b) => ({ ...b, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
    setSentUrl("");
  };

  const setVenue = (venue: Venue) => {
    setBooking((b) => ({ ...b, venue }));
    setErrors({});
    setSentUrl("");
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = validateBooking(booking);
    setErrors(found);
    const first = (["name", "phone", "date", "time", "guests", "service"] as const).find((k) => found[k]);
    if (first) {
      form.current?.querySelector<HTMLElement>(`#book-${first}`)?.focus();
      return;
    }
    const url = whatsappUrl(booking.venue, bookingMessage(booking));
    const tab = window.open(url, "_blank");
    if (tab) tab.opener = null;
    else window.location.assign(url); // pop-up blocked
    setSentUrl(url);
  };

  const bind = (key: Exclude<keyof Booking, "venue">) => ({
    // Prefixed, because the popup shares the page with other forms.
    id: `book-${key}`,
    name: key,
    value: booking[key],
    onChange: (e: { target: { value: string } }) => set(key, e.target.value),
    "aria-invalid": !!errors[key],
    "aria-describedby": errors[key] ? `book-${key}-error` : undefined,
  });

  return (
    <form ref={form} className={styles.form} onSubmit={submit} noValidate>
      <fieldset className={styles.choice}>
        <legend className="sr-only">What would you like to book?</legend>
        {choices.map((c) => (
          <label key={c.venue}>
            <input
              type="radio"
              name="venue"
              value={c.venue}
              checked={booking.venue === c.venue}
              onChange={() => setVenue(c.venue)}
            />
            <span>
              <VenueIcon venue={c.venue} size={28} />
              {c.title}
              <small>{venues[c.venue].label}</small>
            </span>
          </label>
        ))}
      </fieldset>

      <div className={styles.fields}>
        <Field id="book-name" label="Full name" error={errors.name}>
          <input {...bind("name")} type="text" autoComplete="name" required />
        </Field>
        <Field id="book-phone" label="Phone number" error={errors.phone}>
          <input {...bind("phone")} type="tel" autoComplete="tel" inputMode="tel" required />
        </Field>
        <Field id="book-date" label="Date" error={errors.date}>
          <input {...bind("date")} type="date" min={minDate} required />
        </Field>
        <Field id="book-time" label="Time" error={errors.time}>
          <select {...bind("time")} required>
            <option value="">Choose a time</option>
            {timeSlots.map((t) => (
              <option key={t} value={t}>{formatTime(t)}</option>
            ))}
          </select>
        </Field>
        {booking.venue === "cafe" ? (
          <Field key="guests" id="book-guests" label="Number of guests" error={errors.guests} wide>
            <select {...bind("guests")} required>
              {guestOptions.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </Field>
        ) : (
          <Field key="service" id="book-service" label="Desired salon service" error={errors.service} wide>
            <select {...bind("service")} required>
              <option value="">Choose a service</option>
              <option>Not sure yet, please advise</option>
              {serviceOptions.map((o) => (
                <optgroup key={o.studio} label={o.studio}>
                  {o.services.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </optgroup>
              ))}
            </select>
          </Field>
        )}
        <Field id="book-requests" label="Additional requests (optional)" wide>
          <textarea {...bind("requests")} rows={3} maxLength={600} />
        </Field>
      </div>

      <div className={styles.submit}>
        <button type="submit" className="btn btn-solid">Book Now</button>
        <p>
          This opens WhatsApp with your details filled in, ready for you to send. Your reservation is
          confirmed once Cafelon replies.
        </p>
      </div>

      <div role="status">
        {sentUrl && (
          <p className={styles.sent}>
            Your message is ready in WhatsApp. Press send there to reach our{" "}
            {booking.venue === "cafe" ? "café" : "salon"} team.{" "}
            <a className="link" href={sentUrl} target="_blank" rel="noopener noreferrer">
              Open WhatsApp again
            </a>
          </p>
        )}
      </div>
    </form>
  );
}
