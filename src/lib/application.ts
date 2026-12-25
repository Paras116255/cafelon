import { careers } from "@/data/site";

export type Application = { name: string; email: string; phone: string; comment: string };

/** Only the email is required. A phone number is checked if one is given. */
export function validateApplication(a: Application) {
  const errors: Partial<Application> = {};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a.email.trim()))
    errors.email = "Please enter a valid email address.";

  const phone = a.phone.trim();
  const digits = phone.replace(/\D/g, "").length;
  if (phone && (!/^[+\d\s()-]+$/.test(phone) || digits < 10 || digits > 15))
    errors.phone = "Please enter a valid phone number, at least 10 digits.";
  return errors;
}

export function applicationUrl(a: Application) {
  const lines = ["Hello Cafelon, I would like to join your team.", ""];
  if (a.name.trim()) lines.push(`*Name:* ${a.name.trim()}`);
  lines.push(`*Email:* ${a.email.trim()}`);
  if (a.phone.trim()) lines.push(`*Phone:* ${a.phone.trim()}`);
  if (a.comment.trim()) lines.push(`*Comment:* ${a.comment.trim()}`);
  return `https://wa.me/${careers.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
}
