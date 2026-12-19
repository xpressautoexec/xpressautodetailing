import { ArrowRight, Phone } from "lucide-react";
import { BOOKING_URL, hubGeneralBookUrl } from "@/data/pricing";
import { NAP, SERVICE_AREA_SENTENCE } from "@/data/copy";
import { btnPrimary, btnSecondaryDark } from "@/components/site/Section";
import BookLink from "@/components/site/BookLink";
import QuoteLink from "@/components/site/QuoteLink";
import PrimaryCta, { pageCtaKind } from "@/components/site/PrimaryCta";
import { useLocation } from "react-router-dom";

/**
 * The one closing band at the bottom of every page: the charcoal "lower panel" of the van.
 * One primary action, Call outlined, and "Get a quote" as a text link.
 *
 * "book"  = fixed-price work: the page's primary action (Book now / Find your package).
 * "quote" = quoted work (RV, PPF, fleet, marine): "Get a quote" goes to `quoteHref`.
 */
const ClosingCTA = ({
  title = "Book your detail",
  body,
  mode = "book",
  quoteHref,
  quoteLabel,
  bookLabel = "Book online",
  phoneHref = NAP.phoneHref,
  bookHref = hubGeneralBookUrl("closing-cta") ?? BOOKING_URL,
  primaryLabel,
}: {
  title?: string;
  body?: string;
  mode?: "book" | "quote";
  quoteHref?: string;
  /** Label for `quoteHref` when it points somewhere other than a quote form (e.g. "See the plans"). */
  quoteLabel?: string;
  bookLabel?: string;
  phoneHref?: string;
  /** Where the booking link points: the hub (sidebar, default), an on-page anchor or a route. */
  bookHref?: string;
  /** Primary button text (default "Get a quote"); fleet and RV pages use their own CTA. */
  primaryLabel?: string;
}) => {
  const { pathname } = useLocation();
  // On bookable pages the band leads with the page's own action; quoted work keeps the quote.
  const pagePrimary = mode === "book" && !primaryLabel && pageCtaKind(pathname) !== "quote";
  void bookHref;
  void bookLabel;
  // A quote form anchor becomes the primary target; any other destination is offered as a link.
  const quoteIsForm = !!quoteHref && /^#(assessment|quote)$/.test(quoteHref);
  // Hub booking opens in the sidebar; a Fieldd fallback stays on pricing cards and the quote confirmation only.
  const link = pagePrimary
    ? { href: quoteHref && quoteIsForm ? quoteHref : "", label: "Not sure which one? Get a quote", quote: true }
    : mode === "quote" && quoteHref && !quoteIsForm && quoteLabel
      ? { href: quoteHref, label: quoteLabel, quote: false }
      : null;
  return (
  <section className="bg-charcoal section-y">
    <div className="shell flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <h2 className="font-heading text-4xl font-extrabold leading-[1.02] tracking-display text-primary-foreground sm:text-5xl">
          {title}
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-primary-foreground/70">
          {body ?? `We come to you anywhere in ${SERVICE_AREA_SENTENCE}.`}
        </p>
        {link?.quote && (
          <QuoteLink
            href={link.href || undefined}
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-foreground/80 underline decoration-primary-foreground/25 decoration-2 underline-offset-[6px] hover:text-primary-foreground hover:decoration-electric"
          >
            {link.label}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </QuoteLink>
        )}
        {link && !link.quote && (
          <BookLink
            href={link.href}
            mode="sidebar"
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-foreground/80 underline decoration-primary-foreground/25 decoration-2 underline-offset-[6px] hover:text-primary-foreground hover:decoration-electric"
          >
            {link.label}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </BookLink>
        )}
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        {pagePrimary ? (
          <PrimaryCta cta="closing-cta" className={`${btnPrimary} min-h-[52px] px-7`} />
        ) : (
          <QuoteLink href={quoteIsForm ? quoteHref : undefined} className={`${btnPrimary} min-h-[52px] px-7`}>
            {primaryLabel}
          </QuoteLink>
        )}
        <a href={phoneHref} className={`${btnSecondaryDark} min-h-[52px]`}>
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call {NAP.phone}
        </a>
      </div>
    </div>
  </section>
  );
};

export default ClosingCTA;
