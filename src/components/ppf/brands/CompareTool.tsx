import { useMemo, useState, type CSSProperties } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandMark, TierDots } from "@/components/ppf/brands/BrandBits";
import { quoteWith } from "@/lib/ppfPick";
import { COMPARE_GROUPS, COMPARE_ROWS, PPF_BRANDS, PRIORITIES, brandById, productById, productsFor, type BrandId, type FilmLine } from "@/data/ppf-brands";
import { trackEvent } from "@/lib/tracking";

const LINES: { id: FilmLine; label: string; finish: string }[] = [
  { id: "clear", label: "Clear", finish: "Clear gloss" },
  { id: "matte", label: "Matte and satin", finish: "Matte" },
  { id: "colour", label: "Colour", finish: "Colour PPF" },
];
const pill = (on: boolean) =>
  `inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric ${
    on ? "border-ink bg-ink text-primary-foreground" : "border-line bg-surface text-ink-2 hover:border-ink-2 hover:text-ink"
  }`;

/**
 * Side-by-side brand comparison. Any two or all three brands, by film type, with an option to
 * show only the rows that differ and to open the technical rows. On phones each row stacks its
 * values under the brand name, so nobody reads three squeezed columns.
 */
const CompareTool = () => {
  const [shown, setShown] = useState<BrandId[]>(PPF_BRANDS.map((b) => b.id));
  const [line, setLine] = useState<FilmLine>("clear");
  const [diffOnly, setDiffOnly] = useState(false);
  const [advanced, setAdvanced] = useState(false);
  const [product, setProduct] = useState<Partial<Record<BrandId, string>>>({});

  const brands = PPF_BRANDS.filter((b) => shown.includes(b.id));
  const lineInfo = LINES.find((l) => l.id === line)!;

  const toggleBrand = (id: BrandId) => {
    const next = shown.includes(id) ? shown.filter((b) => b !== id) : [...shown, id];
    if (next.length < 2) return;
    setShown(next);
    trackEvent("ppf_compare_brands", { brands: next.join(",") });
  };

  const groups = useMemo(
    () =>
      COMPARE_GROUPS.map((g) => ({
        ...g,
        rows: COMPARE_ROWS.filter(
          (r) =>
            r.group === g.id &&
            (!r.lines || r.lines.includes(line)) &&
            (advanced || !r.advanced) &&
            (!diffOnly || new Set(shown.map((b) => r.values[b])).size > 1),
        ),
      })).filter((g) => g.rows.length),
    [line, advanced, diffOnly, shown],
  );

  const chosen = (id: BrandId) => {
    const options = productsFor(id, line);
    return options.find((p) => p.id === product[id]) ?? options[0] ?? null;
  };
  const cols = { "--cols": brands.length } as CSSProperties;
  const grid = "md:grid md:gap-x-6 md:[grid-template-columns:200px_repeat(var(--cols),minmax(0,1fr))]";

  return (
    <div>
      <div className="flex flex-col gap-5 rounded-card border border-line bg-surface p-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold text-ink">Brands</p>
          <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Brands to compare">
            {PPF_BRANDS.map((b) => (
              <button key={b.id} type="button" aria-pressed={shown.includes(b.id)} onClick={() => toggleBrand(b.id)} className={pill(shown.includes(b.id))}>
                {b.name}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-muted-ink">Tap a brand to hide it. At least two stay selected.</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">Film type</p>
          <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Film type">
            {LINES.map((l) => (
              <button
                key={l.id}
                type="button"
                aria-pressed={line === l.id}
                onClick={() => {
                  setLine(l.id);
                  trackEvent("ppf_compare_line", { line: l.id });
                }}
                className={pill(line === l.id)}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-3 text-sm font-semibold text-ink">
            <input
              type="checkbox"
              checked={diffOnly}
              onChange={(e) => {
                setDiffOnly(e.target.checked);
                trackEvent("ppf_compare_differences", { on: e.target.checked });
              }}
              className="h-5 w-5 accent-[hsl(var(--action))]"
            />
            Show only differences
          </label>
          <button
            type="button"
            aria-expanded={advanced}
            onClick={() => {
              setAdvanced(!advanced);
              trackEvent("ppf_compare_technical", { open: !advanced });
            }}
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-action hover:underline hover:underline-offset-4"
          >
            {advanced ? "Hide technical details" : "Show technical details"}
            <ChevronDown className={`h-4 w-4 transition-transform ${advanced ? "rotate-180" : ""}`} aria-hidden />
          </button>
        </div>
      </div>

      {/* Brand header: stays in view on larger screens while the rows scroll under it. */}
      <div style={cols} className={`sticky top-header z-20 mt-6 hidden border-b-2 border-ink bg-canvas py-4 ${grid}`}>
        <span />
        {brands.map((b) => (
          <div key={b.id}>
            <BrandMark id={b.id} className="h-6" />
            <div className="mt-2">
              <TierDots tier={b.tier} label={b.tierLabel} />
            </div>
          </div>
        ))}
      </div>

      {/* Product picked per brand for this film type. */}
      <div style={cols} className={`border-b border-line py-4 ${grid}`}>
        <p className="mb-3 text-sm font-semibold text-ink md:mb-0 md:pt-3">{lineInfo.label} film</p>
        {brands.map((b) => {
          const options = productsFor(b.id, line);
          const p = chosen(b.id);
          return (
            <div key={b.id} className="mb-4 md:mb-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-ink md:hidden">{b.name}</p>
              {options.length > 1 ? (
                <select
                  aria-label={`${b.name} ${lineInfo.label.toLowerCase()} film`}
                  value={p?.id}
                  onChange={(e) => {
                    setProduct((cur) => ({ ...cur, [b.id]: e.target.value }));
                    trackEvent("ppf_compare_product", { brand: b.id, product: e.target.value });
                  }}
                  className="mt-1 h-11 w-full rounded-lg border border-line bg-surface px-3 text-sm font-semibold text-ink md:mt-0"
                >
                  {options.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.name}
                    </option>
                  ))}
                </select>
              ) : (
                <p className="mt-1 text-sm font-semibold text-ink md:mt-3">{p ? p.name : "Ask us"}</p>
              )}
              {p && (
                <p className="mt-2 text-sm leading-relaxed text-ink-2">
                  {p.summary} <span className="text-ink">Warranty: {p.warranty}.</span>
                  {p.onRequest && " Ordered in on request."}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {groups.map((g) => (
        <section key={g.id} aria-label={g.label}>
          <h3 className="mt-8 font-heading text-xl font-bold text-ink">{g.label}</h3>
          <div className="mt-2">
            {g.rows.map((r) => (
              <div key={r.id} style={cols} className={`border-t border-line py-4 ${grid}`}>
                <div className="mb-2 md:mb-0">
                  <p className="text-sm font-semibold text-ink">{r.label}</p>
                  {r.tip && <p className="mt-1 text-xs leading-relaxed text-muted-ink">{r.tip}</p>}
                </div>
                {brands.map((b) => (
                  <p key={b.id} className="mb-2 text-[15px] leading-relaxed text-ink-2 md:mb-0">
                    <span className="mr-2 text-xs font-semibold uppercase tracking-wider text-muted-ink md:hidden">{b.name}</span>
                    {r.values[b.id]}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </section>
      ))}
      {groups.length === 0 && <p className="mt-8 text-[15px] text-ink-2">These brands match on every row shown. Turn off "Show only differences" to see the full list.</p>}

      <div style={cols} className={`mt-2 border-t-2 border-ink pt-5 ${grid}`}>
        <span />
        {brands.map((b) => {
          const p = chosen(b.id);
          return (
            <div key={b.id} className="mb-3 md:mb-0">
              <Button variant="pillOutline" className="h-auto w-full !whitespace-normal !px-4 py-2.5 md:w-auto md:max-w-full" onClick={() => quoteWith(b, "compare_table", { product: p?.name, finish: lineInfo.finish })}>
                Price {p ? p.name.replace(/ colour and pattern films$/, " colour") : b.name}
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** "What matters most to you?" Pick one or more priorities; each explains which brands fit and why. */
export const PriorityPicker = () => {
  const [picked, setPicked] = useState<string[]>(["everyday"]);
  const toggle = (id: string) => {
    const next = picked.includes(id) ? picked.filter((p) => p !== id) : [...picked, id];
    setPicked(next);
    if (!picked.includes(id)) trackEvent("ppf_priority_select", { priority: id });
  };
  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Your priorities">
        {PRIORITIES.map((p) => (
          <button key={p.id} type="button" aria-pressed={picked.includes(p.id)} onClick={() => toggle(p.id)} className={pill(picked.includes(p.id))}>
            {p.label}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-5 lg:grid-cols-2" aria-live="polite">
        {PRIORITIES.filter((p) => picked.includes(p.id)).map((p) => (
          <div key={p.id} className="rounded-card border border-line bg-surface p-6">
            <p className="eyebrow">{p.label}</p>
            <div className="mt-3 flex min-h-[2.25rem] flex-wrap items-center gap-x-6 gap-y-3">
              {p.brands.map((b) => (
                <BrandMark key={b} id={b} className="h-5" />
              ))}
            </div>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-2">{p.why}</p>
            <p className="mt-3 text-sm text-ink">
              <span className="font-semibold">Look at:</span> {p.products.map((id) => productById(id)?.name).filter(Boolean).join(", ")}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {p.brands.map((b) => (
                <button key={b} type="button" onClick={() => quoteWith(brandById(b), "priority")} className="text-sm font-semibold text-action hover:underline hover:underline-offset-4">
                  Quote {brandById(b).name}
                </button>
              ))}
            </div>
          </div>
        ))}
        {picked.length === 0 && <p className="text-[15px] text-ink-2">Pick a priority to see which films fit.</p>}
      </div>
    </div>
  );
};

export default CompareTool;
