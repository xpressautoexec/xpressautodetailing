import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import type { HubMode } from "@/data/pricing";
import { bookLinkProps } from "@/lib/bookLink";

/**
 * Booking link that works for every kind of target a page can point at:
 * a hub /book URL (opens on the page through the embed kit, `mode` popup or sidebar),
 * a Fieldd URL (new tab), an on-page anchor ("#quote") or a site route ("/detailing#packages").
 */
const BookLink = ({
  href,
  className,
  children,
  mode = "popup",
  "aria-label": ariaLabel,
}: {
  href: string;
  className?: string;
  children: ReactNode;
  mode?: HubMode;
  "aria-label"?: string;
}) => {
  if (/^https?:\/\//.test(href)) {
    return (
      <a {...bookLinkProps(href, mode)} aria-label={ariaLabel} className={className}>
        {children}
      </a>
    );
  }
  if (href.startsWith("#")) {
    return (
      <a href={href} aria-label={ariaLabel} className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link to={href} aria-label={ariaLabel} className={className}>
      {children}
    </Link>
  );
};

export default BookLink;
