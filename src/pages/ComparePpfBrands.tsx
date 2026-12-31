import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import Navbar from "@/components/Navbar";
import AutoBreadcrumbs from "@/components/AutoBreadcrumbs";
import Footer from "@/components/Footer";
import ServicePageHero from "@/components/ServicePageHero";
import ServiceFAQ from "@/components/ServiceFAQ";
import QuoteSection from "@/components/site/QuoteSection";
import ClosingCTA from "@/components/site/ClosingCTA";
import SEO, { buildFAQJsonLd, buildServiceJsonLd } from "@/components/SEO";
import { Section, SectionHeading, cardClass, textLink } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { BrandCards, BrandMark, PpfWarrantyCompare, TierDots } from "@/components/ppf/brands/BrandBits";
import { quoteWith } from "@/lib/ppfPick";
import CompareTool, { PriorityPicker } from "@/components/ppf/brands/CompareTool";
import FilmFinder from "@/components/ppf/brands/FilmFinder";
import { PortfolioTeaser } from "@/components/ppf/PortfolioParts";
import { BRAND_FAQS, COLOUR_COMPARE, COMPARE_PATH, PPF_BRANDS, brandById } from "@/data/ppf-brands";
import { CAR_PPF, CAR_PPF_FROM, money } from "@/data/pricing";
import { FILM_CUT_SYSTEM } from "@/data/copy";
import heroImg from "@/assets/portfolio/ppf/lamborghini-urus/urus-07.webp";

const DESCRIPTION =
  "Compare The Vault, SunTek and STEK paint protection film in Calgary and Airdrie: warranty, finish, colour options and price level, with a film finder and quotes for your vehicle.";

const anchor =
  "inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-ink/20 px-5 text-sm font-semibold text-ink transition-colors hover:border-ink";

const details = "group border-t border-line py-4 [&_summary::-webkit-details-marker]:hidden";
const summary = "flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink";

const PREMIUM_QA: [string, string][] = [
  ["What does optical clarity mean on black paint?", "Dark paint shows everything: haze, texture and the edge of a film. A clearer film with a smoother top coat keeps black looking deep and wet. On white or silver the difference is much harder to see."],
  ["What does a hydrophobic top coat change when I wash the car?", "Water beads and rolls off, taking road film with it. Bugs and salt spray release with less scrubbing, so a wash is quicker and you touch the surface less."],
  ["More coverage or a more premium film?", "Film only protects the panels it is on. If the budget is fixed, a full front in an accessible film protects more paint than a partial front in a premium one. Choose the premium film when finish, ease of washing or the longest warranty matters more to you than extra panels."],
  ["Is thicker always better?", "A thicker film absorbs more from a stone, which helps on rockers, bumpers and gravel roads. It is also harder to wrap into tight edges. Thickness is one factor beside the top coat, clarity and how well the film is installed."],
  ["Is a premium film worth it on a daily driver?", "It can be. A daily driver sees the most washing and the most road film, so an easier-to-clean top coat pays back every week. If the car is a tool and you want it protected at the lowest cost, an accessible film does the job."],
  ["What makes a premium colour change different?", "The depth and evenness of the colour, how cleanly the film finishes at edges, and how the top coat holds up to washing. An accessible colour film gives you more colours to choose from for less."],
];

const STANDARD: [string, string][] = [
  ["Inspection and prep", "We look over the paint with you, then wash and decontaminate it in a clean, covered space above freezing."],
  ["Cut for your vehicle", `Patterns for your year, make and model come from ${FILM_CUT_SYSTEM} and are cut on our plotter, so there is no knife work on your paint.`],
  ["Fitted by our own crew", "The same installers fit and finish every edge, whichever film you choose."],
  ["Final inspection and care", "We walk the vehicle with you at pickup, explain cure time and washing, and handle warranty paperwork and claims."],
];

const ComparePpfBrands = () => (
  <PageTransition>
    <div className="min-h-screen bg-canvas">
      <SEO
        title="Compare PPF Brands Calgary | The Vault, SunTek & STEK | Xpress"
        description={DESCRIPTION}
        canonical={COMPARE_PATH}
        jsonLd={[buildServiceJsonLd("Paint Protection Film Brand Comparison", DESCRIPTION, COMPARE_PATH), buildFAQJsonLd(BRAND_FAQS)]}
      />
      <Navbar />
      <AutoBreadcrumbs />
      <ServicePageHero
        openings={false}
        eyebrow="Paint protection film"
        title="Compare PPF Brands"
        subtitle="Three exceptional film brands. Different strengths. Find the protection that fits your vehicle, your priorities and your budget."
        image={heroImg}
        imageAlt="Blue Lamborghini Urus front end with paint protection film"
        imagePosition="50% 35%"
        ctaType="call"
        quoteHref="#quote"
        bookHref="/paint-protection-film#pricing"
        bookLabel={`See coverage and prices, from ${money(CAR_PPF_FROM)}`}
      >
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          {PPF_BRANDS.map((b) => (
            <BrandMark key={b.id} id={b.id} className="h-6" />
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#compare" className={anchor}>
            Compare films
          </a>
          <a href="#finder" className={anchor}>
            Help me choose
          </a>
        </div>
      </ServicePageHero>

      <Section id="brands-at-a-glance">
        <SectionHeading
          title="Which paint protection film is right for you?"
          intro="We offer three film brands because drivers want different things. Each one is our recommendation for a different priority."
        />
        <BrandCards />
      </Section>

      <Section tone="surface" id="compare">
        <SectionHeading title="Compare side by side" intro="Pick any two brands or all three, choose a film type, and open the technical details when you want them." />
        <CompareTool />
      </Section>

      <Section id="priorities">
        <SectionHeading title="What matters most to you?" intro="Tap your priorities. Each one shows the films that fit and the reason." />
        <PriorityPicker />
      </Section>

      <Section tone="surface" id="finder">
        <SectionHeading title="Find your perfect PPF" intro="Seven quick questions, about a minute. You get a film, a coverage level and the reasons." />
        <FilmFinder />
      </Section>

      <Section id="brands">
        <SectionHeading title="Explore each brand" intro="What each film is, where it is strongest and what to weigh before choosing it." />
        <div className="space-y-6">
          {PPF_BRANDS.map((b) => (
            <article key={b.id} id={`brand-${b.id}`} className={`${cardClass} scroll-mt-28 p-6 sm:p-8`}>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h3 className="flex h-9 items-center">
                  <BrandMark id={b.id} className="h-7" />
                </h3>
                <TierDots tier={b.tier} label={b.tierLabel} />
              </div>
              <p className="mt-5 font-heading text-2xl font-bold text-ink">{b.headline}</p>
              <div className="mt-4 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
                <div>
                  {b.intro.map((p) => (
                    <p key={p} className="mb-4 text-[15px] leading-relaxed text-ink-2">
                      {p}
                    </p>
                  ))}
                  <p className="text-sm text-ink">
                    <span className="font-semibold">Ideal for:</span> {b.idealFor}
                  </p>
                  <p className="mt-2 text-sm text-ink">
                    <span className="font-semibold">Installer status:</span> {b.authorized ? `Authorized ${b.name} installer` : "Installed by Xpress to the same standard as every film we fit"}
                  </p>
                </div>
                <dl className="space-y-4 text-sm">
                  <div>
                    <dt className="font-semibold text-ink">Key technology</dt>
                    <dd className="mt-1 text-ink-2">
                      <ul className="list-disc space-y-1 pl-5">
                        {b.technologies.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-ink">Worth knowing</dt>
                    <dd className="mt-1 text-ink-2">
                      <ul className="list-disc space-y-1 pl-5">
                        {b.limits.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-ink">Care</dt>
                    <dd className="mt-1 text-ink-2">{b.care}</dd>
                  </div>
                </dl>
              </div>
              <div className="mt-6">
                {b.products.map((p) => (
                  <details key={p.id} className={details}>
                    <summary className={summary}>
                      <span>
                        {p.name} <span className="font-normal text-muted-ink">· {p.finish}</span>
                      </span>
                      <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
                    </summary>
                    <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{p.summary}</p>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-[15px] text-ink-2">
                      {p.points.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                    <p className="mt-3 text-sm text-ink">
                      <span className="font-semibold">Warranty:</span> {p.warranty}
                      {p.onRequest && ". Ordered in on request, so allow extra lead time"}.
                    </p>
                  </details>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-line pt-6">
                <Button variant="pill" onClick={() => quoteWith(b, "brand_section")}>
                  Get a {b.name} quote
                </Button>
                {b.official && (
                  <a href={b.official} target="_blank" rel="noopener noreferrer" className={`${textLink} text-sm`}>
                    {b.name}'s own product pages
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="dark" id="colour">
        <SectionHeading
          dark
          eyebrow="Colour PPF"
          title="Change the colour. Protect the paint."
          intro="Colour PPF is a colour change and a chip-protection film in one layer. The Vault and STEK are both our picks for it, for different reasons."
        />
        <div className="overflow-x-auto rounded-card border border-primary-foreground/10">
          <table className="w-full min-w-[560px] text-left text-[15px] text-primary-foreground">
            <thead>
              <tr className="border-b border-primary-foreground/10 text-sm">
                <th className="p-4 font-semibold"> </th>
                <th className="p-4 font-heading text-lg font-bold">The Vault Colour</th>
                <th className="p-4 font-heading text-lg font-bold">STEK DYNO colour</th>
              </tr>
            </thead>
            <tbody>
              {COLOUR_COMPARE.map((r) => (
                <tr key={r.label} className="border-b border-primary-foreground/10 align-top last:border-0">
                  <th scope="row" className="p-4 text-sm font-semibold">
                    {r.label}
                  </th>
                  <td className="p-4 text-primary-foreground/80">{r.vault}</td>
                  <td className="p-4 text-primary-foreground/80">{r.stek}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="font-heading text-xl font-bold text-primary-foreground">Colour PPF or a vinyl wrap?</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-primary-foreground/75">
              Colour PPF is thicker than vinyl, so it takes rock chips as well as changing the colour, and light marks in the top coat heal with heat.
              Vinyl costs less and comes in more finishes. Choose colour PPF when you want protection and a new colour together.
            </p>
          </div>
          <div>
            <h3 className="font-heading text-xl font-bold text-primary-foreground">See the colour in person</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-primary-foreground/75">
              Screens shift colour, so we choose from physical samples against your paint in daylight. Colour PPF is quoted per vehicle. Tell us the colour or
              finish you have in mind and we will bring the samples that match.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button variant="pill" onClick={() => quoteWith(brandById("vault"), "colour_section", { finish: "Colour PPF" })}>
                Quote The Vault Colour
              </Button>
              <Button variant="pill" onClick={() => quoteWith(brandById("stek"), "colour_section", { finish: "Colour PPF" })}>
                Quote STEK colour
              </Button>
            </div>
          </div>
        </div>
      </Section>

      <Section id="premium">
        <SectionHeading title="What makes a premium film different?" intro="What you get for a higher film price, in plain terms." />
        <div className="max-w-3xl border-b border-line">
          {PREMIUM_QA.map(([q, a]) => (
            <details key={q} className={details}>
              <summary className={summary}>
                {q}
                <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{a}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section tone="surface" id="pricing">
        <SectionHeading
          title="Coverage and pricing"
          intro="The four coverage levels are the same for every film. SunTek packages have published prices; The Vault and STEK are quoted for your vehicle."
          action={
            <Link to="/paint-protection-film#pricing" className={`${textLink} inline-flex items-center gap-1.5 text-sm`}>
              See what each coverage includes <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          }
        />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-[15px]">
            <caption className="sr-only">Coverage level by film brand, sedan or coupe, before GST</caption>
            <thead>
              <tr className="border-b-2 border-ink text-sm">
                <th className="py-3 pr-4 font-semibold text-ink">Coverage</th>
                {PPF_BRANDS.map((b) => (
                  <th key={b.id} className="py-3 pr-4">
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
                    <td key={b.id} className="py-4 pr-4 text-ink-2">
                      {b.priced ? (
                        <span className="num text-ink">From {money(p.prices.car)}</span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => quoteWith(b, "pricing_table", { coverage: p.name })}
                          className="font-semibold text-action hover:underline hover:underline-offset-4"
                        >
                          Request a quote
                        </button>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-muted-ink">Sedan and coupe prices, before GST. SUVs, pickups and exotics are priced on the paint protection film page.</p>
      </Section>

      <Section id="warranty">
        <SectionHeading
          title="Warranty, film by film"
          intro="The film maker backs the material. Our own workmanship coverage is separate and the same for every film."
          action={
            <Link to="/warranty" className={`${textLink} text-sm`}>
              Full warranty and care terms
            </Link>
          }
        />
        <PpfWarrantyCompare />
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-ink-2">
          No film warranty covers rock chips, scratches or impact damage the film took for your paint, accidents, or damage from neglect or harsh chemicals.
          Film over repainted panels is also excluded. If something looks wrong, send us photos with the film still on the vehicle and we inspect it first.
        </p>
      </Section>

      <Section tone="surface" id="standard">
        <SectionHeading title="Three film brands. One Xpress standard." intro="The film you choose changes the material. It does not change how your vehicle is treated." />
        <ol className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {STANDARD.map(([t, body], i) => (
            <li key={t} className="border-t-2 border-ink pt-5">
              <span className="num text-sm text-action">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-1 font-heading text-xl font-bold text-ink">{t}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <PortfolioTeaser tone="canvas" />

      <QuoteSection
        id="quote"
        source="ppf-compare-brands"
        defaultNeed="PPF/windshield film"
        title="Let's find the right film for your vehicle."
        intro="Tell us about the vehicle and what matters to you. You do not need to know which brand you want; we will recommend one and price it."
      />

      <ServiceFAQ title="PPF brand questions" faqs={BRAND_FAQS} />

      <ClosingCTA
        title="Three film brands. Different strengths."
        body="The right protection depends on what matters most to you. Send the vehicle details and we will price the films that fit."
        mode="quote"
        quoteHref="#quote"
      />
      <Footer />
    </div>
  </PageTransition>
);

export default ComparePpfBrands;
