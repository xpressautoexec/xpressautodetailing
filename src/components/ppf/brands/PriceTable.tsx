import { useState } from "react";
import { BrandMark } from "@/components/ppf/brands/BrandBits";
import { PPF_BRANDS } from "@/data/ppf-brands";
import { CAR_PPF, CAR_PPF_SIZES, carPpfBrandPrice, money, type CarPpfPricedSize } from "@/data/pricing";
import { quoteWith } from "@/lib/ppfPick";
import { trackEvent } from "@/lib/tracking";

const SIZES = CAR_PPF_SIZES.filter((s) => !("quoteOnly" in s)) as { id: CarPpfPricedSize; label: string; examples: string }[];

/** The same four coverage levels priced in each film brand, by vehicle size. Tap a price to quote that film and coverage. */
const PriceTable = () => {
  const [size, setSize] = useState<CarPpfPricedSize>("car");
  const info = SIZES.find((s) => s.id === size)!;
  return (
    <div>
      <div role="tablist" aria-label="Vehicle size" className="mb-2 flex w-full gap-1 rounded-md border border-line bg-surface p-1 sm:w-fit">
        {SIZES.map((s) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={size === s.id}
            onClick={() => {
              setSize(s.id);
              trackEvent("ppf_price_size", { size: s.id });
            }}
            className={`flex-1 rounded px-3 py-2 text-xs font-semibold transition-colors sm:flex-none sm:px-4 sm:text-sm ${size === s.id ? "bg-ink text-primary-foreground" : "text-ink-2 hover:text-ink"}`}
          >
            {s.label}
          </button>
        ))}
      </div>
      <p className="mb-6 text-sm text-muted-ink">e.g. {info.examples}</p>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] text-left text-[15px]">
          <caption className="sr-only">Coverage level by film brand for a {info.label}, before GST</caption>
          <thead>
            <tr className="border-b-2 border-ink text-sm">
              <th className="py-3 pr-4 align-bottom font-semibold text-ink">Coverage</th>
              {PPF_BRANDS.map((b) => (
                <th key={b.id} className="py-3 pr-4 align-bottom">
                  <BrandMark id={b.id} className="h-5" />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CAR_PPF.map((p) => (
              <tr key={p.id} className="border-b border-line">
                <th scope="row" className="py-4 pr-4 font-semibold text-ink">
                  {p.name}
                </th>
                {PPF_BRANDS.map((b) => (
                  <td key={b.id} className="py-4 pr-4">
                    <button
                      type="button"
                      onClick={() => quoteWith(b, "pricing_table", { coverage: p.name })}
                      aria-label={`${b.name} ${p.name}${b.priced ? ` from ${money(carPpfBrandPrice(b.id, p, size))}` : ""}: get a quote`}
                      className="num text-ink underline decoration-line decoration-2 underline-offset-[6px] transition-colors hover:text-action hover:decoration-electric"
                    >
                      {b.priced ? `From ${money(carPpfBrandPrice(b.id, p, size))}` : "Request a quote"}
                    </button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm text-muted-ink">
        Before GST. SunTek packages can be booked online; The Vault and STEK prices are confirmed with a quote. Exotics are quoted after we see the vehicle. Tap a price
        to send it to the quote form.
      </p>
    </div>
  );
};

export default PriceTable;
