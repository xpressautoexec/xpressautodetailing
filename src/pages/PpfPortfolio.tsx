import { useState } from "react";
import PageTransition from "@/components/PageTransition";
import Navbar from "@/components/Navbar";
import AutoBreadcrumbs from "@/components/AutoBreadcrumbs";
import Footer from "@/components/Footer";
import ServicePageHero from "@/components/ServicePageHero";
import GoogleReviewBadge from "@/components/GoogleReviewBadge";
import ClosingCTA from "@/components/site/ClosingCTA";
import { Section, SectionHeading } from "@/components/site/Section";
import SEO from "@/components/SEO";
import { MakeMark, ProjectCard } from "@/components/ppf/PortfolioParts";
import { PPF_PORTFOLIO, PPF_PORTFOLIO_PATH, PPF_PROJECTS, projectCountLabel } from "@/data/ppf-portfolio";
import { CAR_PPF_FROM, money } from "@/data/pricing";
import heroImg from "@/assets/portfolio/ppf/bmw-x5/x5-04.webp";

const tileBase =
  "flex aspect-square w-[104px] shrink-0 flex-col items-center justify-center gap-2 rounded-card border p-2 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric sm:w-36";
const tileOn = "border-ink bg-ink text-primary-foreground";
const tileOff = "border-line bg-surface text-ink hover:border-ink";

const PpfPortfolio = () => {
  const [makeId, setMakeId] = useState<string | null>(null);
  const make = PPF_PORTFOLIO.find((m) => m.id === makeId) ?? null;
  const shown = make ? PPF_PROJECTS.filter((e) => e.make.id === make.id) : PPF_PROJECTS;

  return (
    <PageTransition>
      <div className="min-h-screen bg-canvas">
        <SEO
          title="PPF Portfolio Calgary | Paint Protection Film Installs | Xpress"
          description="Photos and clips of paint protection film installs from our Airdrie shop, sorted by make and project. See the edges, corners and badges up close."
          canonical={PPF_PORTFOLIO_PATH}
          jsonLd={{
            "@context": "https://schema.org",
            "@type": "ImageGallery",
            name: "Xpress Auto & RV Detailing paint protection film portfolio",
            description: "Paint protection film installs by Xpress Auto & RV Detailing, sorted by make and project.",
            url: `https://xpressautodetail.ca${PPF_PORTFOLIO_PATH}`,
          }}
        />
        <Navbar />
        <AutoBreadcrumbs />
        <ServicePageHero
          openings={false}
          eyebrow="Paint protection film"
          title="PPF portfolio"
          subtitle="Film installs from our Airdrie shop, sorted by make and project. Every photo and clip is a customer vehicle."
          image={heroImg}
          imageAlt="Black BMW X5 front end with paint protection film on the bumper and headlights"
          imagePosition="50% 38%"
          ctaType="call"
          bookHref="/paint-protection-film#pricing"
          bookLabel={`See coverage and prices, from ${money(CAR_PPF_FROM)}`}
        />

        <Section id="projects">
          <SectionHeading title="Browse by make" intro="Pick a make to see its projects, then open a project for the photos and clips." />

          <ul className="no-scrollbar -mx-1 mb-10 flex gap-3 overflow-x-auto px-1 pb-1" aria-label="Filter projects by make">
            <li>
              <button type="button" onClick={() => setMakeId(null)} aria-pressed={!make} className={`${tileBase} ${make ? tileOff : tileOn}`}>
                <span className="num text-3xl leading-none">{PPF_PROJECTS.length}</span>
                <span className="font-heading text-sm font-semibold sm:text-base">All makes</span>
              </button>
            </li>
            {PPF_PORTFOLIO.map((m) => {
              const on = make?.id === m.id;
              return (
                <li key={m.id}>
                  <button type="button" onClick={() => setMakeId(m.id)} aria-pressed={on} className={`${tileBase} ${on ? tileOn : tileOff}`}>
                    <MakeMark logo={m.logo} name={m.name} className="h-10 w-10 sm:h-12 sm:w-12" />
                    <span className="font-heading text-sm font-semibold leading-tight sm:text-base">{m.name}</span>
                    <span className={`text-xs ${on ? "text-primary-foreground/70" : "text-muted-ink"}`}>{projectCountLabel(m.projects.length)}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <ul className="grid gap-6 lg:grid-cols-2">
            {shown.map((e) => (
              <li key={e.project.slug}>
                <ProjectCard entry={e} />
              </li>
            ))}
          </ul>
        </Section>

        <GoogleReviewBadge />
        <ClosingCTA
          title="Protect yours next"
          body={`Paint protection film from ${money(CAR_PPF_FROM)}, cut for your vehicle and installed at our Airdrie shop.`}
          mode="quote"
          quoteHref="/paint-protection-film#pricing"
          quoteLabel="See coverage and prices"
        />
        <Footer />
      </div>
    </PageTransition>
  );
};

export default PpfPortfolio;
