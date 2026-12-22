import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import type { SupabaseClient } from "@supabase/supabase-js";
import { ArrowRight, Check, Copy, Phone, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { getAttribution } from "@/lib/attribution";
import { trackEvent } from "@/lib/tracking";
import { finderPickFor } from "@/lib/finderHandoff";
import { useHubBooking } from "@/lib/hubBooking";
import {
  AUTO_PACKAGES,
  CAR_PPF,
  VAULT,
  CERAMIC_PACKAGES,
  HEADLIGHT_RESTORATION,
  PHONE,
  RV_BUNDLES,
  TRAINING,
  WINDSHIELD_HUB_SIZE,
  WINDSHIELD_PPF,
  bookingHref,
  carPpfPrice,
  isHubBookUrl,
  isHubCourseUrl,
  trainingBookUrl,
  money,
} from "@/data/pricing";

/** Promo code: 5% off, one use per customer (WEB5 in the hub and in Fieldd > Discounts). */
export const ASSIST_CODE = "WEB5";
const STORE = "xp_assist_v1";
const SNOOZE_DAYS = 7;
const TEL = `tel:+1${PHONE.replace(/-/g, "")}`;

type Vehicle = "sedan" | "suv" | "minivan" | "truck" | "rv";
const VEHICLES: { id: Vehicle; label: string; short: string }[] = [
  { id: "sedan", label: "Car or coupe", short: "car" },
  { id: "suv", label: "SUV / crossover", short: "SUV" },
  { id: "minivan", label: "Minivan / 3-row", short: "minivan" },
  { id: "truck", label: "Pickup truck", short: "truck" },
  { id: "rv", label: "RV or trailer", short: "RV" },
];
const TIMES = ["This week", "Next 2 weeks", "This month", "Just looking"];

type Offer = {
  name: string;
  price: string;
  href: string;
  need: string;
  /** Promo code shown with this offer (defaults to WEB5, 5%). null = no code: courses carry no discount. */
  code?: string | null;
  pct?: number;
  /** Training offers skip the vehicle question and file leads as training requests. */
  training?: boolean;
};

const isTrainingPath = (path: string) => path === "/training";

/** The package each service page leads with, priced for the visitor's vehicle. */
export const offerFor = (path: string, v: Vehicle): Offer | null => {
  if (path === "/paint-protection-film/colour" || path.replace(/\/$/, "") === VAULT.href) return null;
  if (isTrainingPath(path)) {
    const c = TRAINING[0];
    return {
      name: c.name,
      price: money(c.price),
      href: trainingBookUrl(c, { source: "booking-assistant" })!,
      need: "Training",
      code: null,
      training: true,
    };
  }
  const size = v === "rv" ? "truck" : v;
  if (path.startsWith("/rv") || v === "rv") {
    const b = RV_BUNDLES.find((x) => x.id === "washseal")!;
    return {
      name: `RV ${b.name}`,
      price: `${money(b.price)}/ft`,
      href: bookingHref("rvbundle:washseal", b.book, { source: "booking-assistant", size: "rv", promo: ASSIST_CODE })!,
      need: "RV wash & seal",
    };
  }
  if (
    path.startsWith("/detailing") ||
    path.startsWith("/auto-detailing") ||
    path === "/"
  ) {
    const p = AUTO_PACKAGES.find((x) => x.id === "showroom")!;
    const href = bookingHref(`auto:${p.id}`, p.book[size], { source: "booking-assistant", size, promo: ASSIST_CODE })!;
    return {
      name: p.name,
      price: money(p.price[size]),
      href,
      need: "Full detail",
    };
  }
  if (path.startsWith("/ceramic") || path.startsWith("/paint-correction")) {
    const p = CERAMIC_PACKAGES.find((x) => x.id === "signature")!;
    const href = bookingHref(`ceramic:${p.id}`, p.book[size], { source: "booking-assistant", size, promo: ASSIST_CODE })!;
    return {
      name: "Coat 3-Year ceramic",
      price: money(p.prices[size]),
      href,
      need: "Paint correction/ceramic",
    };
  }
  if (path.startsWith("/paint-protection-film")) {
    const p = CAR_PPF.find((x) => x.id === "full-front")!;
    const s = size === "sedan" ? "car" : size === "truck" ? "truck" : "suv";
    return {
      name: "Full Front PPF",
      price: money(carPpfPrice(p.price, s)),
      href: bookingHref("ppf:full-front", p.book[s], { source: "booking-assistant", size: s, promo: ASSIST_CODE })!,
      need: "PPF/windshield film",
    };
  }
  if (path.startsWith("/windshield-ppf")) {
    const id =
      size === "sedan" ? "compact" : size === "truck" ? "fullsize" : "midsize";
    const t = WINDSHIELD_PPF.find((x) => x.id === id)!;
    return {
      name: "ExoShield GT3+ windshield film",
      price: money(t.price),
      href: bookingHref("windshield:gt3", t.book, { source: "booking-assistant", size: WINDSHIELD_HUB_SIZE[id], promo: ASSIST_CODE })!,
      need: "PPF/windshield film",
    };
  }
  if (path.startsWith("/headlight-restoration")) {
    return {
      name: "Headlight restoration",
      price: money(HEADLIGHT_RESTORATION.standalone),
      href: bookingHref("headlights", HEADLIGHT_RESTORATION.book, { source: "booking-assistant", size, promo: ASSIST_CODE })!,
      need: "Not sure",
    };
  }
  return null;
};

type Saved = {
  vehicle?: Vehicle;
  timing?: string;
  snoozedAt?: number;
  booked?: boolean;
  bookedAt?: number;
};
const load = (): Saved => {
  try {
    return JSON.parse(localStorage.getItem(STORE) ?? "{}") as Saved;
  } catch {
    return {};
  }
};
const save = (s: Saved) => {
  try {
    localStorage.setItem(STORE, JSON.stringify(s));
  } catch {
    /* private mode: the assistant still works for this visit */
  }
};

const db = supabase as unknown as SupabaseClient;

/**
 * Two quick questions while someone browses a service page, then the package they're looking at,
 * priced for their vehicle, with 5% off to book now. Optional name + phone saves a lead.
 */
const BookingAssistant = () => {
  const { open: openHubBooking } = useHubBooking();
  const { pathname } = useLocation();
  const [saved, setSaved] = useState<Saved>({});
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [lead, setLead] = useState({ name: "", phone: "" });
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => setSaved(load()), []);

  /** Package picked in the home page finder for this page: overrides the default offer. */
  const pick = useMemo(() => (typeof window === "undefined" ? null : finderPickFor(pathname)), [pathname]);
  const eligible = useMemo(
    () => (pick !== null || offerFor(pathname, "sedan") !== null) && pathname !== "/",
    [pathname, pick],
  );
  // A fresh finder pick reopens the assistant even after an earlier dismissal or booking.
  const pickIsNew =
    !!pick && pick.at > (saved.snoozedAt ?? 0) && pick.at > (saved.bookedAt ?? 0);
  const snoozed =
    !pickIsNew &&
    (saved.booked ||
      (saved.snoozedAt && Date.now() - saved.snoozedAt < SNOOZE_DAYS * 864e5));

  // Open once the visitor is clearly reading: a third of the page, or 40 seconds.
  useEffect(() => {
    setOpen(false);
    if (!eligible || snoozed) return;
    let shown = false;
    const show = () => {
      if (shown) return;
      shown = true;
      const s = load();
      if (pick) {
        // The finder already knows the vehicle and package: go straight to timing.
        const next = { ...s, vehicle: pick.vehicle, timing: undefined };
        save(next);
        setSaved(next);
        setStep(1);
      } else {
        setStep(s.vehicle || isTrainingPath(pathname) ? (s.timing ? 2 : 1) : 0);
      }
      setOpen(true);
      trackEvent("assistant_open", { path: pathname });
    };
    const onScroll = () => {
      // The finder scrolls to the package automatically. Give it time to be read.
      if (pick) return;
      const max = document.documentElement.scrollHeight - innerHeight;
      if (max > 0 && scrollY / max > 0.33) show();
    };
    // Coming from the finder, they have chosen a package: offer it once they have seen it.
    const t = setTimeout(show, 40000);
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(t);
      removeEventListener("scroll", onScroll);
    };
  }, [pathname, eligible, snoozed, pick]);

  if (!open) return null;

  const update = (s: Saved) => {
    const next = { ...saved, ...s };
    setSaved(next);
    save(next);
  };
  const close = () => {
    update({ snoozedAt: Date.now() });
    setOpen(false);
    trackEvent("assistant_dismiss", { path: pathname, step });
  };
  const vehicleLabel = VEHICLES.find((v) => v.id === saved.vehicle)?.label;
  const offer: Offer | null = pick
    ? {
        name: pick.rec.name,
        price: pick.rec.price,
        href: pick.rec.book,
        need: pick.rec.need,
      }
    : saved.vehicle || isTrainingPath(pathname)
      ? offerFor(pathname, saved.vehicle ?? "sedan")
      : null;
  const code = offer?.code === null ? null : (offer?.code ?? ASSIST_CODE);
  /** The hub link already carries the code, so the customer doesn't type it. */
  const applied = !!offer && isHubBookUrl(offer.href) && new URL(offer.href).searchParams.get("promo") === code;
  const pct = offer?.pct ?? 5;
  const offered = code ? ` · Offered ${code} ${pct}% off` : "";
  /** Opens in this tab: the hub booking opens on the page, the hub course page is a plain link. */
  const sameTab = !!offer && (isHubBookUrl(offer.href) || isHubCourseUrl(offer.href));

  const submitLead = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !offer ||
      !lead.name.trim() ||
      lead.phone.replace(/\D/g, "").length < 10
    )
      return;
    if (offer.training) {
      const message = `Booking assistant: ${offer.name} (${offer.price}) · Start: ${saved.timing}${offered}`;
      await supabase.from("contact_submissions").insert({
        name: lead.name.trim().slice(0, 120),
        email: "not-provided@xpressautodetail.ca",
        phone: lead.phone.trim().slice(0, 30),
        message,
        form_type: "training",
      });
      setSent(true);
      trackEvent("assistant_lead", { path: pathname, offer: offer.name });
      return;
    }
    const notes = `Booking assistant: ${offer.name} (${offer.price}) · Vehicle: ${vehicleLabel} · Timing: ${saved.timing}${offered}`;
    const row = {
      vehicle_type:
        saved.vehicle === "rv"
          ? "RV/Trailer"
          : saved.vehicle === "truck"
            ? "Truck"
            : "Car/SUV",
      need: offer.need,
      name: lead.name.trim().slice(0, 120),
      phone: lead.phone.trim().slice(0, 30),
      location_pref: "mobile",
      notes,
      photo_paths: [],
      source: "booking-assistant",
      page_path: pathname.slice(0, 300),
      ...getAttribution(),
    };
    const { error } = await db.from("quote_requests").insert(row);
    if (error) {
      await supabase.from("contact_submissions").insert({
        name: row.name,
        email: "not-provided@xpressautodetail.ca",
        phone: row.phone,
        message: notes,
        form_type: "quote:booking-assistant",
      });
    }
    setSent(true);
    trackEvent("assistant_lead", { path: pathname, offer: offer.name });
  };

  const chip =
    "min-h-[44px] rounded-full border-2 border-line bg-surface px-4 text-sm font-semibold text-ink transition-colors hover:border-ink";

  return (
    <aside
      role="dialog"
      aria-label="Quick booking"
      className="fixed inset-x-3 bottom-[92px] z-50 rounded-card border border-line bg-canvas p-5 shadow-[0_24px_60px_-20px_hsl(var(--ink)/0.45)] sm:inset-x-auto sm:right-5 sm:w-[380px] lg:bottom-5"
    >
      <button
        type="button"
        onClick={close}
        aria-label="Close"
        className="absolute right-3 top-3 rounded-full p-1.5 text-muted-ink hover:bg-tint hover:text-ink"
      >
        <X className="h-4 w-4" />
      </button>

      {step === 0 && (
        <>
          <p className="eyebrow">Quick question 1 of 2</p>
          <p className="mt-1.5 pr-6 font-heading text-xl font-bold text-ink">
            What do you drive?
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {VEHICLES.map((v) => (
              <button
                key={v.id}
                type="button"
                className={chip}
                onClick={() => {
                  update({ vehicle: v.id });
                  setStep(1);
                  trackEvent("assistant_vehicle", { vehicle: v.id });
                }}
              >
                {v.label}
              </button>
            ))}
          </div>
        </>
      )}

      {step === 1 && (
        <>
          <p className="eyebrow">{isTrainingPath(pathname) || pick ? "One quick question" : "Quick question 2 of 2"}</p>
          <p className="mt-1.5 pr-6 font-heading text-xl font-bold text-ink">
            {isTrainingPath(pathname) ? "When would you like to start?" : "When are you hoping to get it done?"}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {TIMES.map((t) => (
              <button
                key={t}
                type="button"
                className={chip}
                onClick={() => {
                  update({ timing: t });
                  setStep(2);
                  trackEvent("assistant_timing", { timing: t });
                }}
              >
                {t}
              </button>
            ))}
          </div>
        </>
      )}

      {step === 2 && offer && (
        <>
          <p className="eyebrow">You&apos;ve done the hard part</p>
          <p className="mt-1.5 pr-6 font-heading text-xl font-bold leading-tight text-ink">
            {offer.training
              ? `${offer.name}, 1-on-1: ${offer.price}`
              : `${offer.name} for your ${VEHICLES.find((v) => v.id === saved.vehicle)?.short}: ${offer.price}`}
          </p>
          {code ? (
            <p className="mt-2 text-sm text-ink-2">
              Book now and take {pct}% off{applied ? ". Code " : " with code "}
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard
                    ?.writeText(code)
                    .catch(() => undefined);
                  setCopied(true);
                }}
                className="inline-flex items-center gap-1 rounded bg-electric/10 px-1.5 py-0.5 font-mono font-semibold text-electric"
              >
                {code}
                {copied ? (
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>{" "}
              {applied ? "is applied for you." : "at checkout."}
            </p>
          ) : (
            <p className="mt-2 text-sm text-ink-2">Book online and pick your start date.</p>
          )}
          <a
            href={offer.href}
            target={sameTab ? undefined : "_blank"}
            rel="noopener noreferrer"
            onClick={(event) => {
              if (isHubBookUrl(offer.href) && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey && event.button === 0) {
                event.preventDefault();
                openHubBooking(offer.href);
                setOpen(false);
              }
              if (code) navigator.clipboard?.writeText(code).catch(() => undefined);
              update({ booked: true, bookedAt: Date.now() });
              trackEvent("assistant_book", {
                path: pathname,
                offer: offer.name,
              });
            }}
            className="mt-4 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-action px-5 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-ink"
          >
            {code ? `Book now and save ${pct}%` : "Book now"}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>

          {sent ? (
            <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-ink">
              <Check className="h-4 w-4 text-electric" aria-hidden="true" />
              Got it. We&apos;ll text you to lock in a time.
            </p>
          ) : (
            <form
              onSubmit={submitLead}
              className="mt-4 border-t border-line pt-4"
            >
              <p className="text-xs font-semibold text-ink-2">
                Rather we text you a time?{code ? ` We'll hold the ${pct}%.` : ""}
              </p>
              <div className="mt-2 flex gap-2">
                <input
                  required
                  value={lead.name}
                  onChange={(e) =>
                    setLead((l) => ({ ...l, name: e.target.value }))
                  }
                  placeholder="Name"
                  autoComplete="given-name"
                  className="min-h-[44px] w-[40%] rounded-md border border-line bg-surface px-3 text-sm text-ink"
                />
                <input
                  required
                  value={lead.phone}
                  onChange={(e) =>
                    setLead((l) => ({ ...l, phone: e.target.value }))
                  }
                  placeholder="Phone"
                  type="tel"
                  autoComplete="tel"
                  className="min-h-[44px] min-w-0 flex-1 rounded-md border border-line bg-surface px-3 text-sm text-ink"
                />
                <button
                  type="submit"
                  aria-label="Send"
                  className="min-h-[44px] rounded-md bg-ink px-3 text-primary-foreground"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-muted-ink">
                By submitting, you agree to our <a href="/privacy-policy" className="font-semibold text-electric hover:underline">Privacy Policy</a>.
              </p>
            </form>
          )}
          <a
            href={TEL}
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-ink-2 hover:text-ink"
          >
            <Phone className="h-3.5 w-3.5 text-action" aria-hidden="true" />
            Questions? Call {PHONE}
          </a>
        </>
      )}
    </aside>
  );
};

export default BookingAssistant;
