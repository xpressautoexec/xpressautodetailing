import { trackEvent } from "@/lib/tracking";

/**
 * The embed kit checks the message origin against the hub before it fires the
 * window "xpress:booked" event; this only cleans the booking number and records each one once.
 */
const seen = new Set<string>();

export const cleanBookingNumber = (value: unknown): string | null => {
  if (typeof value !== "string") return null;
  const n = value.trim();
  return n && n.length <= 40 && /^[A-Za-z0-9_-]+$/.test(n) ? n : null;
};

/** Google Ads "Book" conversion on a confirmed hub booking. Returns false for duplicates or junk. */
export const trackHubBooked = (value: unknown): boolean => {
  const bookingNumber = cleanBookingNumber(value);
  if (!bookingNumber || seen.has(bookingNumber)) return false;
  seen.add(bookingNumber);
  trackEvent("hub_booked", { booking_number: bookingNumber });
  trackEvent("conversion", {
    send_to: "AW-17894848842/saGECKSR0rEdEMry9tRC",
    transaction_id: bookingNumber,
  });
  return true;
};
