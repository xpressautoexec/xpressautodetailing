import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { ArrowRight, Check, Copy } from "lucide-react";
import SiteModal from "@/components/site/SiteModal";
import { hubGeneralBookUrl, isHubBookUrl } from "@/data/pricing";
import { useHubBooking } from "@/lib/hubBooking";
import { latestFinderPick } from "@/lib/finderHandoff";
import { OFFER_CODE, OFFER_PCT, isoDate, offerFor, preferredDate, withPromo, type OfferVehicle, type Timing } from "@/lib/offers";
import { bookClickedThisVisit, bookingModalOpen, lastPackage, overlayOpen, setOverlay } from "@/lib/visit";
import { trackEvent } from "@/lib/tracking";

/** Active (tab visible) time on the site before the offer may show. */
const AFTER_MS = 3 * 60 * 1000;
/** If something was in the way when the time came (booking window, finder), wait this long after it closes. */
const AFTER_BLOCKER_MS = 20 * 1000;
const SNOOZE_DAYS = 7;
const ACTIVE_KEY = "xp_active_ms";
const STORE = "xp_offer_v2";

/** Pages where an offer would get in the way: ad landing pages, the quote/contact step, sign-up and legal pages. */
const EXCLUDED = ["/lp/", "/quote", "/contact", "/training/signup", "/terms-of-service", "/privacy-policy", "/cancellation-policy", "/warranty"];
const excluded = (path: string) => EXCLUDED.some((p) => path === p || path.startsWith(p.endsWith("/") ? p : `${p}/`));

type Saved = { dismissedAt?: number; claimedAt?: number };
const load = (): Saved => {
  try {
    return JSON.parse(localStorage.getItem(STORE) ?? "{}") as Saved;
  } catch {
    return {};
  }
};
const save = (s: Saved) => {
  try {
    localStorage.setItem(STORE, JSON.stringify({ ...load(), ...s }));
  } catch {
    /* private mode */
  }
};
const readActive = () => {
  try {
    return Number(sessionStorage.getItem(ACTIVE_KEY) ?? 0) || 0;
  } catch {
    return 0;
  }
};
const writeActive = (ms: number) => {
  try {
    sessionStorage.setItem(ACTIVE_KEY, String(ms));
  } catch {
    /* ignore */
  }
};

const TIMES: { id: Timing; label: string }[] = [
  { id: "tomorrow", label: "Tomorrow" },
  { id: "this-week", label: "This week" },
  { id: "next-week", label: "Next week" },
  { id: "date", label: "Pick a date" },
  { id: "looking", label: "Just looking" },
];

/** Hub vehicle hint from the finder's vehicle ids. */
const HUB_VEHICLE: Record<OfferVehicle, string> = { sedan: "sedan", suv: "suv", minivan: "minivan", truck: "truck", rv: "rv" };

/**
 * The one timed prompt on the site. After 3 minutes of active time it asks when the visitor wants
 * the work done, then offers 5% off (WEB5) for their first name and opens booking with the package
 * they were looking at, the code applied, their name filled in and the schedule on their date.
 */
const TimedOffer = () => {
  const { open: openHubBooking } = useHubBooking();
  const { pathname, search } = useLocation();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<"timing" | "claim" | "looking">("timing");
  const [timing, setTiming] = useState<Timing | null>(null);
  const [date, setDate] = useState("");
  const [name, setName] = useState("");
  const [copied, setCopied] = useState(false);
  const readyAt = useRef(0);
  const shown = useRef(false);

  const force = import.meta.env.DEV && new URLSearchParams(search).get("offer") === "now";

  useEffect(() => setOverlay("offer", open), [open]);

  // Count active time and decide when to show, once a second.
  useEffect(() => {
    if (shown.current) return;
    let last = Date.now();
    const tick = () => {
      const now = Date.now();
      const visible = document.visibilityState === "visible";
      const active = readActive() + (visible ? Math.min(now - last, 2000) : 0);
      last = now;
      writeActive(active);
      if (shown.current || !visible) return;
      if (!force && active < AFTER_MS) return;
      const s = load();
      if (excluded(pathname) || s.claimedAt) return;
      if (!force && (bookClickedThisVisit() || (s.dismissedAt && now - s.dismissedAt < SNOOZE_DAYS * 864e5))) return;
      if (bookingModalOpen() || overlayOpen("finder")) {
        readyAt.current = now + AFTER_BLOCKER_MS;
        return;
      }
      if (now < readyAt.current) return;
      shown.current = true;
      setStep("timing");
      setOpen(true);
      trackEvent("offer_open", { path: pathname });
    };
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [pathname, force]);

  const dismiss = () => {
    save({ dismissedAt: Date.now() });
    setOpen(false);
    trackEvent("offer_dismiss", { path: pathname, step });
  };

  const pickTiming = (t: Timing) => {
    setTiming(t);
    trackEvent("offer_timing", { timing: t });
    if (t === "looking") {
      save({ dismissedAt: Date.now() });
      setStep("looking");
    } else if (t !== "date") {
      setStep("claim");
    }
  };

  const tomorrow = (() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return isoDate(d);
  })();

  const claim = (e: React.FormEvent) => {
    e.preventDefault();
    const first = name.trim().slice(0, 60);
    if (!first || !timing || timing === "looking") return;
    const when = timing === "date" ? date || tomorrow : preferredDate(timing);

    // What to book: the finder pick, else the last package they chose, else this page's lead package.
    const pick = latestFinderPick();
    const vehicle = pick?.vehicle as OfferVehicle | undefined;
    const last = lastPackage();
    const base =
      (pick && isHubBookUrl(pick.rec.book) ? pick.rec.book : null) ??
      (last && isHubBookUrl(last.href) ? last.href : null) ??
      offerFor(pathname, vehicle ?? "sedan")?.href ??
      hubGeneralBookUrl("timed-offer");

    save({ claimedAt: Date.now() });
    trackEvent("offer_claim", { path: pathname, timing, date: when });
    setOpen(false);
    if (!base || !isHubBookUrl(base)) return;
    openHubBooking(withPromo(base, OFFER_CODE), {
      mode: "popup",
      vehicle: vehicle ? HUB_VEHICLE[vehicle] : undefined,
      prefill: { name: first, date: when, preferredDate: when },
    });
  };

  const chip =
    "inline-flex min-h-[44px] items-center rounded-full border-2 border-line bg-surface px-4 text-sm font-semibold text-ink transition-colors hover:border-ink aria-pressed:border-electric aria-pressed:bg-electric-soft";

  return (
    <SiteModal
      open={open}
      onOpenChange={(o) => (o ? setOpen(true) : dismiss())}
      eyebrow={step === "claim" ? "Almost there" : step === "looking" ? "Whenever you're ready" : "Quick question"}
      title={
        step === "timing"
          ? "When are you looking to get this done?"
          : step === "claim"
            ? `Take ${OFFER_PCT}% off your booking`
            : "No problem"
      }
    >
      {step === "timing" && (
        <>
          <div className="flex flex-wrap gap-2">
            {TIMES.map((t) => (
              <button key={t.id} type="button" aria-pressed={timing === t.id} className={chip} onClick={() => pickTiming(t.id)}>
                {t.label}
              </button>
            ))}
          </div>
          {timing === "date" && (
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end">
              <label className="flex-1 text-sm font-semibold text-ink">
                Preferred date
                <input
                  type="date"
                  min={tomorrow}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="mt-1.5 block min-h-[48px] w-full rounded-md border border-line bg-surface px-3 text-[15px] text-ink"
                />
              </label>
              <button
                type="button"
                disabled={!date}
                onClick={() => setStep("claim")}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-action px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-ink disabled:opacity-40"
              >
                Continue
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </>
      )}

      {step === "claim" && (
        <form onSubmit={claim}>
          <label className="block text-sm font-semibold text-ink">
            First name
            <input
              required
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="given-name"
              className="mt-1.5 block min-h-[48px] w-full rounded-md border border-line bg-surface px-3 text-[15px] text-ink"
            />
          </label>
          <button
            type="submit"
            disabled={!name.trim()}
            className="mt-4 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-action px-6 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-ink disabled:opacity-40"
          >
            Claim {OFFER_PCT}% &amp; continue booking
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <p className="mt-3 text-xs leading-relaxed text-muted-ink">
            Code {OFFER_CODE} applies automatically. One use per customer.
          </p>
        </form>
      )}

      {step === "looking" && (
        <>
          <p className="text-[15px] leading-relaxed text-ink-2">
            Code{" "}
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(OFFER_CODE).catch(() => undefined);
                setCopied(true);
              }}
              className="inline-flex items-center gap-1 rounded bg-electric/10 px-1.5 py-0.5 font-mono font-semibold text-electric"
            >
              {OFFER_CODE}
              {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
            </button>{" "}
            takes {OFFER_PCT}% off whenever you're ready.
          </p>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center rounded-full border-2 border-ink/15 px-6 text-sm font-semibold text-ink transition-colors hover:border-ink"
          >
            Close
          </button>
        </>
      )}
    </SiteModal>
  );
};

export default TimedOffer;
