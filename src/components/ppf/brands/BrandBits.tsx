import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { Section, SectionHeading, cardClass } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import suntekLogo from "@/assets/brand-suntek.svg.asset.json";
import stekLogo from "@/assets/brand-stek.svg";
import vaultLogo from "@/assets/brand-vault.png";
import { COMPARE_PATH, PPF_BRANDS, brandById, type BrandId } from "@/data/ppf-brands";
import { quoteWith } from "@/lib/ppfPick";
import { trackEvent } from "@/lib/tracking";

/** The Vault's wordmark carries a tagline line, so it is set taller to read at the same weight as the others. */
const VAULT_HEIGHT: Record<string, string> = { "h-5": "h-8", "h-6": "h-10", "h-7": "h-11" };
const LOGO: Record<BrandId, string> = { vault: vaultLogo, suntek: suntekLogo.url, stek: stekLogo };

/** Brand logo at one visual weight for all three. */
export const BrandMark = ({ id, className = "h-7" }: { id: BrandId; className?: string }) => (
  <img
    src={LOGO[id]}
    alt={brandById(id).name}
    className={`${id === "vault" ? (VAULT_HEIGHT[className] ?? className) : className} w-auto object-contain object-left`}
    loading="lazy"
  />
);

export const TierDots = ({ tier, label }: { tier: 1 | 2 | 3; label: string }) => (
  <span className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
    <span aria-hidden className="num tracking-wider">
      <span className="text-action">{"$".repeat(tier)}</span>
      <span className="text-line">{"$".repeat(3 - tier)}</span>
    </span>
    <span className="sr-only">Price level {tier} of 3.</span>
    {label}
  </span>
);

/** Three equal brand cards: same order of content, same size, no card emphasised over another. */
export const BrandCards = () => (
  <ul className="grid gap-5 lg:grid-cols-3">
    {PPF_BRANDS.map((b) => (
      <li key={b.id} className={`${cardClass} flex flex-col p-6 sm:p-7`}>
        <div className="flex h-12 items-center">
          <BrandMark id={b.id} />
        </div>
        <p className="eyebrow mt-5">{b.badge}</p>
        <div className="mt-2">
          <TierDots tier={b.tier} label={b.tierLabel} />
        </div>
        <p className="mt-4 text-[15px] leading-relaxed text-ink-2">{b.blurb}</p>
        <ul className="mt-5 space-y-2 border-t border-line pt-5 text-[15px] text-ink">
          {b.highlights.map((h) => (
            <li key={h} className="flex gap-2.5">
              <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-electric" aria-hidden />
              <span>{h}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-5 space-y-3 border-t border-line pt-5 text-sm">
          {[
            ["Warranty", b.warrantySummary],
            ["Ideal for", b.idealFor],
            ["Finishes", b.finishes],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="font-semibold text-ink">{k}</dt>
              <dd className="mt-0.5 leading-relaxed text-ink-2">{v}</dd>
            </div>
          ))}
        </dl>
        {/* Two equal buttons on one row in every card, so the cards line up whatever the brand name's length. */}
        <div className="mt-auto grid grid-cols-2 gap-3 pt-7">
          <Button variant="pill" className="w-full !px-3" onClick={() => quoteWith(b, "brand_card")}>
            Get a quote
          </Button>
          {b.explore && (
            <Button asChild variant="pillOutline" className="w-full !px-3">
              <a href={`#brand-${b.id}`} onClick={() => trackEvent("ppf_brand_explore", { brand: b.id })}>
                Explore<span className="sr-only"> {b.name}</span>
              </a>
            </Button>
          )}
        </div>
      </li>
    ))}
  </ul>
);

/** "Choose your protection film" band for the main PPF page and other service pages. */
export const ChooseYourFilm = ({ tone = "canvas" }: { tone?: "canvas" | "surface" }) => (
  <Section tone={tone} id="film-brands">
    <SectionHeading
      eyebrow="Film brands we offer"
      title="Choose your protection film"
      intro="Three film brands with different strengths. The right one depends on what matters most to you."
      action={
        <Button asChild variant="pill">
          <Link to={COMPARE_PATH}>
            Compare PPF brands
            <ArrowRight aria-hidden />
          </Link>
        </Button>
      }
    />
    <ul className="grid gap-5 md:grid-cols-3">
      {PPF_BRANDS.map((b) => (
        <li key={b.id}>
          <Link
            to={`${COMPARE_PATH}#${b.explore ? `brand-${b.id}` : "brands-at-a-glance"}`}
            onClick={() => trackEvent("ppf_brand_card_click", { brand: b.id, placement: "choose_your_film" })}
            className={`${cardClass} group flex h-full flex-col p-6 transition-colors hover:border-ink focus-visible:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric`}
          >
            <span className="flex h-11 items-center">
              <BrandMark id={b.id} className="h-6" />
            </span>
            <span className="eyebrow mt-4 block">{b.badge}</span>
            <span className="mt-2 block text-[15px] leading-relaxed text-ink-2">{b.blurb}</span>
            <span className="mt-4 block text-sm text-ink">
              <span className="font-semibold">Warranty:</span> {b.warrantySummary}
            </span>
            <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-action">
              See {b.name}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  </Section>
);

/** Product-by-product warranty terms for the three film brands (brand page and Warranty & Care). */
export const PpfWarrantyCompare = () => (
  <div className="grid gap-5 lg:grid-cols-3">
    {PPF_BRANDS.map((b) => (
      <div key={b.id} className={`${cardClass} p-6`}>
        <div className="flex h-11 items-center">
          <BrandMark id={b.id} className="h-6" />
        </div>
        <table className="mt-5 w-full text-left text-sm">
          <caption className="sr-only">{b.name} warranty by film</caption>
          <tbody>
            {b.products.map((p) => (
              <tr key={p.id} className="border-t border-line align-top">
                <th scope="row" className="py-2.5 pr-3 font-semibold text-ink">
                  {p.name.replace(`${b.name} `, "")}
                </th>
                <td className="py-2.5 text-ink-2">{p.warranty}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4 border-t border-line pt-4 text-sm leading-relaxed text-ink-2">
          {b.id === "suntek" &&
            "SunTek's limited warranty covers cracking, bubbling and yellowing from defects in manufacture or materials, on film that was professionally sold and installed. As an authorized SunTek installer, our installs qualify."}
          {b.id === "stek" &&
            "STEK's warranty covers yellowing, bubbling, delamination and cracking, provided its maintenance conditions are followed. We confirm the Canadian term for your exact film in writing before you book."}
          {b.id === "vault" &&
            "The Vault carries 8 to 10-year warranty options depending on the film. The term, what it covers and who backs it are written on your quote before you book."}
        </p>
      </div>
    ))}
  </div>
);
