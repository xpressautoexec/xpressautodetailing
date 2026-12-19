import { createPortal } from "react-dom";
import { useLocation } from "react-router-dom";
import { Phone } from "lucide-react";
import QuoteLink, { TEL_HREF } from "@/components/site/QuoteLink";
import PrimaryCta from "@/components/site/PrimaryCta";
import { PHONE } from "@/data/pricing";
import { useHydrated } from "@/hooks/use-hydrated";
import { useBookingModalOpen, useOverlays } from "@/lib/visit";

/**
 * The mobile bottom bar: an icon-only call button and the page's one primary action
 * (Book now on service pages, Find your package elsewhere; ad landing pages keep their quote CTA).
 * Portaled to <body> so page-transition transforms on ancestors can never move it.
 * Hidden while the booking window, the finder sheet or the 3-minute offer is open.
 */
const MobileQuoteBar = ({ quoteLabel }: { quoteLabel?: string }) => {
  const hydrated = useHydrated();
  const { pathname } = useLocation();
  const overlays = useOverlays();
  const booking = useBookingModalOpen();
  if (!hydrated || overlays.any || booking) return null;

  const isLp = pathname.startsWith("/lp/");
  const primary =
    "flex min-h-[48px] flex-1 items-center justify-center gap-1.5 rounded-full bg-primary-foreground text-[13px] font-bold uppercase tracking-[0.04em] text-action transition-colors hover:bg-primary-foreground/90";

  // Keep the theme scope (tokens and .contact-bar colours live under these classes).
  return createPortal(
    <div className={`${isLp ? "legacy-lp" : "main-site"} bar-scope`}>
      <div
        role="region"
        aria-label="Quick contact"
        className="contact-bar fixed inset-x-0 bottom-0 z-40 px-3 pt-3 lg:hidden pb-[calc(0.75rem+env(safe-area-inset-bottom))]"
      >
        <div className="flex items-center gap-2">
          <a
            href={TEL_HREF}
            aria-label={`Call ${PHONE}`}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-primary-foreground/80 text-primary-foreground transition-colors hover:bg-primary-foreground/10"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
          </a>
          {isLp ? (
            <QuoteLink className={primary}>{quoteLabel}</QuoteLink>
          ) : (
            <PrimaryCta cta="mobile-bar" className={primary} />
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default MobileQuoteBar;
