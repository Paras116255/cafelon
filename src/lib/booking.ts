import { site, venues, type Venue } from "@/data/site";

export type Booking = {
  venue: Venue;
  name: string;
  phone: string;
  date: string; // yyyy-mm-dd
  time: string; // HH:mm, 24h
  guests: string;
  service: string;
  requests: string;
};

export type BookingErrors = Partial<Record<keyof Booking, string>>;

export const whatsappUrl = (venue: Venue, message: string = venues[venue].greeting) =>
  `https://wa.me/${venues[venue].whatsapp}?text=${encodeURIComponent(message)}`;

const toMinutes = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

/** Current date and time in Pune, whatever the visitor's own timezone. */
export function nowInPune(now = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(now)
      .map((p) => [p.type, p.value]),
  );
  return {
    date: `${parts.year}-${parts.month}-${parts.day}`,
    minutes: toMinutes(`${parts.hour}:${parts.minute}`),
  };
}

/** Half-hour slots from opening until 30 minutes before closing. */
export const timeSlots = (() => {
  const slots: string[] = [];
  for (let t = toMinutes(site.hours.opens); t < toMinutes(site.hours.closes); t += 30) {
    slots.push(`${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`);
  }
  return slots;
})();

export function formatTime(time: string) {
  const [h, m] = time.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

export function validateBooking(b: Booking, now = new Date()): BookingErrors {
  const errors: BookingErrors = {};
  const pune = nowInPune(now);

  if (b.name.trim().length < 2) errors.name = "Please enter your full name.";

  const digits = b.phone.replace(/\D/g, "");
  if (!/^[+\d\s()-]+$/.test(b.phone.trim()) || digits.length < 10 || digits.length > 15)
    errors.phone = "Please enter a valid phone number, at least 10 digits.";

  if (!/^\d{4}-\d{2}-\d{2}$/.test(b.date)) errors.date = "Please choose a date.";
  else if (b.date < pune.date) errors.date = "Please choose today or a later date.";

  if (!timeSlots.includes(b.time)) errors.time = "Please choose a time.";
  else if (b.date === pune.date && toMinutes(b.time) <= pune.minutes)
    errors.time = "That time has passed. Please choose a later one.";

  if (b.venue === "cafe" && !b.guests) errors.guests = "Please choose the number of guests.";
  if (b.venue === "salon" && !b.service) errors.service = "Please choose a service.";

  return errors;
}

export function bookingMessage(b: Booking) {
  const lines = [
    b.venue === "cafe"
      ? "Hello Cafelon, I would like to reserve a table."
      : "Hello Cafelon, I would like to book a chair at the salon.",
    "",
    `*Name:* ${b.name.trim()}`,
    `*Phone:* ${b.phone.trim()}`,
    `*Date:* ${formatDate(b.date)}`,
    `*Time:* ${formatTime(b.time)}`,
    b.venue === "cafe" ? `*Guests:* ${b.guests}` : `*Service:* ${b.service}`,
  ];
  if (b.requests.trim()) lines.push(`*Requests:* ${b.requests.trim()}`);
  lines.push("", "Please let me know if this is available.");
  return lines.join("\n");
}
