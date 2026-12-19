import { isHubBookUrl, isHubCourseUrl, type HubMode } from "@/data/pricing";

export type BookLinkProps = {
  href: string;
  "data-xpress-course"?: string;
  target?: string;
  rel?: string;
  "data-xpress-book"?: HubMode;
  "data-service"?: string;
  "data-size"?: string;
  "data-promo"?: string;
  "data-pass"?: string;
};

/**
 * Attributes for an external booking link. A hub /book link keeps its real href (the fallback
 * when the embed kit hasn't loaded) and carries data-xpress-book plus the booking hints, so the
 * kit opens it on the page as a popup or sidebar. Fieldd links open in a new tab as before.
 * A hub course link (/book/course) cannot be framed, so it is a plain link in the same tab.
 */
export const bookLinkProps = (href: string, mode: HubMode = "popup"): BookLinkProps => {
  if (isHubCourseUrl(href)) return { href, "data-xpress-course": new URL(href).searchParams.get("course") ?? "" };
  const props: BookLinkProps = { href, target: "_blank", rel: "noopener noreferrer" };
  if (!isHubBookUrl(href)) return props;
  const q = new URL(href).searchParams;
  props["data-xpress-book"] = mode;
  const service = q.get("service");
  const size = q.get("size");
  const promo = q.get("promo");
  const pass = q.get("pass");
  if (service) props["data-service"] = service;
  if (size) props["data-size"] = size;
  if (promo) props["data-promo"] = promo;
  if (pass) props["data-pass"] = pass;
  return props;
};

/** Hooks the hub's view tracking reads on each package card. */
export const packageTrackProps = (id: string, name: string, price?: number | string | null) => ({
  "data-xpress-package": id,
  "data-package-name": name,
  ...(price ? { "data-package-price": String(price) } : {}),
});

/** "Deep Clean & Seal" -> "deep-clean-seal", for cards that have no package id of their own. */
export const slugId = (name: string) => name.toLowerCase().replace(/&/g, " ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

/** The hub embed kit (index.html, https://<hub>/embed/xpress-booking.js). */
type XpressBookingApi = {
  open: (o: { mode?: HubMode; service?: string; size?: string; promo?: string; pass?: string }) => void;
  mountInline?: (el: Element, o?: Record<string, unknown>) => unknown;
};
export const xpressBooking = (): XpressBookingApi | null => {
  if (typeof window === "undefined") return null;
  const api = (window as unknown as { XpressBooking?: XpressBookingApi }).XpressBooking;
  return api && typeof api.open === "function" ? api : null;
};
