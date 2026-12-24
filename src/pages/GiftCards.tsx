import { ArrowRight, Check, Gift, Mail, CalendarCheck, Phone, Star, Plus } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import Navbar from "@/components/Navbar";
import AutoBreadcrumbs from "@/components/AutoBreadcrumbs";
import Footer from "@/components/Footer";
import ServiceFAQ from "@/components/ServiceFAQ";
import SEO from "@/components/SEO";
import { Section, SectionHeading } from "@/components/site/Section";
import {
  AUTO_PACKAGES,
  FIELDD_GIFT_URL,
  FIVE_STAR_REVIEWS,
  GIFT_CARD_BONUS,
  GIFT_CARD_TIERS,
  HUB_GIFT_URL,
  giftCardBonusFor,
  money,
} from "@/data/pricing";
import { GIFT_CARD_BONUS_COPY, GIFT_CARD_PAGE_COPY as C, NAP } from "@/data/copy";
import { useGiftCardBonus } from "@/hooks/useGiftCardBonus";
import mittsWave from "@/assets/mitts-wave.webp";
import mittsPoint from "@/assets/mitts-point.webp";

const minCard = Math.min(...GIFT_CARD_TIERS);
const bonusMin = GIFT_CARD_BONUS.tiers[0]?.min ?? Infinity;
const bonusValue = GIFT_CARD_BONUS.tiers[0]?.bonus ?? 0;
/** The preset shown on the hero card: the first one that earns the bonus, else the largest. */
const heroAmount = GIFT_CARD_TIERS.find((t) => t >= bonusMin) ?? GIFT_CARD_TIERS[GIFT_CARD_TIERS.length - 1];

/** The biggest detailing package a card covers outright at the sedan price. */
const coveredBy = (amount: number) =>
  [...AUTO_PACKAGES].filter((p) => p.price.sedan <= amount).sort((a, b) => b.price.sedan - a.price.sedan)[0];

const STEP_ICONS = [Gift, Mail, CalendarCheck];
const TRUST_ICONS = [Star, Mail, Check];

const faqs = [
  {
    q: "How is the gift card delivered?",
    a: "Digitally, by email, as soon as you check out. You can send it to yourself to print or forward, or straight to the recipient.",
  },
  {
    q: "What can it be used for?",
    a: "Any service we offer: car detailing packages, add-ons, ceramic coating, RV and marine work and windshield film. If the service costs more than the card, they pay the difference.",
  },
  {
    q: "Does it expire?",
    a: "No. Dollar-value gift cards in Alberta can't carry an expiry date, and there are no fees to use them.",
  },
  {
    q: "Can I buy a custom amount or several cards for a team?",
    a: `Yes. For custom amounts or corporate gifts, call or text ${NAP.phone} or email ${NAP.email}.`,
  },
];

const pillPrimary =
  "inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-action px-8 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary";
const pillGhost =
  "inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-primary-foreground/25 px-7 text-[15px] font-semibold text-primary-foreground transition-colors hover:border-primary-foreground/70";

/** Blue Xpress gift card. `size` scales type for the small cards in the amount grid. */
const CardFace = ({
  amount,
  size = "lg",
  badge,
  className = "",
}: {
  amount: number;
  size?: "lg" | "sm";
  badge?: string;
  className?: string;
}) => (
  <div className={`gift-card-face ${className}`} aria-hidden="true">
    <div className={`absolute inset-0 flex flex-col justify-between ${size === "lg" ? "p-6 sm:p-8" : "p-4 sm:p-5"}`}>
      <div className="flex items-start justify-between gap-3">
        <img src="/xpress-logo-white.png" alt="" width={500} height={206} className={size === "lg" ? "h-8 w-auto sm:h-10" : "h-5 w-auto sm:h-6"} />
        {badge ? (
          <span className="gift-card-chip">{badge}</span>
        ) : (
          <span className={`gift-card-label text-primary-foreground/70 ${size === "sm" ? "hidden sm:inline" : ""}`}>Gift card</span>
        )}
      </div>
      <p className={`gift-card-amount text-primary-foreground ${size === "lg" ? "text-5xl sm:text-6xl" : "text-2xl sm:text-4xl"}`}>{money(amount)}</p>
    </div>
  </div>
);

/** Light holiday bonus card. */
const BonusFace = ({ amount, size = "lg", className = "" }: { amount: number; size?: "lg" | "sm"; className?: string }) => (
  <div className={`gift-card-face is-bonus ${className}`} aria-hidden="true">
    <div className={`absolute inset-0 flex items-start justify-between ${size === "lg" ? "p-6 sm:p-8" : "p-4 sm:p-5"}`}>
      <div>
        <span className={`gift-card-label text-action ${size === "sm" ? "hidden sm:inline" : ""}`}>Holiday bonus</span>
        <p className={`gift-card-amount text-ink ${size === "lg" ? "mt-3 text-4xl sm:text-5xl" : "text-2xl sm:mt-3 sm:text-4xl"}`}>{money(amount)}</p>
      </div>
      <Gift className={`${size === "lg" ? "h-6 w-6" : "h-5 w-5"} text-action`} strokeWidth={1.4} />
    </div>
  </div>
);

const Hero = () => {
  const { active } = useGiftCardBonus();
  const showBonus = active && bonusValue > 0;
  return (
    <section className="gift-hero relative isolate overflow-hidden">
      <div className="shell grid items-center gap-14 py-16 sm:py-20 lg:min-h-[640px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10 lg:py-24">
        <div>
          <p className="eyebrow mb-5">{C.eyebrow}</p>
          <h1 className="llumar-hero-title">{C.title}</h1>
          <p className="mt-8 max-w-[34rem] text-lg leading-relaxed text-primary-foreground/75">{C.subtitle(money(minCard))}</p>
          {showBonus && (
            <a
              href="#holiday-bonus"
              className="mt-8 inline-flex items-center gap-3 rounded-full border border-primary/40 bg-primary/10 py-2 pl-2 pr-5 text-sm font-semibold text-primary-foreground transition-colors hover:border-primary"
            >
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary">
                <Gift className="h-3.5 w-3.5 text-primary-foreground" aria-hidden="true" />
              </span>
              {GIFT_CARD_BONUS_COPY.short(bonusValue, bonusMin)}
              <span className="hidden text-primary-foreground/50 sm:inline">· Ends Dec 24</span>
            </a>
          )}
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#buy" className={pillPrimary}>
              {C.buyLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={NAP.phoneHref} className={pillGhost}>
              <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
              Call {NAP.phone}
            </a>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-primary-foreground/10 pt-6">
            {C.trust(FIVE_STAR_REVIEWS).map((t, i) => {
              const Icon = TRUST_ICONS[i];
              return (
                <li key={t} className="flex items-center gap-2 text-sm text-primary-foreground/70">
                  <Icon className={`h-4 w-4 text-primary ${i === 0 ? "fill-current" : ""}`} aria-hidden="true" />
                  {t}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[540px] pb-12 lg:pb-0">
          <div className="gift-spotlight" aria-hidden="true" />
          {showBonus && <BonusFace amount={bonusValue} className="gift-float-slow absolute right-0 top-0 w-[70%] -translate-y-[6%] rotate-[7deg]" />}
          <div className={`gift-float relative w-[90%] ${showBonus ? "mt-[26%]" : ""}`}>
            <CardFace amount={heroAmount} className="-rotate-[3deg]" />
          </div>
          <div className="gift-mascot-floor absolute -bottom-6 right-0 z-10 w-[38%] max-w-[230px] sm:-right-4 lg:-bottom-14 lg:-right-10">
            <img src={mittsWave} alt="Mitts, the Xpress mascot, waving" width={280} height={340} className="gift-mascot h-auto w-full" />
          </div>
        </div>
      </div>
    </section>
  );
};

/** Holiday bonus offer as a simple sum. Renders client-side only, and only before the deadline. */
const HolidayBonus = () => {
  const { active } = useGiftCardBonus();
  if (!active || bonusValue <= 0) return null;
  const opClass = "mx-auto mt-8 flex h-9 w-9 md:h-11 md:w-11 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ink-2";
  return (
    <Section tone="surface" id="holiday-bonus">
      <SectionHeading eyebrow={GIFT_CARD_BONUS_COPY.eyebrow} title={GIFT_CARD_BONUS_COPY.title} intro={GIFT_CARD_BONUS_COPY.intro} />
      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-5">
        <figure>
          <figcaption className="gift-card-label mb-3 min-h-[2.6em] text-[10px] leading-snug text-ink-2 sm:mb-4 sm:min-h-0 sm:whitespace-nowrap sm:text-[11px]">{C.bonusYouBuy}</figcaption>
          <CardFace amount={bonusMin} size="sm" />
        </figure>
        <span className={opClass}>
          <Plus className="h-5 w-5" aria-hidden="true" />
        </span>
        <figure>
          <figcaption className="gift-card-label mb-3 min-h-[2.6em] text-[10px] leading-snug text-ink-2 sm:mb-4 sm:min-h-0 sm:whitespace-nowrap sm:text-[11px]">{C.bonusWeAdd}</figcaption>
          <BonusFace amount={bonusValue} size="sm" />
        </figure>
        <span className={`${opClass} hidden md:flex`}>
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="col-span-3 mt-6 flex h-full flex-col justify-center md:col-span-1 md:mt-0">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-action">
            <Mail className="h-5 w-5 text-primary-foreground" aria-hidden="true" />
          </span>
          <p className="mt-5 font-heading text-2xl font-semibold uppercase text-ink">{C.bonusToBuyer}</p>
          <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{C.bonusToBuyerBody(money(bonusValue))}</p>
        </div>
      </div>
      <div className="mt-12 max-w-3xl border-t border-line pt-6">
        <p className="text-sm leading-relaxed text-ink-2">{GIFT_CARD_BONUS_COPY.customNote}</p>
        <p className="mt-2 text-xs leading-relaxed text-muted-ink">{GIFT_CARD_BONUS_COPY.finePrint}</p>
      </div>
    </Section>
  );
};

const Amounts = () => {
  const { active } = useGiftCardBonus();
  return (
    <Section tone="surface">
      <SectionHeading title={C.amountsTitle} intro={C.amountsIntro} />
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
        {GIFT_CARD_TIERS.map((amount) => {
          const pkg = coveredBy(amount);
          const bonus = active ? giftCardBonusFor(amount) : 0;
          return (
            <a key={amount} href="#buy" className="gift-amount-tile group block">
              <CardFace amount={amount} size="sm" badge={bonus > 0 ? GIFT_CARD_BONUS_COPY.badge(bonus) : undefined} />
              <p className="mt-5 text-[15px] leading-relaxed text-ink-2">{pkg ? C.amountCovers(pkg.name) : C.amountToward}</p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-action">
                {C.buyLabel}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </a>
          );
        })}
      </div>
    </Section>
  );
};

const Steps = () => (
  <section className="gift-band section-y">
    <div className="shell">
      <SectionHeading dark title={C.stepsTitle} />
      <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
        {C.steps.map((s, i) => {
          const Icon = STEP_ICONS[i];
          return (
            <li key={s.title} className="border-t-2 border-primary pt-6">
              <div className="flex items-center gap-4">
                <span className="gift-card-amount text-sm text-primary">0{i + 1}</span>
                <Icon className="h-6 w-6 text-primary-foreground" strokeWidth={1.3} aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-heading text-2xl font-semibold uppercase text-primary-foreground">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-primary-foreground/70">{s.body}</p>
            </li>
          );
        })}
      </ol>
    </div>
  </section>
);

const Buy = () => (
  <Section id="buy">
    <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
      <div className="relative flex flex-col">
        <h2 className="section-heading heading-rule font-heading text-4xl font-bold leading-[1.02] tracking-display text-ink sm:text-5xl">
          {C.buyLabel}
        </h2>
        <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ink-2">
          {C.buyIntro} Preset amounts are {GIFT_CARD_TIERS.map((t) => money(t)).join(", ")}, or enter a custom amount.
        </p>
        <ul className="mt-8 grid gap-3">
          {C.perks.map((p) => (
            <li key={p} className="flex items-center gap-3 text-[15px] font-medium text-ink">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-action/10">
                <Check className="h-3.5 w-3.5 text-action" aria-hidden="true" />
              </span>
              {p}
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-md text-[15px] leading-relaxed text-ink-2">
          {C.teamNote}{" "}
          <a href={NAP.phoneHref} className="whitespace-nowrap font-semibold text-ink hover:text-electric">
            {NAP.phone}
          </a>
          .
        </p>
        <div className="gift-mascot-floor is-light relative mt-auto hidden w-[200px] self-end pt-12 lg:block">
          <img src={mittsPoint} alt="Mitts pointing to the gift card checkout" width={319} height={363} loading="lazy" className="gift-mascot h-auto w-full" />
        </div>
      </div>
      <iframe
        src={HUB_GIFT_URL ?? FIELDD_GIFT_URL}
        allow="payment"
        title="Buy an Xpress Auto & RV Detailing gift card"
        loading="lazy"
        className="block w-full rounded-card border border-line bg-surface shadow-[var(--shadow-card)]"
        style={{ height: "max(760px, 80vh)" }}
      />
    </div>
  </Section>
);

const GiftCards = () => (
  <PageTransition>
    <div className="min-h-screen bg-canvas">
      <SEO
        title="Detailing Gift Cards Calgary"
        description={`Mobile car detailing gift cards in Calgary from ${money(minCard)}. Delivered by email instantly and redeemable for any Xpress service.`}
        canonical="/gift-cards"
      />
      <Navbar />
      <AutoBreadcrumbs />
      <Hero />
      <HolidayBonus />
      <Buy />
      <Amounts />
      <Steps />
      <ServiceFAQ title="Gift card questions" faqs={faqs} />
      <Footer />
    </div>
  </PageTransition>
);

export default GiftCards;
