import type { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { CTA } from "@/data/brand";
import { hubGeneralBookUrl, isHubBookUrl } from "@/data/pricing";
import QuoteLink from "@/components/site/QuoteLink";
import { useFinder } from "@/lib/finderSheet";
import { useHubBooking } from "@/lib/hubBooking";
import { lastPackage } from "@/lib/visit";
import { offerFor } from "@/lib/offers";

export type PageCtaKind = "finder" | "book" | "quote";

/** Service pages whose packages book online: the primary action is Book now. */
const BOOK_PATHS = [
  "/detailing",
  "/auto-detailing",
  "/ceramic-coating",
  "/ceramic-paint-correction",
  "/paint-correction",
  "/paint-protection-film",
  "/windshield-ppf",
  "/headlight-restoration",
];
/** Quoted or assessed work, and the pages that are themselves the quote/contact step. */
const QUOTE_PATHS = ["/fleet", "/lease-return", "/marine", "/quote", "/contact", "/training", "/rv-", "/lp/"];

const matches = (pathname: string, list: string[]) =>
  list.some((p) => (p.endsWith("-") || p.endsWith("/") ? pathname.startsWith(p) : pathname === p || pathname.startsWith(`${p}/`)));

export const pageCtaKind = (pathname: string): PageCtaKind =>
  matches(pathname, BOOK_PATHS) ? "book" : matches(pathname, QUOTE_PATHS) ? "quote" : "finder";

export const FINDER_LABEL = "Find your package";
export const BOOK_LABEL = "Book now";


/** Label of the page's one primary action (header pill, mobile bar). */
export const usePageCta = () => {
  const { pathname } = useLocation();
  const kind = pageCtaKind(pathname);
  // Quoted pages keep their own action (RV assessment, fleet yard walk) in the hero and closing band.
  const label = kind === "book" ? BOOK_LABEL : kind === "finder" ? FINDER_LABEL : CTA.quote;
  return { kind, label, pathname };
};

/**
 * "Book now" from the header or mobile bar on a service page. If the visitor already chose a
 * package on this page, it opens booking with that package; otherwise it takes them to the
 * packages so they pick one (each card's Book now opens booking with the package and size set).
 */
const useBookNow = () => {
  const { open } = useHubBooking();
  const { pathname } = useLocation();
  return (cta: string) => {
    const last = lastPackage();
    if (last && last.path === pathname && isHubBookUrl(last.href)) {
      open(last.href, "popup");
      return;
    }
    const card = document.querySelector<HTMLElement>("[data-xpress-package]");
    const target = card?.closest<HTMLElement>("section[id]") ?? card;
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    const href = offerFor(pathname, "sedan")?.href ?? hubGeneralBookUrl(cta);
    if (href && isHubBookUrl(href)) open(href, "sidebar");
  };
};

/** The page's one primary action: Find your package, Book now, or the page's quote action. */
const PrimaryCta = ({ className, cta, children }: { className?: string; cta: string; children?: ReactNode }) => {
  const { kind, label } = usePageCta();
  const finder = useFinder();
  const bookNow = useBookNow();

  if (kind === "quote") return <QuoteLink className={className}>{children ?? label}</QuoteLink>;
  return (
    <button type="button" className={className} onClick={() => (kind === "book" ? bookNow(cta) : finder.open(cta))}>
      {children ?? label}
    </button>
  );
};

export default PrimaryCta;
