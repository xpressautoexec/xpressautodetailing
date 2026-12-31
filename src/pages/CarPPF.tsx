import ManufacturerWarranty from "@/components/site/ManufacturerWarranty";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useRecommendedPkg } from "@/hooks/useRecommendedPkg";
import LandingPage from "@/components/site/LandingPage";
import { Section, SectionHeading, cardClass } from "@/components/site/Section";
import PackageCard from "@/components/site/PackageCard";
import { Check, Phone } from "lucide-react";
import { CHIP_ZONES } from "@/components/ppf/PpfCoverageMap";
import PPFCraft from "@/components/ppf/PPFCraft";
import { PortfolioTeaser } from "@/components/ppf/PortfolioParts";
import heroImg from "@/assets/jobs/ppf-defender-door-install.webp";
import covPartial from "@/assets/ppf/coverage-partial.webp";
import covFullFront from "@/assets/ppf/coverage-full-front.webp";
import covFullFrontPlus from "@/assets/ppf/coverage-track.webp";
import covFull from "@/assets/ppf/coverage-full.webp";
import covWindshield from "@/assets/ppf/coverage-windshield.webp";
import suvPartial from "@/assets/ppf/suv/coverage-partial.webp";
import suvFullFront from "@/assets/ppf/suv/coverage-full-front.webp";
import suvFullFrontPlus from "@/assets/ppf/suv/coverage-track.webp";
import suvFull from "@/assets/ppf/suv/coverage-full.webp";
import suvWindshield from "@/assets/ppf/suv/coverage-windshield.webp";
import truckPartial from "@/assets/ppf/truck/coverage-partial.webp";
import truckFullFront from "@/assets/ppf/truck/coverage-full-front.webp";
import truckFullFrontPlus from "@/assets/ppf/truck/coverage-track.webp";
import truckFull from "@/assets/ppf/truck/coverage-full.webp";
import truckWindshield from "@/assets/ppf/truck/coverage-windshield.webp";
import exoticFull from "@/assets/ppf/exotic/coverage-full.webp";
import {
  CAR_PPF,
  CAR_PPF_ADDONS,
  CAR_PPF_SIZES,
  CAR_PPF_FROM,
  WINDSHIELD_WITH_PPF_OFF,
  WINDSHIELD_PPF,
  carPpfPrice,
  carPpfBrandFrom,
  bookingHref,
  money,
  type CarPpfSizeId,
} from "@/data/pricing";
import { FILM_BRAND, FILM_CUT_SYSTEM } from "@/data/copy";
import { FILM, SYSTEMS } from "@/data/brand";
import { IS_3M_CERTIFIED } from "@/config/site";
import { WHY_PPF } from "@/data/why";
import { ChooseYourFilm } from "@/components/ppf/brands/BrandBits";
import { packageTrackProps } from "@/lib/bookLink";

const TEL = "tel:+15875004523";
/** "A", "A and B", "A, B and C". */
const joinNames = (names: string[]) =>
  names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
const from = CAR_PPF_FROM;
const windshieldFrom = Math.min(...WINDSHIELD_PPF.map((t) => t.price));

const faqs = [
  {
    q: "What does it protect against?",
    a: "Rock chips, road salt, sand blasting on the lower panels, bug etching and light scratches. The film takes the impact, and light swirls in the film heal with heat.",
  },
  {
    q: "Which film do you use?",
    a: `You choose from three brands: The Vault for value and colour, ${FILM_BRAND} for everyday protection (we are an authorized SunTek installer), and STEK for a premium finish. Package prices on this page are for ${FILM_BRAND}. The Vault starts at ${money(carPpfBrandFrom("vault"))} and STEK at ${money(carPpfBrandFrom("stek"))}; the brand comparison page prices every coverage in all three.`,
  },
  {
    q: "Is the film cut on my car?",
    a: `No. We cut it on our plotter from ${FILM_CUT_SYSTEM} patterns made for your year, make and model, so there's no knife work on your paint.`,
  },
  {
    q: "PPF or ceramic coating?",
    a: "Ceramic coating makes paint glossy and easy to wash, but it won't stop a rock chip. Film does. Many owners film the front and coat the rest.",
  },
  {
    q: "How long does it take?",
    a: "Partial or Full Front is one day. Track is one to two days. Full Coverage is two to three days, and the film needs a few days to fully clear.",
  },
  {
    q: "Can you do the windshield too?",
    a: `Yes. Windshield protection film starts at ${money(windshieldFrom)} and is ${money(WINDSHIELD_WITH_PPF_OFF)} less when added to any film package.`,
  },
];

/** Coverage diagrams: film shown in blue, one vehicle per size tab (exotic shows full coverage only). */
type CoverageSet = Record<
  "partial-front" | "full-front" | "track-pack" | "full-vehicle" | "windshield",
  string
>;
const BMW: CoverageSet = {
  "partial-front": covPartial,
  "full-front": covFullFront,
  "track-pack": covFullFrontPlus,
  "full-vehicle": covFull,
  windshield: covWindshield,
};
const SUV: CoverageSet = {
  "partial-front": suvPartial,
  "full-front": suvFullFront,
  "track-pack": suvFullFrontPlus,
  "full-vehicle": suvFull,
  windshield: suvWindshield,
};
const TRUCK: CoverageSet = {
  "partial-front": truckPartial,
  "full-front": truckFullFront,
  "track-pack": truckFullFrontPlus,
  "full-vehicle": truckFull,
  windshield: truckWindshield,
};
/** Exotic is quoted on full coverage only; the windshield add-on uses the coupe render. */
const EXOTIC: CoverageSet = {
  "partial-front": exoticFull,
  "full-front": exoticFull,
  "track-pack": exoticFull,
  "full-vehicle": exoticFull,
  windshield: exoticFull,
};
const COVERAGE: Record<CarPpfSizeId, CoverageSet> = {
  car: BMW,
  suv: SUV,
  truck: TRUCK,
  exotic: EXOTIC,
};

const SIZE_LABEL: Record<CarPpfSizeId, string> = {
  car: "Sedan / coupe",
  suv: "SUV",
  truck: "3-Row / Pickup",
  exotic: "Exotic",
};
const PRICED_SIZES = CAR_PPF_SIZES.filter((s) => !("quoteOnly" in s));
const fullCoverage = CAR_PPF.find((p) => p.id === "full-vehicle")!;

const CarPPF = () => {
  const [searchParams] = useSearchParams();
  const recommended = useRecommendedPkg();
  const [size, setSize] = useState<CarPpfSizeId>(() => {
    const p = searchParams.get("ppf");
    return PRICED_SIZES.some((s) => s.id === p) ? (p as CarPpfSizeId) : "car";
  });
  const sizeInfo = CAR_PPF_SIZES.find((s) => s.id === size)!;
  const cov = COVERAGE[size];

  return (
    <LandingPage
      quote={{
        id: "quote",
        defaultNeed: "PPF/windshield film",
        title: "Get a PPF quote",
      }}
      childrenFirst
      products={["suntek", "carpro"]}
      why={WHY_PPF}
      afterFeatures={<ChooseYourFilm />}
      seo={{
        title: "Paint Protection Film Calgary | SunTek, STEK & The Vault | Xpress",
        description: `${FILM_BRAND} paint protection film in Calgary from ${money(from)}. Plotter-cut and installed by our own crew, partial front to full vehicle.`,
        canonical: "/paint-protection-film",
        serviceName: "Paint Protection Film",
        serviceDescription: `${FILM_BRAND} paint protection film for cars, trucks and SUVs in Calgary and area, computer-cut and installed in-house.`,
      }}
      hero={{
        eyebrow: "Authorized SunTek installer",
        title: "Stop rock chips before they start.",
        subtitle: `${FILM.name}, plotter-cut to your vehicle's pattern and installed at our Airdrie shop for drivers in Calgary, Airdrie and surrounding areas. Clear bra coverage from ${money(from)}.`,
        image: heroImg,
        ctaType: "call",
        bookHref: "#pricing",
        bookLabel: "See coverage and prices",
        phoneHref: TEL,
      }}
      features={{
        eyebrow: "Why film",
        title: "The film takes the hit.",
        intro:
          "Paint protection film in Calgary earns its cost on the Deerfoot, the QEII and every sanded winter road.",
        items: [
          {
            title: "Chips stop at the film.",
            body: "Gravel that would chip bare paint hits the film instead. Replacing a panel of film costs far less than repainting one.",
          },
          {
            title: "Keeps resale value.",
            body: "Clean, original paint on the front end is one of the first things a buyer or appraiser checks.",
          },
          {
            title: "You won't see it.",
            body: "The film is optically clear and keeps the gloss of the paint underneath.",
          },
        ],
      }}
      steps={{
        title: "On a film install",
        items: [
          {
            title: "Get a quote",
            body: "Send the year, make and model, or call. We'll tell you which coverage fits how you drive.",
          },
          {
            title: "We cut the film",
            body: `Patterns for your vehicle come from ${FILM_CUT_SYSTEM} and are cut on our plotter before install day.`,
          },
          {
            title: "Prep and install",
            body: "We wash and decontaminate the paint in a clean, covered space above freezing, then fit and finish every edge.",
          },
          {
            title: "Let it cure",
            body: "Wait a few days before washing while the film fully clears.",
          },
        ],
      }}
      faqs={{ title: "Paint protection film questions", items: faqs }}
      related={[
        { label: "Compare PPF brands", to: "/paint-protection-film/compare-brands" },
        { label: "Windshield protection film", to: "/windshield-ppf" },
        { label: "Ceramic coating", to: "/ceramic-paint-correction" },
        { label: "RV paint protection film", to: "/rv-trailer/ppf" },
        { label: "Warranty & Care", to: "/warranty" },
      ]}
      closing={{
        title: "Protect the paint before the next rock",
        body: `${FILM_BRAND} coverage from ${money(from)}.`,
        mode: "quote",
        quoteHref: "#quote",
        phoneHref: TEL,
      }}
    >
      <PortfolioTeaser compact />

      <Section tone="surface" id="pricing">
        <SectionHeading
          eyebrow={SYSTEMS.protect.tm}
          title="Four levels of coverage."
          intro={`From a partial front to full front PPF and a full body clear bra. The blue on each car shows exactly which panels get film. Prices shown are for ${FILM_BRAND} film. The Vault starts at ${money(carPpfBrandFrom("vault"))} and STEK at ${money(carPpfBrandFrom("stek"))}.`}
        />

        <div
          role="tablist"
          aria-label="Vehicle size"
          className="mb-2 flex w-full gap-1 rounded-md border border-line bg-surface p-1 sm:w-fit"
        >
          {CAR_PPF_SIZES.map((s) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={size === s.id}
              onClick={() => setSize(s.id)}
              className={`flex-1 rounded px-3 py-2 text-xs font-semibold transition-colors sm:flex-none sm:px-4 sm:text-sm ${
                size === s.id
                  ? "bg-ink text-primary-foreground"
                  : "text-ink-2 hover:text-ink"
              }`}
            >
              {SIZE_LABEL[s.id]}
            </button>
          ))}
        </div>
        <p className="mb-10 text-sm text-muted-ink">e.g. {sizeInfo.examples}</p>

        {size === "exotic" ? (
          <div className="grid overflow-hidden rounded-card border border-electric bg-surface lg:grid-cols-2">
            <div className="flex items-center bg-line">
              <img
                src={cov["full-vehicle"]}
                alt="Full Coverage paint protection film shown in blue"
                width={1122}
                height={580}
                loading="lazy"
                className="aspect-[1122/580] w-full object-cover lg:[mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)]"
              />
            </div>
            <div className="flex flex-col p-6 sm:p-8">
              <p className="eyebrow">Recommended for exotics</p>
              <h3 className="mt-1 font-heading text-3xl font-bold leading-tight text-ink">
                {fullCoverage.name}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-2">
                Low noses, wide rear arches and soft paint take hits everywhere,
                so we recommend film on every painted panel. Every exotic is
                quoted individually after we see the car.
              </p>
              <ul className="mt-5 space-y-2 border-t border-line pt-5 text-[15px] text-ink-2">
                {fullCoverage.covers.map((c) => (
                  <li key={c} className="flex gap-2.5">
                    <Check
                      className="mt-1 h-3.5 w-3.5 shrink-0 text-electric"
                      aria-hidden="true"
                    />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-ink-2">
                Want something different, like a front end only or track-day
                impact zones? Call and we will build custom coverage for your
                car.
              </p>
              <a
                href={TEL}
                className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-action px-8 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-ink sm:w-auto sm:self-start"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call for a quote
              </a>
            </div>
          </div>
        ) : (
          <div className="grid gap-5 pt-3 sm:grid-cols-2 xl:grid-cols-4">
            {CAR_PPF.map((p) => (
              <div
                key={p.id}
                id={`pkg-${p.id}`}
                {...packageTrackProps(`ppf-${p.id}`, `PPF ${p.name}`, carPpfPrice(p, size))}
                className={`scroll-mt-28 rounded-card ${recommended === p.id ? "ring-2 ring-electric ring-offset-2 ring-offset-canvas" : ""}`}
              >
              <PackageCard
                name={recommended === p.id ? `${p.name} · Recommended for you` : p.name}
                forWho={p.forWho}
                includes={p.covers}
                time={p.time}
                price={`From ${money(carPpfPrice(p, size))}`}
                priceNote={SIZE_LABEL[size]}
                mostChosen={p.popular}
                bookHref={bookingHref(`ppf:${p.id}`, p.book[size as keyof typeof p.book], { source: "car-ppf", size }) ?? undefined}
                bookLabel={`Book ${p.name} · ${money(carPpfPrice(p, size))}`}
                warrantyLink
                visual={
                  <img
                    src={cov[p.id as keyof CoverageSet]}
                    alt={`${p.name} paint protection film coverage shown in blue`}
                    width={1122}
                    height={580}
                    loading="lazy"
                    className="aspect-[1122/580] w-full rounded-t-card object-cover"
                  />
                }
              />
              </div>
            ))}
          </div>
        )}
        <div className="mt-5 grid overflow-hidden rounded-card border border-dashed border-ink/25 sm:grid-cols-[minmax(0,20rem)_1fr]">
          <img
            src={cov.windshield}
            alt="Windshield protection film coverage shown in blue"
            width={1122}
            height={580}
            loading="lazy"
            className="aspect-[1122/580] w-full object-cover sm:h-full sm:aspect-auto"
          />
          <div className="flex flex-col justify-between gap-4 p-6 lg:flex-row lg:items-center">
            <div>
              <p className="eyebrow">Add-on</p>
              <p className="mt-1 font-heading text-2xl font-bold text-ink">
                ExoShield windshield film
              </p>
              <p className="mt-1 text-sm text-ink-2">
                ExoShield GT3+ nanoceramic film for the glass, on its own or
                added to any package above for {money(WINDSHIELD_WITH_PPF_OFF)} less.
                3-year ExoShield limited warranty.
              </p>
            </div>
            <p className="num shrink-0 text-3xl text-ink">
              From {money(windshieldFrom)}
            </p>
          </div>
        </div>

        {/* Where chips happen */}
        <div className="mt-16 border-t border-line pt-12">
          <p className="eyebrow">Where chips happen</p>
          <h3 className="mt-2 font-heading text-3xl font-bold text-ink">
            Six places stones find first.
          </h3>
          <ol className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {CHIP_ZONES.map((z) => (
              <li key={z.n} className="flex gap-4">
                <span className="num flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-charcoal text-sm text-primary-foreground">
                  {z.n}
                </span>
                <div>
                  <p className="font-semibold text-ink">{z.label}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-2">
                    {z.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-14 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-[15px]">
            <caption className="mb-3 text-left font-heading text-xl font-bold text-ink">
              All sizes at a glance
            </caption>
            <thead>
              <tr className="border-b border-line text-sm text-muted-ink">
                <th className="py-2 pr-4 font-semibold">Package</th>
                {PRICED_SIZES.map((s) => (
                  <th key={s.id} className="py-2 pr-4 font-semibold">
                    {s.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {CAR_PPF.map((p) => (
                <tr key={p.id} className="border-b border-line/60">
                  <td className="py-3 pr-4 font-semibold text-ink">{p.name}</td>
                  {PRICED_SIZES.map((s) => (
                    <td key={s.id} className="num py-3 pr-4 text-lg text-ink-2">
                      {money(carPpfPrice(p, s.id))}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-ink">
            3-row and full-size SUVs are priced with pickups. Exotics and heavily modified
            bodies are quoted after we see the vehicle. Your price is confirmed
            before we start.
          </p>
        </div>

        <div className="mt-14" id="add-ons">
          <h3 className="font-heading text-xl font-bold text-ink">Add-ons</h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-ink">
            Protect one more area while the car is in the shop.
          </p>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {CAR_PPF_ADDONS.map((a) => (
              <li key={a.id} className={`${cardClass} flex items-start justify-between gap-5 p-5`}>
                <div>
                  <p className="font-semibold text-ink">{a.name}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-2">{a.body}</p>
                  <p className="mt-2 text-xs text-muted-ink">
                    Already part of{" "}
                    {joinNames(a.includedIn.map((id) => CAR_PPF.find((p) => p.id === id)?.name ?? ""))}
                    .
                  </p>
                </div>
                <span className="shrink-0 font-heading text-xl font-semibold tabular-nums text-ink">
                  {money(a.price)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <PortfolioTeaser tone="canvas" />

      <Section id="warranty">
        <SectionHeading title="Backed by SunTek for up to 12 years" />
        <ManufacturerWarranty brand="suntek" />
      </Section>

      <PPFCraft />
    </LandingPage>
  );
};

export default CarPPF;
