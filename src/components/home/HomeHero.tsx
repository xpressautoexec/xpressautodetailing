import { ArrowRight, Phone } from "lucide-react";
import QuoteLink, { TEL_HREF } from "@/components/site/QuoteLink";
import PrimaryCta from "@/components/site/PrimaryCta";
import { NAP } from "@/data/copy";
import heroImg from "@/assets/jobs/exterior-bmw-m340i-front-xpress-studio.webp";

/** LLumar "See LLumar in a new light" hero: giant stacked headline left, shaped photo right. */
const HomeHero = () => (
  <section className="relative isolate overflow-hidden bg-canvas">
    <div className="flex flex-col lg:grid lg:min-h-[720px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center">
      <div className="relative w-full pl-6 pt-4 lg:order-2 lg:h-full lg:py-12 lg:pl-0">
        <div className="slanted-photo relative aspect-[16/12] w-full bg-tint lg:aspect-auto lg:h-full lg:min-h-[620px]">
          <img
            src={heroImg}
            alt="Navy BMW M340i after a ceramic coating by Xpress in Calgary"
            {...{ fetchpriority: "high" }}
            className="absolute inset-0 h-full w-full object-cover object-[50%_60%]"
          />
        </div>
      </div>

      <div className="hero-copy flex flex-col justify-center pb-14 pt-10 sm:pb-20 lg:order-1 lg:py-20 lg:pr-12">
        <h1 className="llumar-hero-title">
          Detailing &amp;
          <br />
          protection
          <br />
          in Greater
          <br />
          Calgary
        </h1>
        <p className="mt-10 max-w-[32rem] text-lg leading-relaxed text-ink-2">
          Ceramic coating, SunTek® paint protection film, ExoShield windshield film and full detailing for cars, RVs and fleets. Book a bay at our heated Airdrie shop or have
          us come to you in Calgary, Airdrie and surrounding areas.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <PrimaryCta cta="home-hero" className="pill-action min-h-[56px] gap-2 rounded-full bg-action px-9 text-[15px] text-primary-foreground transition-colors hover:bg-ink">
            Find your package
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </PrimaryCta>
          <a
            href={TEL_HREF}
            className="pill-action min-h-[56px] gap-2 rounded-full border-2 border-ink/15 text-[15px] text-ink transition-colors hover:border-ink"
          >
            <Phone className="h-4 w-4 text-action" aria-hidden="true" />
            Call {NAP.phone}
          </a>
        </div>
        <p className="mt-5 text-sm text-ink-2">
          Not sure what you need?{" "}
          <QuoteLink className="inline-flex items-center gap-1 font-semibold text-ink underline decoration-line decoration-2 underline-offset-[6px] transition-colors hover:text-action hover:decoration-electric">
            Get a quote
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </QuoteLink>
        </p>
      </div>
    </div>
  </section>
);

export default HomeHero;
