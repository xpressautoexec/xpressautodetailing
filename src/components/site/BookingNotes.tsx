import { Phone, Zap } from "lucide-react";
import { BOOKING_LEAD_NOTE, XPRESS_DETAIL_COPY } from "@/data/copy";
import { TEL_HREF } from "@/components/site/QuoteLink";
import QuoteLink from "@/components/site/QuoteLink";

/**
 * Under a package grid: the 24-hour booking note, the quiet "not sure" fallback (call or quote),
 * and on detailing pages a pointer to the Xpress Detail rush option.
 */
export const BookingNotes = ({ detailing = false, dark = false }: { detailing?: boolean; dark?: boolean }) => {
  const sub = dark ? "text-primary-foreground/70" : "text-ink-2";
  const muted = dark ? "text-primary-foreground/55" : "text-muted-ink";
  const link = dark
    ? "font-semibold text-primary-foreground underline decoration-primary-foreground/30 underline-offset-4 hover:decoration-electric"
    : "font-semibold text-ink underline decoration-line underline-offset-4 hover:text-action hover:decoration-electric";
  return (
    <div className="mt-6 space-y-2">
      <p className={`text-sm ${sub}`}>
        Not sure which one?{" "}
        <a href={TEL_HREF} className={link}>
          Call us
        </a>{" "}
        or{" "}
        <QuoteLink className={link}>get a quote</QuoteLink>.
      </p>
      <p className={`text-xs ${muted}`}>
        {BOOKING_LEAD_NOTE}
        {detailing && (
          <>
            {" "}
            <a href="#xpress-detail" className={link}>
              {XPRESS_DETAIL_COPY.short}
            </a>
          </>
        )}
      </p>
    </div>
  );
};

/** The Xpress Detail callout (detailing pages only). Call to book: it never goes through online booking. */
export const XpressDetailCallout = ({ dark = false }: { dark?: boolean }) => (
  <div
    id="xpress-detail"
    className={`mt-8 scroll-mt-28 flex flex-col gap-5 rounded-card border p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6 ${
      dark ? "border-electric/40 bg-primary-foreground/[0.04]" : "border-electric/30 bg-surface"
    }`}
  >
    <div className="flex gap-4">
      <span
        aria-hidden="true"
        className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-electric/10 text-electric"
      >
        <Zap className="h-5 w-5" />
      </span>
      <div>
        <p className={`font-heading text-xl font-bold ${dark ? "text-primary-foreground" : "text-ink"}`}>
          {XPRESS_DETAIL_COPY.name}
        </p>
        <p className={`mt-1 max-w-xl text-[15px] leading-relaxed ${dark ? "text-primary-foreground/75" : "text-ink-2"}`}>
          {XPRESS_DETAIL_COPY.body}
        </p>
        <p className={`mt-1.5 text-xs ${dark ? "text-primary-foreground/50" : "text-muted-ink"}`}>{XPRESS_DETAIL_COPY.fine}</p>
      </div>
    </div>
    <a
      href={TEL_HREF}
      className={`inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full border-2 px-6 text-sm font-semibold transition-colors ${
        dark
          ? "border-primary-foreground/30 text-primary-foreground hover:border-primary-foreground"
          : "border-ink/15 text-ink hover:border-ink"
      }`}
    >
      <Phone className="h-4 w-4 text-action" aria-hidden="true" />
      {XPRESS_DETAIL_COPY.cta}
    </a>
  </div>
);
