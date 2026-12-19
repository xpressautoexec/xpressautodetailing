import { describe, expect, it } from "vitest";
import { offerFor, OFFER_CODE } from "@/lib/offers";
import { recommend } from "@/data/finder";
import {
  AUTO_PACKAGES,
  CAR_PPF,
  CERAMIC_PACKAGES,
  FIELDD_KEEP,
  GLOSS_PACKAGE,
  HEADLIGHT_RESTORATION,
  HEAVY_DUTY_ULTRA,
  HUB_BOOKING_ORIGIN,
  HUB_DEFAULT_SIZE,
  HUB_SERVICE,
  HUB_SIZES,
  RV_BUNDLES,
  RV_SERVICES,
  RV_WINDSHIELD_ULTRA,
  TRAINING,
  VEHICLE_SIZES,
  WINDSHIELD_HUB_SIZE,
  WINDSHIELD_PPF,
  WORK_TRUCK_PACKAGE,
  bookingHref,
  buildHubBookUrl,
  fielddUrl,
  hubGeneralBookUrl,
  isHubBookUrl,
  toHubSize,
} from "@/data/pricing";
import { bookLinkProps, packageTrackProps } from "@/lib/bookLink";
import { cleanBookingNumber, trackHubBooked } from "@/lib/hubBookingMessages";
import catalog from "./fixtures/hub-catalog.json";

const HUB = "https://xpresshub-ochre.vercel.app";

/** Same matching rule as the hub's resolveDeepLinkService (src/lib/booking-deeplink.ts): id or label slug, first wins. */
const resolve = (value: string) => catalog.services.find((s) => s.id === value || s.slug === value);
const ambiguous = (value: string) => catalog.services.filter((s) => s.id === value || s.slug === value).length > 1;

/** Services where the page has no vehicle size; the customer picks it in the hub. */
const SIZE_PICKED_IN_HUB = new Set(["headlights"]);

type Target = { key: string; fieldd: string | null | undefined; size?: string; label: string };

/** Every package button on the site, with the size its page sends. Mirrors the components. */
const targets = (): Target[] => {
  const t: Target[] = [];
  for (const p of AUTO_PACKAGES) {
    for (const { id: size } of VEHICLE_SIZES) {
      t.push({ key: `auto:${p.id}`, fieldd: p.book[size], size, label: `${p.name} ${size}` });
      if (p.interiorOnly) t.push({ key: `auto:${p.id}:interior`, fieldd: p.interiorOnly.book[size], size, label: `${p.interiorOnly.name} ${size}` });
    }
  }
  for (const p of [...CERAMIC_PACKAGES, GLOSS_PACKAGE]) {
    for (const { id: size } of VEHICLE_SIZES) t.push({ key: `ceramic:${p.id}`, fieldd: p.book?.[size], size, label: `${p.name} ${size}` });
  }
  for (const p of CAR_PPF) {
    for (const size of ["car", "suv", "truck"] as const) t.push({ key: `ppf:${p.id}`, fieldd: p.book[size], size, label: `PPF ${p.name} ${size}` });
  }
  for (const w of WINDSHIELD_PPF) t.push({ key: "windshield:gt3", fieldd: w.book, size: WINDSHIELD_HUB_SIZE[w.id], label: `GT3+ ${w.id}` });
  for (const u of RV_WINDSHIELD_ULTRA) if (u.book) t.push({ key: `ultra:${u.id}`, fieldd: u.book, size: "rv", label: `ULTRA RV ${u.id}` });
  for (const u of HEAVY_DUTY_ULTRA) t.push({ key: `ultra:${u.id}`, fieldd: u.book, size: "truck_van", label: `ULTRA HD ${u.id}` });
  for (const w of WORK_TRUCK_PACKAGE.tiers) t.push({ key: `worktruck:${w.id}`, fieldd: w.book, size: "truck_van", label: `Work truck ${w.id}` });
  t.push({ key: "headlights", fieldd: HEADLIGHT_RESTORATION.book, label: "Headlights" });
  for (const s of RV_SERVICES) t.push({ key: `rv:${s.id}`, fieldd: s.book, size: "rv", label: `RV ${s.name}` });
  for (const b of RV_BUNDLES) t.push({ key: `rvbundle:${b.id}`, fieldd: b.book, size: "rv", label: `RV ${b.name}` });
  for (const c of TRAINING) if (c.book) t.push({ key: `training:${c.id}`, fieldd: c.book, size: HUB_DEFAULT_SIZE[`training:${c.id}`], label: c.name });
  return t;
};

const PII = /(@|%40|name=|email|phone|tel=|first|last)/i;

describe("Xpress Hub booking switch", () => {
  it("is on and points at the production hub", () => {
    expect(HUB_BOOKING_ORIGIN).toBe(HUB);
  });

  it("every HUB_SERVICE value is a real, unambiguous hub service", () => {
    for (const [key, value] of Object.entries(HUB_SERVICE)) {
      expect(resolve(value), `${key} -> ${value}`).toBeDefined();
      expect(ambiguous(value), `${key} -> ${value} matches two hub services`).toBe(false);
    }
  });

  it("FIELDD_KEEP entries are not also sent to the hub", () => {
    for (const key of Object.keys(FIELDD_KEEP)) expect(HUB_SERVICE[key]).toBeUndefined();
  });
});

describe("package buttons", () => {
  const all = targets();

  it("covers every package that has a booking link", () => {
    expect(all.length).toBeGreaterThan(60);
  });

  it.each(all.map((t) => [t.label, t] as const))("%s maps to a hub slug and size the hub sells, or is on the Fieldd keep-list", (_label, t) => {
    const href = bookingHref(t.key, t.fieldd, { source: "test", size: t.size });
    expect(href).toBeTruthy();
    if (FIELDD_KEEP[t.key]) {
      expect(href).toBe(fielddUrl(t.fieldd!));
      return;
    }
    expect(isHubBookUrl(href!), `${t.key} is not on the hub`).toBe(true);
    const q = new URL(href!).searchParams;
    const service = resolve(q.get("service")!);
    expect(service, `${t.key} service`).toBeDefined();
    const size = q.get("size");
    if (SIZE_PICKED_IN_HUB.has(t.key)) {
      expect(size).toBeNull();
    } else {
      expect(HUB_SIZES).toContain(size);
      expect(service!.sizes, `${t.key} is not priced for ${size} in the hub`).toContain(size);
    }
  });

  it("only the keep-list still books on Fieldd", () => {
    const onFieldd = all.filter((t) => !isHubBookUrl(bookingHref(t.key, t.fieldd, { source: "test", size: t.size })!));
    expect([...new Set(onFieldd.map((t) => t.key))].sort()).toEqual(Object.keys(FIELDD_KEEP).sort());
  });
});

describe("fallback links", () => {
  it("are plain hub /book URLs with attribution and no personal details", () => {
    const hrefs = [
      ...targets().map((t) => bookingHref(t.key, t.fieldd, { source: "test", size: t.size, promo: "WEB5" })!),
      hubGeneralBookUrl("hero")!,
    ].filter((h) => isHubBookUrl(h));
    expect(hrefs.length).toBeGreaterThan(50);
    for (const href of hrefs) {
      const url = new URL(href);
      expect(url.origin).toBe(HUB);
      expect(url.pathname).toBe("/book");
      expect(url.searchParams.get("utm_source")).toBe("website");
      expect(url.searchParams.has("embed")).toBe(false);
      for (const key of url.searchParams.keys()) expect(["size", "service", "promo", "pass", "utm_source", "utm_campaign"]).toContain(key);
      expect(url.search).not.toMatch(PII);
    }
  });

  it("builds a normalized URL with hub sizes", () => {
    expect(buildHubBookUrl("https://hub.test/", { source: "package-finder", size: "minivan", service: "deep-clean-seal", promo: "WEB5" }))
      .toBe("https://hub.test/book?size=three_row&service=deep-clean-seal&promo=WEB5&utm_source=website&utm_campaign=package-finder");
    expect(toHubSize("truck")).toBe("truck_van");
    expect(toHubSize("car")).toBe("sedan");
    expect(toHubSize("boat")).toBeUndefined();
  });

  it("recognizes only hub wizard URLs on the configured origin", () => {
    const url = buildHubBookUrl("https://hub.test", { source: "xpress-pass", pass: "gold" });
    expect(isHubBookUrl(url, null)).toBe(false);
    expect(isHubBookUrl(url, "https://hub.test")).toBe(true);
    expect(isHubBookUrl(url, "https://other.test")).toBe(false);
    expect(isHubBookUrl("https://hub.test/gift", "https://hub.test")).toBe(false);
    expect(isHubBookUrl("not a URL", "https://hub.test")).toBe(false);
  });
});

describe("embed attributes", () => {
  it("hub links carry data-xpress-book and the booking hints", () => {
    const href = bookingHref("auto:showroom", "eC", { source: "test", size: "minivan", promo: "WEB5" })!;
    expect(bookLinkProps(href, "popup")).toEqual({
      href,
      target: "_blank",
      rel: "noopener noreferrer",
      "data-xpress-book": "popup",
      "data-service": "deep-clean-seal",
      "data-size": "three_row",
      "data-promo": "WEB5",
    });
    expect(bookLinkProps(hubGeneralBookUrl("nav")!, "sidebar")["data-xpress-book"]).toBe("sidebar");
  });

  it("Fieldd links stay plain new-tab links", () => {
    const props = bookLinkProps("https://fieldd.me/q/msgfa", "popup");
    expect(props["data-xpress-book"]).toBeUndefined();
    expect(props.target).toBe("_blank");
  });

  it("package cards expose id, name and price for view tracking", () => {
    expect(packageTrackProps("showroom", "Deep Clean & Seal", 379)).toEqual({
      "data-xpress-package": "showroom",
      "data-package-name": "Deep Clean & Seal",
      "data-package-price": "379",
    });
    expect(packageTrackProps("rv-decal", "RV Decal", null)).not.toHaveProperty("data-package-price");
  });
});

describe("booking assistant and package finder", () => {
  it("send detailing and ceramic offers to the hub, with the code only once claimed", () => {
    expect(new URL(offerFor("/detailing", "suv")!.href).searchParams.get("promo")).toBeNull();
    const detailing = new URL(offerFor("/detailing", "suv", OFFER_CODE)!.href);
    expect(detailing.origin).toBe(HUB);
    expect(detailing.searchParams.get("service")).toBe("deep-clean-seal");
    expect(detailing.searchParams.get("promo")).toBe("WEB5");
    const ceramic = new URL(offerFor("/ceramic-coating", "minivan")!.href);
    expect(ceramic.searchParams.get("service")).toBe("coat-3-year");
    expect(ceramic.searchParams.get("size")).toBe("three_row");
  });

  it("send finder picks to the hub, including interior-only and PPF", () => {
    const interior = recommend("truck", "detailing", { needs: ["salt"], scope: "interior" });
    expect(isHubBookUrl(interior.book)).toBe(true);
    expect(new URL(interior.book).searchParams.get("size")).toBe("truck_van");
    const ppf = recommend("sedan", "ppf", { driving: "gravel" });
    expect(resolve(new URL(ppf.book).searchParams.get("service")!)?.label).toBe("PPF: Full Front +");
  });
});

describe("booking confirmations", () => {
  it("count each booking number once and ignore junk", () => {
    expect(cleanBookingNumber(" J-5015 ")).toBe("J-5015");
    expect(cleanBookingNumber("<script>")).toBeNull();
    expect(cleanBookingNumber(42)).toBeNull();
    expect(trackHubBooked("J-9001")).toBe(true);
    expect(trackHubBooked("J-9001")).toBe(false);
    expect(trackHubBooked("")).toBe(false);
  });
});
