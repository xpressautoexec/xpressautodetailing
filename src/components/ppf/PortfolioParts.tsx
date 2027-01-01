import { useEffect, useId, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";
import { Section, cardClass } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import {
  PPF_PORTFOLIO,
  PPF_PORTFOLIO_PATH,
  PPF_PROJECTS,
  projectCounts,
  projectPath,
  projectSummary,
  type PortfolioEntry,
  type PortfolioItem,
} from "@/data/ppf-portfolio";

/** A make's mark, tinted with the current text colour. */
export const MakeMark = ({ logo, name, className = "" }: { logo?: string; name: string; className?: string }) =>
  !logo ? (
    // No mark on file for this make yet: its initials stand in.
    <span aria-hidden className={`inline-flex shrink-0 items-center justify-center rounded-full border-2 border-current font-heading text-[11px] font-bold leading-none tracking-tight ${className}`}>
      {name
        .split(/\s+/)
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()}
    </span>
  ) : (
  <span
    aria-hidden
    className={`inline-block shrink-0 bg-current ${className}`}
    style={{
      maskImage: `url("${logo}")`,
      WebkitMaskImage: `url("${logo}")`,
      maskSize: "contain",
      WebkitMaskSize: "contain",
      maskRepeat: "no-repeat",
      WebkitMaskRepeat: "no-repeat",
      maskPosition: "center",
      WebkitMaskPosition: "center",
    }}
  />
  );

/** One project: three of its photos side by side, uncropped portrait, with the make, model and coverage. */
export const ProjectCard = ({ entry }: { entry: PortfolioEntry }) => {
  const { make, project } = entry;
  const name = `${make.name} ${project.title}`;
  const strip = project.items.filter((i) => i.kind === "photo").slice(0, 3);
  const { clips } = projectCounts(project);
  return (
    <Link
      to={projectPath(project.slug)}
      className={`${cardClass} group block overflow-hidden transition-colors hover:border-ink focus-visible:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric`}
    >
      <span className="relative grid gap-px bg-line" style={{ gridTemplateColumns: `repeat(${strip.length}, minmax(0, 1fr))` }}>
        {strip.map((it, i) => (
          <span key={it.src} className={`block overflow-hidden bg-tint ${strip.length === 2 ? "aspect-[9/8]" : "aspect-[3/4]"}`}>
            <img
              src={it.thumb}
              alt={i === 0 ? `${name} with ${project.coverage}` : ""}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </span>
        ))}
        {clips > 0 && (
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-charcoal/80 px-3 py-1 text-xs font-semibold text-primary-foreground">
            <Play className="h-3 w-3" aria-hidden />
            {clips} {clips === 1 ? "clip" : "clips"}
          </span>
        )}
      </span>
      <span className="flex items-center gap-4 p-5 sm:p-6">
        <MakeMark logo={make.logo} name={make.name} className="h-10 w-10 text-ink" />
        <span className="min-w-0 flex-1">
          <span className="block font-heading text-xl font-bold text-ink sm:text-2xl">{name}</span>
          <span className="mt-1 block text-sm text-ink-2">
            {project.coverage} · {projectSummary(project)}
          </span>
        </span>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/20 text-ink transition-colors group-hover:border-action group-hover:bg-action group-hover:text-primary-foreground">
          <ArrowRight className="h-4 w-4" aria-hidden />
        </span>
      </span>
    </Link>
  );
};

/** Fired when a clip starts, so every other clip on the page stops and drops back to its poster. */
const CLIP_PLAY_EVENT = "xp:ppf-clip-play";

/**
 * A short silent clip: shows its poster until tapped, then plays in place.
 * Only one clip plays at a time. Starting one unmounts the others' video elements,
 * so a page of clips never has several decoding and looping at once.
 */
export const ClipTile = ({ item, label }: { item: PortfolioItem; label: string }) => {
  const id = useId();
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const stopIfOther = (e: Event) => {
      if ((e as CustomEvent<string>).detail !== id) setPlaying(false);
    };
    window.addEventListener(CLIP_PLAY_EVENT, stopIfOther);
    return () => window.removeEventListener(CLIP_PLAY_EVENT, stopIfOther);
  }, [id]);
  const play = () => {
    window.dispatchEvent(new CustomEvent(CLIP_PLAY_EVENT, { detail: id }));
    setPlaying(true);
  };
  return (
    <figure>
      <div className="relative aspect-[9/16] overflow-hidden rounded-card bg-charcoal-2">
        {playing ? (
          <video
            src={item.src}
            poster={item.thumb}
            className="h-full w-full object-cover"
            preload="auto"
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
            onClick={play}
            className="group block h-full w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-electric"
            aria-label={`Play clip: ${label}`}
          >
            <img src={item.thumb} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-charcoal/70 text-primary-foreground transition-transform group-hover:scale-110">
                <Play className="h-5 w-5 translate-x-px" aria-hidden />
              </span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 text-sm font-semibold leading-snug text-primary-foreground">{item.title}</figcaption>
    </figure>
  );
};

const makeNames = PPF_PORTFOLIO.map((m) => m.name);
/** "BMW and Lamborghini", or the first three makes "and more" once the list grows. */
const MAKE_NAMES =
  makeNames.length > 3
    ? `${makeNames.slice(0, 3).join(", ")} and more`
    : makeNames.length > 1
      ? `${makeNames.slice(0, -1).join(", ")} and ${makeNames[makeNames.length - 1]}`
      : (makeNames[0] ?? "");
const TEASER_PHOTOS = PPF_PROJECTS.flatMap(({ make, project }) =>
  project.items
    .filter((i) => i.kind === "photo")
    .slice(0, 2)
    .map((item) => ({ item, slug: project.slug, name: `${make.name} ${project.title}` })),
).slice(0, 4);

/**
 * The button that leads to the PPF portfolio from other pages.
 * Default: a band with four project photos. `compact`: a single slim row for the top of a page.
 */
export const PortfolioTeaser = ({ compact = false, tone = "surface" }: { compact?: boolean; tone?: "canvas" | "surface" }) => {
  if (compact) {
    return (
      <div className="border-y border-line bg-tint">
        <div className="shell flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="flex shrink-0 -space-x-3">
              {TEASER_PHOTOS.slice(0, 3).map(({ item }) => (
                <img
                  key={item.src}
                  src={item.thumb}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-12 w-12 rounded-full border-2 border-canvas object-cover"
                />
              ))}
            </span>
            <p className="text-[15px] leading-snug text-ink-2">
              <span className="font-semibold text-ink">See the film on real cars.</span> {MAKE_NAMES} installs from our shop.
            </p>
          </div>
          <Button asChild variant="pillOutline" className="shrink-0 self-start sm:self-auto">
            <Link to={PPF_PORTFOLIO_PATH}>
              View the PPF portfolio
              <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
      </div>
    );
  }
  return (
    <Section tone={tone} id="portfolio">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div>
          <p className="eyebrow mb-3">PPF portfolio</p>
          <h2 className="section-heading heading-rule font-heading text-4xl font-bold leading-[1.02] tracking-display text-ink sm:text-5xl">
            See the film on real cars.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-2">
            Photos and clips from our film installs, sorted by make and project. Look at the edges, corners
            and badges up close before you choose a coverage.
          </p>
          <Button asChild variant="pill" className="mt-8">
            <Link to={PPF_PORTFOLIO_PATH}>
              View the PPF portfolio
              <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
        <ul className="grid grid-cols-4 gap-2 sm:gap-3">
          {TEASER_PHOTOS.map(({ item, slug, name }) => (
            <li key={item.src}>
              <Link
                to={projectPath(slug)}
                aria-label={`${name}: ${item.title}`}
                className="group block aspect-[3/4] overflow-hidden rounded-card bg-line focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric"
              >
                <img
                  src={item.thumb}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
};
