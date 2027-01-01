// Server-side rules for the booking form. The browser's own checks can be skipped, so these are the real ones.
import { pickEnquiryOption } from "@/lib/enquiry-options";

export const bookingFields = ["name", "email", "phone", "service", "date", "time", "mode", "message"] as const;
export type BookingField = (typeof bookingFields)[number];
export type Booking = Record<BookingField, string>;
export type BookingErrors = Partial<Record<BookingField, string>>;

// Opening hours in Lagos time (keep in step with site.hours).
const WEEKDAY = { open: "09:00", close: "18:00" };
const WEEKEND = { open: "12:00", close: "16:00" };

export function readBooking(formData: FormData): Booking {
  const booking = {} as Booking;
  for (const key of bookingFields) {
    const value = formData.get(key);
    booking[key] = typeof value === "string" ? value.trim() : "";
  }
  return booking;
}

export function validateBooking(b: Booking, now = new Date()): BookingErrors {
  const errors: BookingErrors = {};

  if (b.name.length < 2 || b.name.length > 100) errors.name = "Enter your full name.";
  if (b.email.length > 254 || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(b.email))
    errors.email = "Enter a valid email address.";
  if (b.phone.length > 20 || !/^\+?[\d\s()-]{7,}$/.test(b.phone))
    errors.phone = "Enter a valid phone number.";
  if (!pickEnquiryOption(b.service)) errors.service = "Choose a service.";
  if (b.mode !== "online" && b.mode !== "in-person") errors.mode = "Choose online or in person.";
  if (b.message.length > 1000) errors.message = "Keep your message under 1000 characters.";

  // Lagos is UTC+1 all year, so shifting by one hour gives the local date and time.
  const lagosNow = new Date(now.getTime() + 60 * 60 * 1000).toISOString();
  const today = lagosNow.slice(0, 10);
  const day = new Date(`${b.date}T00:00:00Z`);
  const realDate =
    /^\d{4}-\d{2}-\d{2}$/.test(b.date) &&
    !Number.isNaN(day.getTime()) &&
    day.toISOString().startsWith(b.date); // rejects 31 February

  if (!realDate) errors.date = "Choose a date.";
  else if (b.date < today) errors.date = "Choose today or a later date.";

  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(b.time)) errors.time = "Choose a time.";
  else if (!errors.date) {
    const weekend = day.getUTCDay() === 0 || day.getUTCDay() === 6;
    const { open, close } = weekend ? WEEKEND : WEEKDAY;
    if (b.time < open || b.time > close)
      errors.time = weekend
        ? "Weekend hours are 12:00PM to 4:00PM."
        : "Weekday hours are 9:00AM to 6:00PM.";
    else if (b.date === today && b.time <= lagosNow.slice(11, 16))
      errors.time = "That time has passed. Choose a later one.";
  }

  return errors;
}
