import { useEffect, useState } from "react";
import { Droplets, ExternalLink, Phone } from "lucide-react";
import { WATER_RESTRICTION_COPY as C } from "@/data/copy";
import { PHONE } from "@/data/pricing";

const telHref = `tel:+1${PHONE.replace(/\D/g, "")}`;

/** Temporary service notice shown above the site header. Scrolls away with the page. */
const WaterRestrictionBanner = () => {
  const [expired, setExpired] = useState(false);
  useEffect(() => { setExpired(Date.now() > C.hideAfter); }, []);
  if (expired) return null;
  return (
    <aside aria-label={C.label} className="water-notice">
      <div className="shell flex items-start gap-3 py-2.5 sm:items-center">
        <Droplets aria-hidden="true" className="water-notice-icon mt-0.5 h-4 w-4 shrink-0 sm:mt-0" />
        <p className="text-xs leading-snug sm:text-[13px]">
          <strong className="font-semibold">{C.title}</strong>{" "}
          {C.body}{" "}
          <a href={telHref} className="water-notice-link inline-flex items-center gap-1 whitespace-nowrap font-semibold">
            <Phone aria-hidden="true" className="h-3 w-3" />{C.questions}
          </a>{" "}
          <a href={C.sourceUrl} target="_blank" rel="noopener noreferrer" className="water-notice-link inline-flex items-center gap-1 underline underline-offset-2">
            {C.sourceLabel}<ExternalLink aria-hidden="true" className="h-3 w-3" />
          </a>
        </p>
      </div>
    </aside>
  );
};
export default WaterRestrictionBanner;
