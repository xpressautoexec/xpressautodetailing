import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { WORK_TRUCK_PHOTOS } from "@/data/photos";
import { Link } from "react-router-dom";
import {
  AUTO_PACKAGES,
  VEHICLE_SIZES,
  WORK_TRUCK_PACKAGE,
  PASS_MIN_DETAIL_DISCOUNT,
  PASS_MAX_DETAIL_DISCOUNT,
  money,
  bookingHref,
  memberPricesFor,
} from "@/data/pricing";
import { bookLinkProps, packageTrackProps } from "@/lib/bookLink";
import { MOBILE_FEE_NOTE } from "@/data/copy";
import { useSizeParam } from "@/hooks/useSizeParam";
import { useRecommendedPkg } from "@/hooks/useRecommendedPkg";
import { useSearchParams } from "react-router-dom";

interface Props {
  /** Dark section background — switches card colours. */
  dark?: boolean;
  /** Show only these package ids, in order. */
  only?: string[];
  heading?: string;
  intro?: string;
}

/** The auto packages, priced by vehicle size. Prices come from pricing.ts only. */
const AutoPackages = ({ dark = false, only, heading, intro }: Props) => {
  const [size, setSize] = useSizeParam();
  const recommended = useRecommendedPkg();
  const [searchParams] = useSearchParams();
  /**
   * Package ids showing their interior-only version. Interior only is the default (Omar, Dec 26 2026);
   * a package recommended by the finder opens on the version it recommended (`io=1` = interior only).
   */
  const [interior, setInterior] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      AUTO_PACKAGES.filter((p) => p.interiorOnly).map((p) => [
        p.id,
        recommended === p.id ? searchParams.get("io") === "1" : true,
      ]),
    ),
  );
  const all = only
    ? only.map((id) => AUTO_PACKAGES.find((p) => p.id === id)!).filter(Boolean)
    : AUTO_PACKAGES;
  // Packages without a price for this size (Upkeep for pickups) are hidden for that size.
  const packages = all.filter((p) => p.price[size] !== undefined);

  const text = dark ? "text-primary-foreground" : "text-ink";
  const sub = dark ? "text-primary-foreground/65" : "text-ink-2";
  const muted = dark ? "text-primary-foreground/50" : "text-muted-ink";

  return (
    <div>
      <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        {heading && (
          <div className="max-w-xl">
            <p className="eyebrow mb-3">Packages</p>
            <h2
              className={`font-heading text-4xl font-extrabold leading-[1.0] tracking-display sm:text-5xl ${text}`}
            >
              {heading}
            </h2>
            {intro && (
              <p className={`mt-4 text-[15px] leading-relaxed ${sub}`}>
                {intro}
              </p>
            )}
          </div>
        )}
        <div
          role="tablist"
          aria-label="Vehicle size"
          className={`flex w-full shrink-0 gap-1 rounded-md p-1 sm:w-fit ${dark ? "bg-primary-foreground/10" : "border border-line bg-surface"}`}
        >
          {VEHICLE_SIZES.map((v) => (
            <button
              key={v.id}
              role="tab"
              aria-selected={size === v.id}
              onClick={() => setSize(v.id)}
              className={`flex-1 rounded px-3 py-2 text-xs font-semibold transition-colors sm:flex-none sm:px-4 sm:text-sm ${
                size === v.id
                  ? "bg-electric text-primary-foreground"
                  : dark
                    ? "text-primary-foreground/70 hover:text-primary-foreground"
                    : "text-ink-2 hover:text-ink"
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>
      </div>

      {size === "truck" && (
        <Link
          to="/detailing#work-truck"
          className="group mb-6 grid overflow-hidden rounded-card border-2 border-electric bg-surface transition-shadow hover:shadow-[var(--shadow-card)] sm:grid-cols-[12rem_1fr_auto] sm:items-center"
        >
          <img
            src={WORK_TRUCK_PHOTOS.hero}
            alt="Fleet Ford F-150 work truck after a full detail"
            loading="lazy"
            className="h-40 w-full object-cover object-[50%_65%] sm:h-full"
          />
          <div className="p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-label text-electric">
              Work trucks and trades
            </p>
            <p className="mt-1 font-heading text-2xl font-bold leading-tight text-ink">
              Driving a work truck?
            </p>
            <p className="mt-1.5 text-[15px] leading-snug text-ink-2">
              Our Work Truck Package is built for crews in the field: mud, salt,
              sawdust and a cab that works every day. Flat pricing from{" "}
              {money(Math.min(...WORK_TRUCK_PACKAGE.tiers.map((t) => t.price)))}
              , and fleet rates for several trucks.
            </p>
          </div>
          <span className="mx-5 mb-5 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-action px-6 text-sm font-semibold text-primary-foreground transition-colors group-hover:bg-ink sm:mx-6 sm:mb-0">
            See work truck packages
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </Link>
      )}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {packages.map((p) => {
          const io =
            p.interiorOnly && interior[p.id] ? p.interiorOnly : undefined;
          const members = memberPricesFor(io ? { ...p, price: io.price } : p, size);
          const price = io ? io.price[size] : p.price[size];
          const includes = io ? io.includes : p.includes;
          const bookHref = p.memberOnly
            ? "/xpress-pass"
            : bookingHref(io ? `auto:${p.id}:interior` : `auto:${p.id}`, io ? io.book[size] : p.book[size], { source: "auto-packages", size })!;
          return (
            <article
              key={p.id}
              id={`pkg-${p.id}`}
              {...packageTrackProps(io ? `${p.id}-interior` : p.id, io ? io.name : p.name, price)}
              className={`relative flex h-full scroll-mt-28 flex-col overflow-hidden rounded-card border p-6 ${
                recommended === p.id ? "ring-2 ring-electric ring-offset-2 ring-offset-canvas" : ""
              } ${
                p.popular || recommended === p.id
                  ? "border-electric"
                  : dark
                    ? "border-primary-foreground/15"
                    : "border-line"
              } ${dark ? "bg-primary-foreground/[0.04]" : "bg-surface"}`}
            >
              {(p.popular || recommended === p.id) && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-electric"
                />
              )}
              <p
                className={`h-4 text-xs font-medium ${p.popular || recommended === p.id ? "text-electric" : muted}`}
              >
                {recommended === p.id
                  ? "Recommended for you"
                  : io
                    ? p.name
                    : p.popular
                      ? "Most chosen"
                      : p.memberOnly
                        ? "Members only"
                        : ""}
              </p>
              <h3 className={`mt-1 font-heading text-2xl font-bold ${text}`}>
                {io ? io.name : p.name}
              </h3>
              {p.interiorOnly && (
                <div
                  role="group"
                  aria-label={`${p.name} options`}
                  className={`mt-3 flex gap-1 rounded-md p-1 ${dark ? "bg-primary-foreground/10" : "border border-line"}`}
                >
                  {[
                    { on: true, label: "Interior only" },
                    { on: false, label: "Full detail" },
                  ].map((o) => {
                    const active = !!interior[p.id] === o.on;
                    return (
                      <button
                        key={o.label}
                        type="button"
                        aria-pressed={active}
                        onClick={() =>
                          setInterior((s) => ({ ...s, [p.id]: o.on }))
                        }
                        className={`min-h-[36px] flex-1 rounded px-2 text-xs font-semibold transition-colors ${
                          active
                            ? "bg-electric text-primary-foreground"
                            : dark
                              ? "text-primary-foreground/70 hover:text-primary-foreground"
                              : "text-ink-2 hover:text-ink"
                        }`}
                      >
                        {o.label}
                      </button>
                    );
                  })}
                </div>
              )}
              {p.memberOnly ? (
                <>
                  <p
                    className={`mt-4 font-heading text-4xl font-semibold tracking-tight tabular-nums ${text}`}
                  >
                    {money(p.price[size] ?? 0)}
                  </p>
                  <p className={`mt-1 text-xs ${muted}`}>
                    Member price per visit · {p.duration}
                  </p>
                </>
              ) : (
                <>
                  <p
                    className={`mt-4 font-heading text-4xl font-semibold tracking-tight tabular-nums ${text}`}
                  >
                    {money(price ?? 0)}
                  </p>
                  <p className={`mt-1 text-xs ${muted}`}>
                    {io
                      ? "Interior only · "
                      : members !== undefined
                        ? "Regular price · "
                        : ""}
                    {io ? io.duration : p.duration}
                  </p>
                  {members !== undefined && (
                    <div
                      className={`mt-4 flex items-center justify-between gap-3 rounded-md border px-3 py-2.5 ${
                        dark ? "border-electric/40" : "border-electric/30"
                      }`}
                    >
                      <span className="text-xs font-semibold uppercase tracking-wide text-electric">
                        Members
                        <span
                          className={`ml-1.5 font-medium normal-case tracking-normal ${muted}`}
                        >
                          Silver {money(members.silver)}
                        </span>
                      </span>
                      <span className="text-right">
                        <span className={`block text-[11px] font-medium ${muted}`}>Gold</span>
                        <span className="font-heading text-xl font-semibold tabular-nums text-electric">{money(members.gold)}</span>
                      </span>
                    </div>
                  )}
                </>
              )}
              <p className={`mt-4 text-sm leading-relaxed ${sub}`}>
                {io ? io.tagline : p.tagline}
              </p>

              <ul className="mt-5 flex-1 space-y-2">
                {includes.map((f) => (
                  <li key={f} className={`flex gap-2 text-sm ${sub}`}>
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-electric"
                      aria-hidden="true"
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                {...(p.memberOnly ? { href: bookHref } : bookLinkProps(bookHref, "popup"))}
                className={`mt-6 inline-flex min-h-[44px] items-center justify-center rounded-md px-5 text-sm font-semibold transition-colors ${
                  p.popular
                    ? "bg-electric text-primary-foreground hover:bg-electric-2"
                    : dark
                      ? "border border-primary-foreground/25 text-primary-foreground hover:border-primary-foreground/60"
                      : "border border-ink/20 text-ink hover:border-ink"
                }`}
              >
                {p.memberOnly ? "See the Xpress Pass" : "Book online"}
              </a>
            </article>
          );
        })}
      </div>
      <div
        className={`mt-6 flex flex-col gap-4 rounded-card border p-5 sm:flex-row sm:items-center sm:justify-between ${
          dark ? "border-electric/40" : "border-electric/30"
        }`}
      >
        <p className={`text-sm leading-relaxed ${sub}`}>
          <span className={`font-semibold ${text}`}>
            Xpress Pass members save {PASS_MIN_DETAIL_DISCOUNT}–{PASS_MAX_DETAIL_DISCOUNT}% on every detail
          </span>{" "}
          and add-on, get included details every season, and never pay the mobile fee.
        </p>
        <Link
          to="/xpress-pass"
          className={`inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-md border px-5 text-sm font-semibold transition-colors ${
            dark
              ? "border-primary-foreground/25 text-primary-foreground hover:border-primary-foreground/60"
              : "border-ink/20 text-ink hover:border-ink"
          }`}
        >
          See the Xpress Pass
        </Link>
      </div>
      <p className={`mt-4 text-xs ${muted}`}>{MOBILE_FEE_NOTE}</p>
      <p className={`mt-6 text-sm ${sub}`}>
        Not sure which package fits?{" "}
        <Link
          to="/contact"
          className="font-semibold text-electric hover:underline hover:underline-offset-4"
        >
          Ask us a question
        </Link>
      </p>
    </div>
  );
};

export default AutoPackages;
