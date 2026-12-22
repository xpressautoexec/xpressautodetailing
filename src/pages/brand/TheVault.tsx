import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import BrandProductPage from "@/components/site/BrandProductPage";
import { Section } from "@/components/site/Section";
import QuoteForm from "@/components/QuoteForm";
import VaultTradeForm from "@/components/ppf/VaultTradeForm";
import { VAULT_PPF } from "@/data/brand-pages";
import { VAULT_COPY as copy } from "@/data/copy";
import { CAR_PPF, CAR_PPF_SIZES, CUSTOM_FILM, VAULT, vaultPricing, type CarPpfSizeId } from "@/data/pricing";

const dollars = new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", minimumFractionDigits: 2 });
const select = "mt-2 h-12 w-full rounded-lg border border-line bg-canvas px-3 text-base font-normal text-ink";

function Installation() {
  const [size, setSize] = useState<CarPpfSizeId>("car");
  const [coverage, setCoverage] = useState("");
  const [finish, setFinish] = useState("");
  const selected = CAR_PPF.find(p => p.id === coverage);
  const project = [
    VAULT.name, VAULT.discountPct + "% off installation package",
    selected?.name ?? copy.custom, finish,
  ].filter(Boolean).join(" · ");

  return (
    <Section id="installation" tone="surface">
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <p className="eyebrow mb-3">{copy.driver}</p>
          <h2 className="heading-rule font-heading text-4xl font-bold leading-tight tracking-display text-ink sm:text-5xl">{copy.driverTitle}</h2>
          <p className="mt-7 text-lg font-semibold text-ink">{copy.savings}</p>
          <p className="mt-2 leading-relaxed text-ink-2">{copy.estimate}</p>
          <label className="mt-6 block text-sm font-semibold text-ink">Compare by vehicle size
            <select value={size} onChange={e => setSize(e.target.value as CarPpfSizeId)} className={select}>
              {CAR_PPF_SIZES.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
            </select>
          </label>
          <fieldset className="mt-5 min-w-0 border-t border-line">
            <legend className="sr-only">Choose package coverage</legend>
            {CAR_PPF.map(p => {
              const prices = vaultPricing(p.price, size);
              return (
                <label key={p.id} className="flex cursor-pointer items-start gap-3 border-b border-line py-4 text-ink">
                  <input type="radio" name="coverage" className="mt-1 h-4 w-4 shrink-0 accent-action" checked={coverage === p.id} onChange={() => setCoverage(p.id)} />
                  <span className="flex-1">
                    <span className="font-semibold">{p.name}</span>
                    <span className="mt-1 block text-sm leading-snug text-ink-2">{p.covers.join(", ")}</span>
                  </span>
                  <span className="text-right font-semibold tabular-nums text-action">
                    {prices ? <>
                      <s className="block text-sm font-normal text-muted-ink"><span className="sr-only">Regular </span>{dollars.format(prices.regular)}</s>
                      <span className="sr-only">The Vault </span>{dollars.format(prices.discounted)}
                    </> : "By quote"}
                  </span>
                </label>
              );
            })}
            <label className="flex cursor-pointer items-center gap-3 py-4 font-semibold text-ink">
              <input type="radio" name="coverage" checked={!coverage} onChange={() => setCoverage("")} className="h-4 w-4 accent-action" />
              {copy.custom}
            </label>
          </fieldset>
        </div>
        <div id="quote" className="scroll-mt-28 space-y-4">
          <label className="block text-sm font-semibold text-ink">Preferred film
            <select value={finish} onChange={e => setFinish(e.target.value)} className={select}>
              <option value="">Help me choose</option>
              {VAULT.finishes.map(f => <option key={f}>{f}</option>)}
            </select>
          </label>
          <QuoteForm source="vault-ppf-installation" title={copy.quoteTitle} project={project}
            defaultServices={["Paint Protection Film"]} defaultLocation="shop" />
        </div>
      </div>
    </Section>
  );
}

function VaultOffers() {
  return (
    <>
      <Section tone="dark">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="text-primary-foreground">
            <img width="2172" height="724" loading="lazy" className="mb-6 w-72 max-w-full mix-blend-screen" src="/vault/wordmark.webp" alt={VAULT.name} />
            <h2 className="font-heading text-4xl font-semibold leading-tight tracking-display sm:text-5xl">{copy.tradeTitle}</h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-primary-foreground/85">{copy.tradeIntro}</p>
            <dl className="my-8 divide-y divide-primary-foreground/20 border-y border-primary-foreground/20">
              {copy.features.map(([title, detail]) => (
                <div key={title} className="grid gap-2 py-5 sm:grid-cols-[8rem_1fr]">
                  <dt className="font-semibold">{title}</dt>
                  <dd className="text-primary-foreground/80">{detail}</dd>
                </div>
              ))}
            </dl>
            <Link className="inline-flex items-center gap-2 font-semibold underline underline-offset-4" to={CUSTOM_FILM.colour.href + "#designer"}>
              Try the colour wheel <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <div id="trade" className="min-w-0 scroll-mt-28"><VaultTradeForm /></div>
        </div>
      </Section>
      <Installation />
    </>
  );
}

export default function TheVault() {
  return <BrandProductPage page={{ ...VAULT_PPF, content: <VaultOffers /> }} />;
}
