import { createContext, useCallback, useContext, useEffect, type ReactNode } from "react";
import { isHubBookUrl, type HubMode } from "@/data/pricing";
import { trackEvent } from "@/lib/tracking";
import { trackHubBooked } from "@/lib/hubBookingMessages";
import { xpressBooking, type BookingPrefill } from "@/lib/bookLink";
import { recordBookClick } from "@/lib/visit";

export type HubOpenOptions = {
  mode?: HubMode;
  /** Sent to the booking window once it is ready (name, preferred date). */
  prefill?: BookingPrefill;
  /** Vehicle type, when the visitor told us (finder or offer). */
  vehicle?: string;
};

type Open = (url: string, options?: HubMode | HubOpenOptions) => void;
const HubBookingContext = createContext<{ open: Open }>({ open: () => undefined });

/**
 * Opens hub booking links from code (header, mobile bar, 3-minute offer, Xpress Pass).
 * Uses the embed kit when it has loaded; otherwise the hub page opens in a new tab.
 * Also records the hub's booking confirmations once each (Google Ads conversion), and remembers
 * the last package the visitor chose to book this visit (used by the 3-minute offer).
 */
export const HubBookingProvider = ({ children }: { children: ReactNode }) => {
  const open = useCallback<Open>((href, options) => {
    if (!isHubBookUrl(href)) return;
    const o: HubOpenOptions = typeof options === "string" ? { mode: options } : (options ?? {});
    const mode = o.mode ?? "popup";
    const q = new URL(href).searchParams;
    trackEvent("book_click", { link_url: href, booking_mode: mode, service: q.get("service") ?? undefined });
    recordBookClick(href);
    const api = xpressBooking();
    if (api) {
      api.open({
        mode,
        service: q.get("service") ?? undefined,
        size: q.get("size") ?? undefined,
        promo: q.get("promo") ?? undefined,
        pass: q.get("pass") ?? undefined,
        ...(o.vehicle ? { vehicle: o.vehicle } : {}),
        ...(o.prefill ? { prefill: o.prefill } : {}),
      });
    } else {
      window.open(href, "_blank", "noopener");
    }
  }, []);

  useEffect(() => {
    const onBooked = (event: Event) => {
      const detail = (event as CustomEvent<{ bookingNumber?: unknown }>).detail;
      trackHubBooked(detail?.bookingNumber);
    };
    // Package cards are plain links the embed kit opens itself: remember them too.
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.<HTMLAnchorElement>("a[data-xpress-book]");
      if (!link) return;
      const card = link.closest<HTMLElement>("[data-package-name]");
      recordBookClick(link.href, card?.dataset.packageName);
    };
    window.addEventListener("xpress:booked", onBooked);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("xpress:booked", onBooked);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  return <HubBookingContext.Provider value={{ open }}>{children}</HubBookingContext.Provider>;
};

export const useHubBooking = () => useContext(HubBookingContext);
