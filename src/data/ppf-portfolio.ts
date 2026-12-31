/**
 * Paint protection film portfolio: /paint-protection-film/portfolio (all projects, filtered
 * by make) and /paint-protection-film/portfolio/<slug> (one project's photos and clips).
 * Add a project by dropping its files in src/assets/portfolio/ppf/<slug>/ and listing them
 * here. The folder name is the project's URL slug; scripts/prerender.mjs reads the folder
 * names, so a new project gets its own static page and sitemap entry without more wiring.
 *
 * Make marks in src/assets/makes come from the Simple Icons set (CC0). They are the
 * manufacturers' trademarks and are used only to label the make of the vehicle.
 */
import bmwLogo from "@/assets/makes/bmw.svg";
import lamborghiniLogo from "@/assets/makes/lamborghini.svg";
import landRoverLogo from "@/assets/makes/landrover.svg";
import porscheLogo from "@/assets/makes/porsche.svg";
import { CAR_PPF } from "@/data/pricing";

const files = import.meta.glob<string>("/src/assets/portfolio/ppf/**/*.{webp,mp4}", {
  eager: true,
  import: "default",
  query: "?url",
});
const file = (path: string) => files[`/src/assets/portfolio/ppf/${path}`];

export type PortfolioItem = {
  kind: "photo" | "clip";
  title: string;
  /** Small image for the grid (the poster frame for a clip). */
  thumb: string;
  /** Full-size photo, or the clip itself. */
  src: string;
};

export type PortfolioProject = {
  id: string;
  /** URL slug and asset folder name, e.g. "bmw-x5". */
  slug: string;
  /** Package id in CAR_PPF, for linking the coverage to its price card. */
  coverageId?: (typeof CAR_PPF)[number]["id"];
  /** Model name, shown after the make. */
  title: string;
  /** Coverage level, named from pricing.ts. */
  coverage: string;
  cover: string;
  items: PortfolioItem[];
};

export type PortfolioMake = {
  id: string;
  name: string;
  /** Make mark; the make's initials are shown when there is none on file. */
  logo?: string;
  projects: PortfolioProject[];
};

const photo = (dir: string, name: string, title: string): PortfolioItem => ({
  kind: "photo",
  title,
  thumb: file(`${dir}/${name}-thumb.webp`),
  src: file(`${dir}/${name}.webp`),
});

const clip = (dir: string, name: string, title: string): PortfolioItem => ({
  kind: "clip",
  title,
  thumb: file(`${dir}/${name}-poster.webp`),
  src: file(`${dir}/${name}.mp4`),
});

const coverage = (id: (typeof CAR_PPF)[number]["id"]) =>
  `${CAR_PPF.find((p) => p.id === id)?.name ?? ""} PPF`.trim();

const X5 = "bmw-x5";
const URUS = "lamborghini-urus";
const DEFENDER = "land-rover-defender";
const RANGE = "land-rover-range-rover";
const MACAN = "porsche-macan";

export const PPF_PORTFOLIO: PortfolioMake[] = [
  {
    id: "bmw",
    name: "BMW",
    logo: bmwLogo,
    projects: [
      {
        id: "x5",
        slug: X5,
        title: "X5",
        coverageId: "partial-front",
        coverage: coverage("partial-front"),
        cover: file(`${X5}/x5-01.webp`),
        items: [
          photo(X5, "x5-01", "Front end after install"),
          photo(X5, "x5-04", "Headlight and bumper"),
          photo(X5, "x5-03", "Headlight and fender"),
          photo(X5, "x5-02", "Kidney grille and roundel"),
          photo(X5, "x5-06", "Hood"),
          photo(X5, "x5-05", "Hood edge at the headlight"),
          clip(X5, "x5-clip-grille-install", "Fitting film between the grilles"),
          photo(X5, "x5-still-grille-film", "Film going on at the grille"),
          clip(X5, "x5-clip-hood-edges", "Hood edges"),
          photo(X5, "x5-still-hood-gloss", "Hood finish"),
          clip(X5, "x5-clip-wrapped-corner", "Wrapped hood corner"),
          clip(X5, "x5-clip-headlight-fender", "Headlight and fender edge"),
          photo(X5, "x5-still-headlight", "Headlight edge"),
          photo(X5, "x5-still-fender-edge", "Fender edge at the marker light"),
          clip(X5, "x5-clip-mirror-cap", "Mirror cap"),
          photo(X5, "x5-still-mirror-cap", "Mirror cap finish"),
        ],
      },
    ],
  },
  {
    id: "lamborghini",
    name: "Lamborghini",
    logo: lamborghiniLogo,
    projects: [
      {
        id: "urus",
        slug: URUS,
        title: "Urus",
        coverageId: "full-vehicle",
        coverage: coverage("full-vehicle"),
        cover: file(`${URUS}/urus-07.webp`),
        items: [
          photo(URUS, "urus-07", "Front end"),
          photo(URUS, "urus-06", "Headlight and hood"),
          photo(URUS, "urus-01", "Front fender"),
          photo(URUS, "urus-03", "Side vent"),
          photo(URUS, "urus-08", "Vent detail"),
          photo(URUS, "urus-04", "Door handle"),
          photo(URUS, "urus-05", "Panel edge"),
          photo(URUS, "urus-02", "Lamborghini script"),
        ],
      },
    ],
  },
  {
    id: "land-rover",
    name: "Land Rover",
    logo: landRoverLogo,
    projects: [
      {
        id: "defender",
        slug: DEFENDER,
        title: "Defender",
        coverage: "Paint protection film",
        cover: file(`${DEFENDER}/defender-03.webp`),
        items: [
          photo(DEFENDER, "defender-03", "Front end"),
          photo(DEFENDER, "defender-01", "Front fender"),
          photo(DEFENDER, "defender-04", "Rear three-quarter"),
          photo(DEFENDER, "defender-02", "Film going on the door"),
          photo(DEFENDER, "defender-05", "Door after install"),
          clip(DEFENDER, "defender-clip-fender-gloss", "Front fender finish"),
          clip(DEFENDER, "defender-clip-door-gloss", "Door finish after install"),
          clip(DEFENDER, "defender-clip-rear-quarter", "Rear three-quarter"),
        ],
      },
      {
        id: "range-rover",
        slug: RANGE,
        title: "Range Rover",
        coverage: "Paint protection film",
        cover: file(`${RANGE}/range-rover-01.webp`),
        items: [
          photo(RANGE, "range-rover-01", "Front end"),
          photo(RANGE, "range-rover-02", "Front three-quarter"),
          photo(RANGE, "range-rover-03", "Rear three-quarter"),
          photo(RANGE, "range-rover-04", "Tailgate"),
          photo(RANGE, "range-rover-05", "Wheel and fender"),
        ],
      },
    ],
  },
  {
    id: "porsche",
    name: "Porsche",
    logo: porscheLogo,
    projects: [
      {
        id: "macan",
        slug: MACAN,
        title: "Macan",
        coverage: "Paint protection film",
        cover: file(`${MACAN}/macan-01.webp`),
        items: [photo(MACAN, "macan-01", "Front three-quarter"), photo(MACAN, "macan-02", "Front end")],
      },
    ],
  },
];

export const PPF_PORTFOLIO_PATH = "/paint-protection-film/portfolio";
export const projectPath = (slug: string) => `${PPF_PORTFOLIO_PATH}/${slug}`;

export type PortfolioEntry = { make: PortfolioMake; project: PortfolioProject };

/** Every project with its make, in display order. */
export const PPF_PROJECTS: PortfolioEntry[] = PPF_PORTFOLIO.flatMap((make) =>
  make.projects.map((project) => ({ make, project })),
);

export const findProject = (slug: string | undefined) => PPF_PROJECTS.find((e) => e.project.slug === slug) ?? null;

const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export const projectCounts = (p: PortfolioProject) => {
  const photos = p.items.filter((i) => i.kind === "photo").length;
  const clips = p.items.length - photos;
  return { photos, clips };
};

/** "11 photos · 5 clips" */
export const projectSummary = (p: PortfolioProject) => {
  const { photos, clips } = projectCounts(p);
  return [photos && count(photos, "photo", "photos"), clips && count(clips, "clip", "clips")].filter(Boolean).join(" · ");
};

export const projectCountLabel = (n: number) => count(n, "project", "projects");
