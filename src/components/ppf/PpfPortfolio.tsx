import { useState } from "react";
import { ChevronRight, Folder, Play } from "lucide-react";
import { Section, SectionHeading, cardClass } from "@/components/site/Section";
import Lightbox from "@/components/site/Lightbox";
import { PPF_PORTFOLIO, type PortfolioItem, type PortfolioProject } from "@/data/ppf-portfolio";

const SECTION_ID = "portfolio";
const grid = "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4";
const tile = `${cardClass} group block w-full overflow-hidden text-left transition-colors hover:border-ink focus-visible:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric`;

const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

const summary = (p: PortfolioProject) => {
  const photos = p.items.filter((i) => i.kind === "photo").length;
  const clips = p.items.length - photos;
  return [photos && count(photos, "photo", "photos"), clips && count(clips, "clip", "clips")].filter(Boolean).join(" · ");
};

/** A short silent clip: shows its poster until tapped, then plays in place. */
const ClipTile = ({ item, label }: { item: PortfolioItem; label: string }) => {
  const [playing, setPlaying] = useState(false);
  return (
    <div className={`${cardClass} overflow-hidden`}>
      <div className="relative aspect-[3/4] bg-charcoal">
        {playing ? (
          <video
            src={item.src}
            poster={item.thumb}
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            controls
            aria-label={label}
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group block h-full w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-electric"
            aria-label={`Play clip: ${label}`}
          >
            <img src={item.thumb} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-charcoal/70 text-primary-foreground transition-transform group-hover:scale-110">
                <Play className="h-5 w-5 translate-x-px" aria-hidden />
              </span>
            </span>
          </button>
        )}
      </div>
      <p className="p-3 text-sm font-semibold leading-snug text-ink">{item.title}</p>
    </div>
  );
};

/**
 * PPF portfolio: square make tiles -> that make's project folders -> the project's
 * photos (open in the shared Lightbox) and clips (play in place).
 */
const PpfPortfolio = () => {
  const [makeId, setMakeId] = useState<string | null>(null);
  const [projectId, setProjectId] = useState<string | null>(null);
  const [viewer, setViewer] = useState<number | null>(null);

  const make = PPF_PORTFOLIO.find((m) => m.id === makeId) ?? null;
  const project = make?.projects.find((p) => p.id === projectId) ?? null;
  const photos = project ? project.items.filter((i) => i.kind === "photo") : [];

  const go = (m: string | null, p: string | null) => {
    setMakeId(m);
    setProjectId(p);
    setViewer(null);
    document.getElementById(SECTION_ID)?.scrollIntoView({ block: "start" });
  };

  const crumb = "text-sm font-semibold text-electric hover:underline hover:underline-offset-4";

  return (
    <Section id={SECTION_ID}>
      <SectionHeading
        eyebrow="Portfolio"
        title="Recent film installs"
        intro="Pick a make, then a project, to see the finished edges up close."
      />

      {make && (
        <nav aria-label="Portfolio" className="mb-6 flex flex-wrap items-center gap-2">
          <button type="button" className={crumb} onClick={() => go(null, null)}>
            All makes
          </button>
          <ChevronRight className="h-4 w-4 text-muted-ink" aria-hidden />
          {project ? (
            <button type="button" className={crumb} onClick={() => go(make.id, null)}>
              {make.name}
            </button>
          ) : (
            <span className="text-sm font-semibold text-ink">{make.name}</span>
          )}
          {project && (
            <>
              <ChevronRight className="h-4 w-4 text-muted-ink" aria-hidden />
              <span className="text-sm font-semibold text-ink">
                {project.title}, {project.coverage}
              </span>
            </>
          )}
        </nav>
      )}

      {!make && (
        <ul className={grid}>
          {PPF_PORTFOLIO.map((m) => (
            <li key={m.id}>
              <button
                type="button"
                onClick={() => go(m.id, null)}
                className={`${tile} flex aspect-square flex-col items-center justify-center gap-3 p-5 text-center`}
              >
                <span
                  aria-hidden
                  className="h-16 w-16 bg-ink transition-colors group-hover:bg-electric sm:h-20 sm:w-20"
                  style={{
                    maskImage: `url("${m.logo}")`,
                    WebkitMaskImage: `url("${m.logo}")`,
                    maskSize: "contain",
                    WebkitMaskSize: "contain",
                    maskRepeat: "no-repeat",
                    WebkitMaskRepeat: "no-repeat",
                    maskPosition: "center",
                    WebkitMaskPosition: "center",
                  }}
                />
                <span className="font-heading text-lg font-semibold text-ink">{m.name}</span>
                <span className="text-sm text-muted-ink">{count(m.projects.length, "project", "projects")}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {make && !project && (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {make.projects.map((p) => (
            <li key={p.id}>
              <button type="button" onClick={() => go(make.id, p.id)} className={tile}>
                <span className="block aspect-[4/3] overflow-hidden bg-tint">
                  <img
                    src={p.cover}
                    alt={`${make.name} ${p.title} with ${p.coverage}`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </span>
                <span className="grid grid-cols-4 gap-px bg-line">
                  {p.items.slice(1, 5).map((it) => (
                    <span key={it.src} className="block aspect-square overflow-hidden bg-tint">
                      <img src={it.thumb} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                    </span>
                  ))}
                </span>
                <span className="flex items-start gap-3 p-4">
                  <Folder className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden />
                  <span>
                    <span className="block font-heading text-lg font-semibold text-ink">
                      {make.name} {p.title}
                    </span>
                    <span className="mt-1 block text-sm text-muted-ink">
                      {p.coverage} · {summary(p)}
                    </span>
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {make && project && (
        <ul className={grid}>
          {project.items.map((it) => {
            const label = `${make.name} ${project.title}: ${it.title}`;
            return (
              <li key={it.src}>
                {it.kind === "clip" ? (
                  <ClipTile item={it} label={label} />
                ) : (
                  <button type="button" onClick={() => setViewer(photos.indexOf(it))} className={tile}>
                    <span className="block aspect-[3/4] overflow-hidden bg-tint">
                      <img
                        src={it.thumb}
                        alt={label}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </span>
                    <span className="block p-3 text-sm font-semibold leading-snug text-ink">{it.title}</span>
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      )}

      {make && project && (
        <Lightbox
          items={photos.map((it) => ({
            src: it.src,
            alt: `${make.name} ${project.title}: ${it.title}`,
            caption: `${make.name} ${project.title}`,
            detail: it.title,
          }))}
          index={viewer}
          onIndex={setViewer}
          label={`${make.name} ${project.title} photos`}
        />
      )}
    </Section>
  );
};

export default PpfPortfolio;
