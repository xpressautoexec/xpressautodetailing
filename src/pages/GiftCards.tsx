import { ArrowRight, Check, Gift, Mail, CalendarCheck, Phone } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import Navbar from "@/components/Navbar";
import AutoBreadcrumbs from "@/components/AutoBreadcrumbs";
import Footer from "@/components/Footer";
import ServiceFAQ from "@/components/ServiceFAQ";
import SEO from "@/components/SEO";
import { Section, SectionHeading, cardClass } from "@/components/site/Section";
import { AUTO_PACKAGES, FIELDD_GIFT_URL, GIFT_CARD_BONUS, GIFT_CARD_TIERS, HUB_GIFT_URL, giftCardBonusFor, money } from "@/data/pricing";
import { GIFT_CARD_BONUS_COPY, GIFT_CARD_PAGE_COPY as C, NAP } from "@/data/copy";
import { useGiftCardBonus } from "@/hooks/useGiftCardBonus";
import mitts from "@/assets/mitts-wave.webp";

/** Mitts, the Xpress mascot, waving beside the card stack in the hero. */
const MITTS = mitts;

const minCard = Math.min(...GIFT_CARD_TIERS);
const bonusMin = GIFT_CARD_BONUS.tiers[0]?.min ?? Infinity;
const bonusValue = GIFT_CARD_BONUS.tiers[0]?.bonus ?? 0;

/** The biggest detailing package a card covers outright at the sedan price. */
const coveredBy = (amount: number) =>
  [...AUTO_PACKAGES].filter((p) => p.price.sedan <= amount).sort((a, b) => b.price.sedan - a.price.sedan)[0];

const STEP_ICONS = [Gift, Mail, CalendarCheck];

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

/** CSS gift card. `bonus` renders the light bonus card that peeks out behind the main one. */
const CardFace = ({ amount, bonus = false, className = "" }: { amount: number; bonus?: boolean; className?: string }) =>
  bonus ? (
    <div className={`gift-card-face is-bonus ${className}`} aria-hidden="true">
      <div className="absolute inset-0 flex items-start justify-between p-6 sm:p-8">
        <div>
          <span className="gift-card-label text-action">Holiday bonus</span>
          <p className="gift-card-amount mt-3 text-4xl text-ink sm:text-5xl">{money(amount)}</p>
        </div>
        <span className="gift-card-label text-ink/50">Bonus card</span>
      </div>
    </div>
  ) : (
    <div className={`gift-card-face ${className}`} aria-hidden="true">
      <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-8">
        <div className="flex items-start justify-between">
          <img src="/xpress-logo-white.png" alt="" width={500} height={206} className="h-8 w-auto sm:h-10" />
          <span className="gift-card-label text-primary-foreground/70">Gift card</span>
        </div>
        <p className="gift-card-amount text-5xl text-primary-foreground sm:text-6xl">{money(amount)}</p>
      </div>
    </div>
  );

const Hero = () => {
  const { active } = useGiftCardBonus();
  return (
    <section className="gift-hero relative isolate overflow-hidden">
      <div className="shell grid items-center gap-14 py-16 sm:py-20 lg:min-h-[620px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10 lg:py-24">
        <div>
          <p className="eyebrow mb-5">{C.eyebrow}</p>
          <h1 className="llumar-hero-title">{C.title}</h1>
          <p className="mt-8 max-w-[34rem] text-lg leading-relaxed text-primary-foreground/75">{C.subtitle(money(minCard))}</p>
          {active && bonusValue > 0 && (
            <a
              href="#holiday-bonus"
              className="mt-8 inline-flex items-center gap-3 rounded-full border border-primary/40 bg-primary/10 py-2 pl-2 pr-5 text-sm font-semibold text-primary-foreground transition-colors hover:border-primary"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary">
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
        </div>

        <div className="relative mx-auto mt-10 w-full max-w-[540px] pb-12 lg:mt-0 lg:pb-0">
          {active && bonusValue > 0 && (
            <CardFace amount={bonusValue} bonus className="absolute right-0 top-0 w-[70%] -translate-y-[6%] rotate-[7deg]" />
          )}
          <CardFace amount={GIFT_CARD_TIERS.find((t) => t >= bonusMin) ?? GIFT_CARD_TIERS[GIFT_CARD_TIERS.length - 1]} className="relative mt-[26%] w-[90%] -rotate-[3deg]" />
          <div className="gift-mascot-floor absolute -bottom-6 right-0 z-10 w-[38%] max-w-[230px] sm:-right-4 lg:-bottom-14 lg:-right-10">
            <img src={MITTS} alt="Mitts, the Xpress mascot, waving" width={280} height={340} className="gift-mascot h-auto w-full" />
          </div>
        </div>
      </div>
    </section>
  );
};

/** Holiday bonus offer. Renders client-side only, and only before the deadline. */
const HolidayBonus = () => {
  const { active } = useGiftCardBonus();
  if (!active) return null;
  return (
    <Section tone="surface" id="holiday-bonus">
      <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
        <div>
          <SectionHeading eyebrow={GIFT_CARD_BONUS_COPY.eyebrow} title={GIFT_CARD_BONUS_COPY.title} intro={GIFT_CARD_BONUS_COPY.intro} />
          <p className="-mt-4 max-w-2xl text-sm leading-relaxed text-ink-2">{GIFT_CARD_BONUS_COPY.customNote}</p>
          <p className="mt-3 max-w-2xl text-xs leading-relaxed text-muted-ink">{GIFT_CARD_BONUS_COPY.finePrint}</p>
        </div>
        <div className="grid gap-4">
          {GIFT_CARD_BONUS.tiers.map((t) => (
            <article key={t.min} className={`${cardClass} flex items-center justify-between gap-6 p-6 sm:p-8`}>
              <div>
                <p className="gift-card-label text-ink-2">{GIFT_CARD_BONUS_COPY.tierLabel(t.min)}</p>
                <p className="gift-card-amount mt-3 text-4xl text-ink">{GIFT_CARD_BONUS_COPY.bonusLabel(t.bonus)}</p>
              </div>
              <Gift className="h-10 w-10 shrink-0 text-action" strokeWidth={1.2} aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
};

const Amounts = () => {
  const { active } = useGiftCardBonus();
  return (
    <Section>
      <SectionHeading title={C.amountsTitle} intro={C.amountsIntro} />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {GIFT_CARD_TIERS.map((amount) => {
          const pkg = coveredBy(amount);
          const bonus = active ? giftCardBonusFor(amount) : 0;
          return (
            <a key={amount} href="#buy" className={`${cardClass} gift-amount-tile group relative flex flex-col p-6 sm:p-7`}>
              <div className="flex min-h-[24px] items-center justify-between gap-3">
                <p className="gift-card-label whitespace-nowrap text-ink-2">Gift card</p>
                {bonus > 0 && (
                  <span className="whitespace-nowrap rounded-full bg-action px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
                    {GIFT_CARD_BONUS_COPY.badge(bonus)}
                  </span>
                )}
              </div>
              <p className="gift-card-amount mt-4 text-5xl text-ink">{money(amount)}</p>
              <p className="mt-6 flex-1 text-sm leading-relaxed text-ink-2">
                {pkg ? C.amountCovers(pkg.name) : C.amountToward}
              </p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-action">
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
  <section className="why-band section-y">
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

      <Amounts />

      <Steps />

      <Section tone="surface" id="buy">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div>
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
              <a href={NAP.phoneHref} className="font-semibold text-ink hover:text-electric">
                {NAP.phone}
              </a>
              .
            </p>
          </div>
          <iframe
            src={HUB_GIFT_URL ?? FIELDD_GIFT_URL}
            allow="payment"
            title="Buy an Xpress Auto & RV Detailing gift card"
            loading="lazy"
            className={`${cardClass} block w-full`}
            style={{ height: "max(760px, 80vh)" }}
          />
        </div>
      </Section>

      <ServiceFAQ title="Gift card questions" faqs={faqs} />

      <Footer />
    </div>
  </PageTransition>
);

export default GiftCards;
