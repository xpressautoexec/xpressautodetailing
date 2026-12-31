import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, Expand } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import Navbar from "@/components/Navbar";
import AutoBreadcrumbs from "@/components/AutoBreadcrumbs";
import Footer from "@/components/Footer";
import ServicePageHero from "@/components/ServicePageHero";
import ClosingCTA from "@/components/site/ClosingCTA";
import Lightbox from "@/components/site/Lightbox";
import { Section, SectionHeading, textLink } from "@/components/site/Section";
import SEO from "@/components/SEO";
import { ClipTile, MakeMark, ProjectCard } from "@/components/ppf/PortfolioParts";
import { PPF_PORTFOLIO_PATH, PPF_PROJECTS, findProject, projectPath, projectSummary } from "@/data/ppf-portfolio";
import { CAR_PPF_FROM, money } from "@/data/pricing";

const PpfProject = () => {
  const { project: slug } = useParams();
  const entry = findProject(slug);
  const [viewer, setViewer] = useState<number | null>(null);

  if (!entry) return <Navigate to={PPF_PORTFOLIO_PATH} replace />;

  const { make, project } = entry;
  const name = `${make.name} ${project.title}`;
  const photos = project.items.filter((i) => i.kind === "photo");
  const clips = project.items.filter((i) => i.kind === "clip");
  const others = PPF_PROJECTS.filter((e) => e.project.slug !== project.slug);
  const path = projectPath(project.slug);

  return (
    <PageTransition>
      <div className="min-h-screen bg-canvas">
        <SEO
          title={`${name} ${project.coverage} | PPF Portfolio | Xpress`}
          description={`${name} with ${project.coverage}, installed at our Airdrie shop. ${projectSummary(project)} of the finished film up close.`}
          canonical={path}
          jsonLd={{
            "@context": "https://schema.org",
            "@type": "ImageGallery",
            name: `${name} paint protection film`,
            description: `${name} with ${project.coverage}, installed by Xpress Auto & RV Detailing.`,
            url: `https://xpressautodetail.ca${path}`,
          }}
        />
        <Navbar />
        <AutoBreadcrumbs currentLabel={name} />
        <ServicePageHero
          openings={false}
          eyebrow={
            <span className="inline-flex items-center gap-2.5">
              <MakeMark logo={make.logo} name={make.name} className="h-6 w-6" />
              {make.name} · PPF portfolio
            </span>
          }
          title={name}
          subtitle={`${project.coverage}, installed at our Airdrie shop. ${projectSummary(project)}.`}
          image={project.cover}
          imageAlt={`${name} with ${project.coverage}`}
          imagePosition="50% 40%"
          ctaType="call"
          bookHref={project.coverageId ? `/paint-protection-film#pkg-${project.coverageId}` : "/paint-protection-film#pricing"}
          bookLabel={project.coverageId ? `See ${project.coverage} pricing` : "See coverage and prices"}
        />

        <Section id="photos">
          <SectionHeading
            title="Photos"
            intro="Tap a photo to see it full size."
            action={
              <Link to={PPF_PORTFOLIO_PATH} className={`${textLink} inline-flex items-center gap-1.5 text-sm`}>
                <ArrowLeft className="h-4 w-4" aria-hidden />
                All projects
              </Link>
            }
          />
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {photos.map((it, i) => (
              <li key={it.src}>
                <button
                  type="button"
                  onClick={() => setViewer(i)}
                  aria-label={`View larger: ${name}, ${it.title}`}
                  className="group block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric"
                >
                  <span className="relative block aspect-[3/4] overflow-hidden rounded-card bg-line">
                    <img
                      src={it.thumb}
                      alt={`${name}: ${it.title}`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <span className="pointer-events-none absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-sm bg-surface/90 text-ink opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                      <Expand className="h-4 w-4" aria-hidden />
                    </span>
                  </span>
                  <span className="mt-3 block text-sm font-semibold leading-snug text-ink">{it.title}</span>
                </button>
              </li>
            ))}
          </ul>
          <Lightbox
            items={photos.map((it) => ({ src: it.src, alt: `${name}: ${it.title}`, caption: name, detail: it.title }))}
            index={viewer}
            onIndex={setViewer}
            label={`${name} photos`}
          />
        </Section>

        {clips.length > 0 && (
          <Section tone="dark" id="clips">
            <SectionHeading dark title="Clips" intro="Short clips from the install. Tap one to play it." />
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {clips.map((it) => (
                <li key={it.src}>
                  <ClipTile item={it} label={`${name}: ${it.title}`} />
                </li>
              ))}
            </ul>
          </Section>
        )}

        {others.length > 0 && (
          <Section tone="surface" id="more">
            <SectionHeading
              title="More projects"
              action={
                <Link to={PPF_PORTFOLIO_PATH} className={`${textLink} text-sm`}>
                  View the whole portfolio
                </Link>
              }
            />
            <ul className="grid gap-6 lg:grid-cols-2">
              {others.slice(0, 2).map((e) => (
                <li key={e.project.slug}>
                  <ProjectCard entry={e} />
                </li>
              ))}
            </ul>
          </Section>
        )}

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

export default PpfProject;
