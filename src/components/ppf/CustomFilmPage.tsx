import { Fragment, type ReactNode } from "react";
import { ArrowDown, ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import PageTransition from "@/components/PageTransition";
import Navbar from "@/components/Navbar";
import AutoBreadcrumbs from "@/components/AutoBreadcrumbs";
import SEO, { buildFAQJsonLd, buildServiceJsonLd } from "@/components/SEO";
import ServicePageHero from "@/components/ServicePageHero";
import ServiceFAQ from "@/components/ServiceFAQ";
import Footer from "@/components/Footer";
import QuoteLink from "@/components/site/QuoteLink";
import { Section, SectionHeading } from "@/components/site/Section";
import { COLOUR_GUIDE, HOME_FILM_GUIDE } from "@/data/copy";
import { CUSTOM_FILM } from "@/data/pricing";

type Props = {
  kind: keyof typeof CUSTOM_FILM;
  selected: string[];
  onPick: (label: string) => void;
  controls?: ReactNode;
  children: ReactNode;
};

export default function CustomFilmPage({ kind, selected, onPick, controls, children }: Props) {
  const home = kind === "residential";
  const page = home ? HOME_FILM_GUIDE : COLOUR_GUIDE;
  const { name, href } = CUSTOM_FILM[kind];
  return (
    <PageTransition>
      <div className="min-h-screen bg-canvas">
        <SEO
          title={page.title}
          description={page.description}
          canonical={href}
          ogImage={page.hero}
          jsonLd={[buildServiceJsonLd(name, page.description, href), buildFAQJsonLd(page.faqs)]}
        />
        <Navbar />
        <AutoBreadcrumbs />
        <main>
          <ServicePageHero
            eyebrow={page.eyebrow}
            title={<span className={home ? "text-[clamp(22px,3.1vw,54px)]" : undefined}>{name}</span>}
            subtitle={page.intro}
            image={page.hero}
            imageAlt={page.alt}
            width={1440}
            height={1080}
            openings={false}
            quoteHref="#quote"
            bookHref={home ? "#guide" : "#designer"}
            bookLabel={home ? "Explore surfaces" : "Try the colour wheel"}
          />

          {controls}
          <Section id="guide" tone="surface">
            <SectionHeading eyebrow={home ? "Homes & businesses" : "Colour inspiration"} title={page.guide} intro={page.prompt} />
            {home && <a className="mb-6 inline-flex items-center gap-2 font-semibold text-action underline underline-offset-4" href="#commercial">Jump to commercial spaces <ArrowDown className="h-4 w-4" /></a>}
            <div role="group" aria-label={page.guide} className="grid gap-5 md:grid-cols-3">
              {page.options.map(({ label, detail, image, alt }, index) => {
                const active = selected.includes(label);
                const group = home && HOME_FILM_GUIDE.options[index].commercial;
                const startGroup = home && (index === 0 || HOME_FILM_GUIDE.options[index - 1].commercial !== group);
                return (
                  <Fragment key={label}>
                    {startGroup && (
                      <h3 id={group ? "commercial" : undefined} className="col-span-full scroll-mt-28 font-heading text-3xl text-ink [&:not(:first-child)]:mt-8">
                        {HOME_FILM_GUIDE.groups[group ? 1 : 0]}
                      </h3>
                    )}
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => onPick(label)}
                      className={`group flex flex-col overflow-hidden rounded-card border bg-canvas text-left transition-shadow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-action ${active ? "border-action ring-2 ring-action" : "border-line hover:border-action"}`}
                    >
                      <span className="relative block aspect-[4/3] w-full overflow-hidden">
                        <img src={image} alt={alt} loading="lazy" width={960} height={720}
                          className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
                        <span className={`absolute right-4 top-4 grid h-8 w-8 place-items-center border-2 border-canvas shadow-sm ${home ? "rounded-lg" : "rounded-full"} ${active ? "bg-action text-primary-foreground" : "bg-canvas/70"}`}>
                          {active && <Check className="h-5 w-5" aria-hidden="true" />}
                        </span>
                      </span>
                      <span className="block p-5 sm:p-6">
                        <span className="block font-heading text-2xl text-ink">{label}</span>
                        <span className="mt-2 block text-base leading-relaxed text-ink-2">{detail}</span>
                      </span>
                      {!home && <span className="mt-auto inline-flex items-center gap-2 px-5 pb-5 font-semibold text-action sm:px-6">Try this shade <ArrowRight className="h-4 w-4" /></span>}
                    </button>
                  </Fragment>
                );
              })}
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-line pt-6">
              <p className="text-base text-ink-2" aria-live="polite">
                {selected.length ? <>Selected · <strong>{selected.join(", ")}</strong></> : "You can also describe your own project below."}
              </p>
              <QuoteLink href="#quote" className="pill-action gap-2 bg-action text-primary-foreground hover:bg-ink">
                Get a quote <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </QuoteLink>
            </div>
          </Section>

          <Section tone="dark">
            <h2 className="text-primary-foreground">{page.stepsTitle}</h2>
            <ol className="mt-10 grid gap-8 md:grid-cols-3">
              {page.steps.map(({ title, body }, i) => (
                <li key={title} className="border-t border-primary-foreground/30 pt-5">
                  <span aria-hidden="true" className="num text-xl text-electric-soft">0{i + 1}</span>
                  <h3 className="mt-3 text-2xl text-primary-foreground">{title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-primary-foreground/80">{body}</p>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="quote">
            <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
              <div className="min-w-0">
                <SectionHeading eyebrow="Custom pricing" title={page.quoteTitle} intro={page.quoteHelp} />
                {!home && (
                  <Link className="mt-5 flex items-center gap-2 font-semibold text-action hover:underline" to="/paint-protection-film#pricing">
                    Compare clear PPF packages <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
              <div className="min-w-0">{children}</div>
            </div>
          </Section>
          <ServiceFAQ title={name + " questions"} faqs={page.faqs} />
        </main>
        <Footer />
      </div>
    </PageTransition>
  );
}
