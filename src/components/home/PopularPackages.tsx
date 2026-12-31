import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import {
  AUTO_PACKAGES,
  CAR_PPF,
  CERAMIC_PACKAGES,
  CAR_PPF_FROM,
  GLOSS_PACKAGE,
  HEADLIGHT_RESTORATION,
  RV_BUNDLES,
  WINDSHIELD_PPF,
  bookingHref,
  money,
} from "@/data/pricing";
import { bookLinkProps, packageTrackProps, slugId } from "@/lib/bookLink";
import interiorPhoto from "@/assets/jobs/interior-bmw-red-front-seats.webp";
import polishPhoto from "@/assets/jobs/exterior-porsche-macan-front.webp";
import ceramicPhoto from "@/assets/jobs/hero-dquartz-water-beading.webp";
import ppfPhoto from "@/assets/jobs/ppf-defender-door-install.webp";
import windshieldPhoto from "@/assets/windshield-ppf-hero.jpg";
import headlightPhoto from "@/assets/jobs/ceramic-bmw-2-headlight.webp";
import rvRestorePhoto from "@/assets/jobs/rv-newmar-front-bay.webp";
import rvWashPhoto from "@/assets/jobs/rv-class-a-wash.webp";
import rvOxidationPhoto from "@/assets/gallery-rv-surveyor-front.jpg";

const pkg = (id: string) => AUTO_PACKAGES.find((p) => p.id === id)!;
const minOf = (xs: number[]) => Math.min(...xs);
const rv = (id: string) => RV_BUNDLES.find((b) => b.id === id)!;

type Card = {
  name: string;
  line: string;
  price: string;
  photo: string;
  pos?: string;
  href: string;
  /** Direct online booking when the price doesn't depend on vehicle size. */
  book?: string;
  badge?: string;
};

type Category = {
  id: string;
  label: string;
  /** Link to the full lineup for this category. */
  all: { label: string; href: string };
  cards: Card[];
};

const CATEGORIES: Category[] = [
  {
    id: "detailing",
    label: "Detailing",
    all: { label: "All detailing packages", href: "/detailing#packages" },
    cards: [
      {
        name: "Inside & Out",
        line: "Full interior shampoo at your driveway, with an exterior hand wash if you want it",
        price: `Interior only from ${money(pkg("refresh").interiorOnly!.price.sedan)}`,
        photo: interiorPhoto,
        href: "/detailing#packages",
      },
      {
        name: "Gloss Enhancement",
        line: "1-step polish plus a 1-year ceramic sealant",
        price: `From ${money(GLOSS_PACKAGE.price)}`,
        photo: polishPhoto,
        pos: "50% 40%",
        href: "/ceramic-coating#packages",
      },
      {
        name: "Headlight restoration",
        line: "Clear, UV-sealed lenses in about 45 minutes",
        price: `${money(HEADLIGHT_RESTORATION.standalone)} a pair`,
        photo: headlightPhoto,
        pos: "50% 50%",
        href: "/headlight-restoration",
        book: bookingHref("headlights", HEADLIGHT_RESTORATION.book, {
          source: "home-popular",
        })!,
      },
    ],
  },
  {
    id: "protection",
    label: "Paint protection",
    all: { label: "All coating packages", href: "/ceramic-coating#packages" },
    cards: [
      {
        name: "Ceramic coating",
        line: "CARPRO, Gyeon or 3M, with machine correction included",
        price: `From ${money(minOf(CERAMIC_PACKAGES.map((p) => p.price)))}`,
        photo: ceramicPhoto,
        pos: "50% 50%",
        href: "/ceramic-coating#packages",
      },
      {
        name: "Paint protection film",
        line: "The Vault, SunTek or STEK film, partial front to full coverage",
        price: `From ${money(CAR_PPF_FROM)}`,
        photo: ppfPhoto,
        pos: "50% 50%",
        href: "/paint-protection-film#pricing",
      },
      {
        name: "ExoShield windshield film",
        line: "Stops rock chips, keeps your windshield camera calibrated",
        price: `From ${money(minOf(WINDSHIELD_PPF.map((t) => t.price)))}`,
        photo: windshieldPhoto,
        href: "/windshield-ppf#pricing",
      },
    ],
  },
  {
    id: "rv",
    label: "RV & Trailer",
    all: { label: "All RV packages", href: "/rv-trailer#packages" },
    cards: [
      {
        name: "RV Wash & Seal",
        line: "Exterior wash and a ceramic sealant on the full unit",
        price: `${money(rv("washseal").price)}/ft`,
        photo: rvWashPhoto,
        pos: "50% 55%",
        href: "/rv-trailer#packages",
      },
      {
        name: "Oxidation removal",
        line: "Machine cut and polish for chalky gelcoat, roof included",
        price: `${money(rv("oxiseal").price)}/ft`,
        photo: rvOxidationPhoto,
        pos: "50% 30%",
        href: "/rv-trailer#packages",
      },
      {
        name: "Full gelcoat restoration",
        line: "Sand-down, polish and UV protection for heavy oxidation",
        price: `${money(rv("fullrestore").price)}/ft`,
        photo: rvRestorePhoto,
        pos: "50% 42%",
        href: "/rv-trailer#packages",
        badge: "Most booked",
      },
    ],
  },
];

const PackageCard = ({ c }: { c: Card }) => (
  <article
    {...packageTrackProps(slugId(c.name), c.name, c.price)}
    className="group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface transition-shadow hover:shadow-[var(--shadow-card)]"
  >
    <Link
      to={c.href}
      className="relative block aspect-[4/3] overflow-hidden bg-tint"
      tabIndex={-1}
      aria-hidden="true"
    >
      <img
        src={c.photo}
        alt=""
        loading="lazy"
        style={{ objectPosition: c.pos }}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
      />
      {c.badge && (
        <span className="absolute left-3 top-3 rounded-full bg-electric px-2.5 py-1 text-[11px] font-semibold uppercase tracking-label text-primary-foreground">
          {c.badge}
        </span>
      )}
    </Link>
    <div className="flex flex-1 flex-col p-5">
      <h3 className="font-heading text-xl font-bold leading-tight text-ink">
        <Link to={c.href} className="hover:text-electric">
          {c.name}
        </Link>
      </h3>
      <p className="mt-1.5 flex-1 text-sm leading-snug text-ink-2">{c.line}</p>
      <p className="num mt-4 text-2xl text-ink">{c.price}</p>
      {c.book ? (
        <a
          {...bookLinkProps(c.book, "popup")}
          className="mt-4 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-action px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-ink"
        >
          Book online
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      ) : (
        <Link
          to={c.href}
          className="mt-4 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border-2 border-ink/15 px-4 text-sm font-semibold text-ink transition-colors hover:border-ink"
        >
          See prices and book
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  </article>
);

/**
 * Homepage quick-pick, right under the hero: category buttons, three packages each.
 * Every panel is rendered (inactive ones are `hidden`) so prerendered HTML keeps all links.
 */
const PopularPackages = () => {
  const [active, setActive] = useState(CATEGORIES[0].id);

  return (
    <section className="section-y bg-canvas" aria-labelledby="popular-title">
      <div className="shell">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow mb-3">Packages and prices</p>
            <h2
              id="popular-title"
              className="font-heading text-4xl font-extrabold leading-[1.0] tracking-display text-ink sm:text-5xl"
            >
              Pick a service. See your price.
            </h2>
          </div>
          <p className="max-w-sm text-[15px] text-ink-2">
            Every package is priced by vehicle size and bookable online in under
            two minutes.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Service category"
            className="flex w-full gap-1 rounded-full border border-line bg-surface p-1 sm:w-fit"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                id={`popular-tab-${cat.id}`}
                aria-controls={`popular-panel-${cat.id}`}
                aria-selected={active === cat.id}
                onClick={() => setActive(cat.id)}
                className={`min-h-[40px] flex-1 whitespace-nowrap rounded-full px-3 text-xs font-semibold transition-colors sm:flex-none sm:px-5 sm:text-sm ${
                  active === cat.id
                    ? "bg-electric text-primary-foreground"
                    : "text-ink-2 hover:text-ink"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
          {CATEGORIES.map((cat) => (
            <div key={cat.id} hidden={active !== cat.id}>
              <Link
                to={cat.all.href}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-action hover:text-ink"
              >
                {cat.all.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </div>

      {CATEGORIES.map((cat) => (
        <div
          key={cat.id}
          role="tabpanel"
          id={`popular-panel-${cat.id}`}
          aria-labelledby={`popular-tab-${cat.id}`}
          hidden={active !== cat.id}
        >
          <ul className="shell mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-3 [&::-webkit-scrollbar]:hidden">
            {cat.cards.map((c) => (
              <li
                key={c.name}
                className="w-[78%] shrink-0 snap-start sm:w-auto"
              >
                <PackageCard c={c} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
};

export default PopularPackages;
