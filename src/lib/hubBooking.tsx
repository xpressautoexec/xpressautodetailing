import { createContext, useCallback, useContext, useEffect, type ReactNode } from "react";
import { isHubBookUrl, type HubMode } from "@/data/pricing";
import { trackEvent } from "@/lib/tracking";
import { trackHubBooked } from "@/lib/hubBookingMessages";
import { xpressBooking } from "@/lib/bookLink";

const HubBookingContext = createContext<{ open: (url: string, mode?: HubMode) => void }>({ open: () => undefined });

/**
 * Opens hub booking links from code (booking assistant, package finder, Xpress Pass).
 * Uses the embed kit when it has loaded; otherwise the hub page opens in a new tab.
 * Also records the hub's booking confirmations once each (Google Ads conversion).
 */
export const HubBookingProvider = ({ children }: { children: ReactNode }) => {
  const open = useCallback((href: string, mode: HubMode = "popup") => {
    if (!isHubBookUrl(href)) return;
    const q = new URL(href).searchParams;
    trackEvent("book_click", { link_url: href, booking_mode: mode, service: q.get("service") ?? undefined });
    const api = xpressBooking();
    if (api) {
      api.open({
        mode,
        service: q.get("service") ?? undefined,
        size: q.get("size") ?? undefined,
        promo: q.get("promo") ?? undefined,
        pass: q.get("pass") ?? undefined,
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
    window.addEventListener("xpress:booked", onBooked);
    return () => window.removeEventListener("xpress:booked", onBooked);
  }, []);

  return <HubBookingContext.Provider value={{ open }}>{children}</HubBookingContext.Provider>;
};

export const useHubBooking = () => useContext(HubBookingContext);
