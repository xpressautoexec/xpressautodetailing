import {
  AUTO_PACKAGES,
  CAR_PPF,
  CERAMIC_PACKAGES,
  HEADLIGHT_RESTORATION,
  RV_BUNDLES,
  TRAINING,
  WINDSHIELD_HUB_SIZE,
  WINDSHIELD_PPF,
  bookingHref,
  carPpfPrice,
  money,
  trainingBookUrl,
} from "@/data/pricing";

/** Promo code for the 3-minute offer: 5% off, one use per customer (WEB5 in the hub and in Fieldd > Discounts). */
export const OFFER_CODE = "WEB5";
export const OFFER_PCT = 5;

export type OfferVehicle = "sedan" | "suv" | "minivan" | "truck" | "rv";

export type Offer = {
  name: string;
  price: string;
  href: string;
  need: string;
  training?: boolean;
};

/**
 * The package each service page leads with, priced for the visitor's vehicle.
 * Used by the 3-minute offer when the visitor hasn't picked a package yet.
 * `promo` is only added when the visitor has claimed the offer.
 */
export const offerFor = (path: string, v: OfferVehicle, promo?: string): Offer | null => {
  const o = (source: string, size: string) => ({ source, size, ...(promo ? { promo } : {}) });
  if (path === "/training") {
    const c = TRAINING[0];
    const href = trainingBookUrl(c);
    return href ? { name: c.name, price: money(c.price), href, need: "Training", training: true } : null;
  }
  const size = v === "rv" ? "truck" : v;
  if (path.startsWith("/rv") || v === "rv") {
    const b = RV_BUNDLES.find((x) => x.id === "washseal")!;
    const href = bookingHref("rvbundle:washseal", b.book, o("timed-offer", "rv"));
    return href ? { name: `RV ${b.name}`, price: `${money(b.price)}/ft`, href, need: "RV wash & seal" } : null;
  }
  if (path.startsWith("/detailing") || path.startsWith("/auto-detailing") || path === "/") {
    const p = AUTO_PACKAGES.find((x) => x.id === "showroom")!;
    const href = bookingHref(`auto:${p.id}`, p.book[size], o("timed-offer", size));
    return href ? { name: p.name, price: money(p.price[size]), href, need: "Full detail" } : null;
  }
  if (path.startsWith("/ceramic") || path.startsWith("/paint-correction")) {
    const p = CERAMIC_PACKAGES.find((x) => x.id === "signature")!;
    const href = bookingHref(`ceramic:${p.id}`, p.book[size], o("timed-offer", size));
    return href ? { name: "Coat 3-Year ceramic", price: money(p.prices[size]), href, need: "Paint correction/ceramic" } : null;
  }
  if (path.startsWith("/paint-protection-film")) {
    const p = CAR_PPF.find((x) => x.id === "full-front")!;
    const s = size === "sedan" ? "car" : size === "truck" ? "truck" : "suv";
    const href = bookingHref("ppf:full-front", p.book[s], o("timed-offer", s));
    return href ? { name: "Full Front PPF", price: money(carPpfPrice(p.price, s)), href, need: "PPF/windshield film" } : null;
  }
  if (path.startsWith("/windshield-ppf")) {
    const id = size === "sedan" ? "compact" : size === "truck" ? "fullsize" : "midsize";
    const t = WINDSHIELD_PPF.find((x) => x.id === id)!;
    const href = bookingHref("windshield:gt3", t.book, o("timed-offer", WINDSHIELD_HUB_SIZE[id]));
    return href ? { name: "ExoShield GT3+ windshield film", price: money(t.price), href, need: "PPF/windshield film" } : null;
  }
  if (path.startsWith("/headlight-restoration")) {
    const href = bookingHref("headlights", HEADLIGHT_RESTORATION.book, o("timed-offer", size));
    return href ? { name: "Headlight restoration", price: money(HEADLIGHT_RESTORATION.standalone), href, need: "Not sure" } : null;
  }
  return null;
};

/** Adds or replaces the promo on a hub /book link. */
export const withPromo = (href: string, promo: string): string => {
  try {
    const u = new URL(href);
    u.searchParams.set("promo", promo);
    return u.toString();
  } catch {
    return href;
  }
};

/** Dates as YYYY-MM-DD in the visitor's local time. */
export const isoDate = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export type Timing = "tomorrow" | "this-week" | "next-week" | "date" | "looking";

/**
 * Earliest date to open the schedule on. Online booking needs 24 hours, so "tomorrow" and
 * "this week" both start tomorrow; "next week" starts next Monday.
 */
export const preferredDate = (t: Exclude<Timing, "looking" | "date">, now = new Date()): string => {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (t === "next-week") {
    const toMonday = ((8 - d.getDay()) % 7) || 7;
    d.setDate(d.getDate() + toMonday);
  } else {
    d.setDate(d.getDate() + 1);
  }
  return isoDate(d);
};
