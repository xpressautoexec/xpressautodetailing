import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { hubBookUrl } from "@/data/pricing";
import { bookLinkProps, xpressBooking } from "@/lib/bookLink";
import { btnPrimary } from "@/components/site/Section";

/**
 * The hub booking flow placed right in the page. The embed kit only mounts inline frames present at
 * page load, so this mounts on the client after each route change. Until the kit is ready (or if it
 * never loads) the plain booking link shows instead. Renders nothing while the hub switch is off.
 */
const HubBookingInline = ({ source, service, size }: { source: string; service?: string; size?: string }) => {
  const href = hubBookUrl({ source, service, size });
  const slot = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (!href) return;
    let tries = 0;
    const timer = window.setInterval(() => {
      const api = xpressBooking();
      if (api?.mountInline && slot.current) {
        window.clearInterval(timer);
        const q = new URL(href).searchParams;
        api.mountInline(slot.current, {
          service: q.get("service") ?? undefined,
          size: q.get("size") ?? undefined,
          minHeight: 720,
          title: "Book online",
        });
        setMounted(true);
      } else if (++tries > 40) {
        window.clearInterval(timer);
      }
    }, 250);
    return () => window.clearInterval(timer);
  }, [href]);

  if (!href) return null;
  return (
    <div>
      {/* Left empty for the embed kit, which fills it with the booking frame. */}
      <div ref={slot} />
      {!mounted && (
        <a {...bookLinkProps(href, "sidebar")} className={btnPrimary}>
          Book online
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      )}
    </div>
  );
};

export default HubBookingInline;
