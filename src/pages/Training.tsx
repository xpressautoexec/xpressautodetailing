import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  CalendarDays,
  Check,
  Clock,
  MapPin,
  Package,
  Phone,
  UserRound,
  Wrench,
} from "lucide-react";
import PageTransition from "@/components/PageTransition";
import Navbar from "@/components/Navbar";
import AutoBreadcrumbs from "@/components/AutoBreadcrumbs";
import Footer from "@/components/Footer";
import ServicePageHero from "@/components/ServicePageHero";
import ServiceFAQ from "@/components/ServiceFAQ";
import SEO, { buildFAQJsonLd } from "@/components/SEO";
import { Section, SectionHeading, btnPrimary, btnSecondary, btnSecondaryDark, cardClass, textLink } from "@/components/site/Section";
import heroImg from "@/assets/jobs/hero-training-machine-polish.webp";
import fundamentalsImg from "@/assets/jobs/interior-bmw-red-front-seats.webp";
import correctionImg from "@/assets/jobs/hero-ceramic-machine-polish.webp";
import coatingImg from "@/assets/jobs/ceramic-rav4-finest-reserve-hood.webp";
import oneOnOneImg from "@/assets/jobs/ceramic-mini-machine-polish-hood.webp";
import shopImg from "@/assets/jobs/hero-paint-ceramics-xpress-studio.webp";
import ppfImg from "@/assets/jobs/ppf-defender-door-install.webp";
import { PHOTOS } from "@/data/photos";
import WorkShowcase from "@/components/site/WorkShowcase";
import { TRAINING, TRAINING_PRO, TRAINING_PROMO, TRAINING_TERMS, money, trainingBookUrl } from "@/data/pricing";
import { packageTrackProps } from "@/lib/bookLink";
import BookLink from "@/components/site/BookLink";
import { CERAMIC_CERTIFICATIONS, NAP, SHOP, TRAINING_CERTIFICATION } from "@/data/copy";
import QualityProducts from "@/components/site/QualityProducts";

type Course = (typeof TRAINING)[number];

const COURSE_IMAGES: Record<string, { src: string; alt: string }> = {
  "detailing-fundamentals": { src: fundamentalsImg, alt: "BMW red leather front seats after an interior detail" },
  "paint-correction": { src: correctionImg, alt: "Dual-action polisher working compound on black paint" },
  "correction-ceramic": { src: coatingImg, alt: "CARPRO coating box on a freshly coated hood in the shop" },
  "ppf-installation": { src: ppfImg, alt: "Paint protection film being installed on the door of a black Land Rover Defender" },
};

const [fundamentals, correction, correctionCeramic, ppf] = TRAINING;
const minPrice = Math.min(...TRAINING.map((c) => c.price));

const FACTS = [
  { icon: UserRound, title: "1 student, 1 instructor", body: "The whole day is your time on the tools." },
  { icon: Wrench, title: "Hands-on from hour one", body: "You do the work on real vehicles." },
  { icon: Package, title: "Everything supplied", body: "Professional tools and products included." },
  { icon: Award, title: "Certified on completion", body: `${TRAINING_CERTIFICATION}.` },
];

const PATHS = [
  {
    who: "Starting a detailing business",
    body: "You want a skill you can charge for. Start with the fundamentals, including pricing and startup basics, then add correction and coating when you are ready to sell higher-ticket work.",
    start: fundamentals,
    then: `${correctionCeramic.name}, then ${ppf.name}`,
  },
  {
    who: "Already detailing, ready to level up",
    body: "You can clean a car properly and want to add machine correction and ceramic coating to your menu, then paint protection film.",
    start: correctionCeramic,
    then: ppf.name,
  },
  {
    who: "Enthusiast who wants it done right",
    body: "You care about your own vehicles and want professional technique, product knowledge and the confidence to use a machine polisher without damaging paint.",
    start: fundamentals,
    then: correction.name,
  },
];

const STEPS = [
  { t: "Pick your course", b: `Choose the course that fits where you are now, or take ${TRAINING_PRO.name} and learn it all. Not sure? Call and we will point you to the right one.` },
  { t: "Book your date", b: `Book online and pick any open date. Full-day courses run 9 AM to 5 PM at our ${SHOP.city} shop.` },
  { t: "Work on real vehicles", b: "You run the tools yourself, with the instructor beside you correcting technique as you go." },
  { t: "Leave certified", b: `Every graduate receives the ${TRAINING_CERTIFICATION}, with a certificate you can show clients and employers.` },
];

const trainingFAQs = [
  {
    q: "Do I need any experience?",
    a: `No for ${fundamentals.name}, which is built for beginners. For the correction and coating courses we recommend some detailing experience or ${fundamentals.name} first.`,
  },
  {
    q: "What products and tools are provided?",
    a: `Everything. You train with the same professional tools and products we use on client vehicles, including ${CERAMIC_CERTIFICATIONS.join(", ")} coatings.`,
  },
  {
    q: "How many students per class?",
    a: "One. Every course is 1-on-1: just you and the instructor, so the whole day is your time on the machine with direct feedback.",
  },
  {
    q: "Where are the courses held?",
    a: `At our heated shop: ${SHOP.full}. Full-day courses run 9 AM to 5 PM.`,
  },
  {
    q: "What is the Pro Path?",
    a: `All three core courses, taken in order: ${TRAINING_PRO.courses.map((c) => c.name).join(", then ")}. ${TRAINING_PRO.duration} of 1-on-1 training for ${money(TRAINING_PRO.price)}, saving ${money(TRAINING_PRO.savings)} on the separate prices. Call or request your dates and we will schedule all three.`,
  },
  {
    q: "Do I get certified?",
    a: `Yes. Every graduate who completes the course earns the ${TRAINING_CERTIFICATION}, with a certificate you can show clients and employers.`,
  },
  {
    q: "How do I book?",
    a: `Book online and pick your date. For the two-day courses, you book Day 1 and Day 2 runs the next day; we confirm both by email. For ${ppf.name}, you book Day 1 and Days 2 and 3 run the following days. If none of the open dates work, request a different date and we will find one.`,
  },
  {
    q: "Can I change my date?",
    a: `Yes. You can move your date with ${TRAINING_TERMS.rescheduleDays} days' notice.`,
  },
  {
    q: "Is there a discount?",
    a: `Yes. ${correctionCeramic.name} is ${money(correctionCeramic.price)}, down from ${money(correctionCeramic.compareAt!)}. ${TRAINING_PRO.name} covers ${TRAINING_PRO.courses.map((c) => c.name).join(", ")} for ${money(TRAINING_PRO.price)}, down from ${money(TRAINING_PRO.compareAt)}. Booking a single course online? Enter ${TRAINING_PROMO.code} at checkout for ${TRAINING_PROMO.percent}% off, one use per student.`,
  },
];

const CourseCard = ({ c, index }: { c: Course; index: number }) => {
  const img = COURSE_IMAGES[c.id];
  return (
    <article {...packageTrackProps(`training-${c.id}`, c.name, c.price)} className={`${cardClass} flex flex-col overflow-hidden`}>
      <div className="relative">
        <img src={img.src} alt={img.alt} loading="lazy" className="aspect-[16/10] w-full object-cover" />
        <div className="absolute left-4 top-4 flex gap-2">
          <span className="rounded-full bg-canvas/95 px-3 py-1 text-xs font-semibold uppercase tracking-label text-ink">
            {c.level}
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="num text-sm text-electric">Course 0{index + 1}</p>
        <h3 className="mt-1 font-heading text-2xl font-bold leading-tight text-ink">{c.name}</h3>
        <div className="mt-4 border-y border-line py-4">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <p className="num text-4xl leading-none text-ink">{money(c.price)}</p>
            {c.compareAt && (
              <p className="text-sm text-muted-ink">
                <s>{money(c.compareAt)}</s>{" "}
                <span className="font-semibold text-electric">Save {money(c.compareAt - c.price)}</span>
              </p>
            )}
          </div>
          <div className="mt-3 space-y-1 text-sm text-ink-2">
            <p className="flex items-center gap-2">
              <Clock className="h-4 w-4 shrink-0 text-electric" aria-hidden="true" />
              {c.schedule}
            </p>
            <p className="flex items-center gap-2">
              <UserRound className="h-4 w-4 shrink-0 text-electric" aria-hidden="true" />
              1-on-1, hands-on
            </p>
          </div>
        </div>
        <p className="mt-4 text-[15px] leading-relaxed text-ink-2">{c.forWho}</p>
        <p className="mt-5 text-xs font-semibold uppercase tracking-label text-muted-ink">What you'll learn</p>
        <ul className="mt-3 flex-1 space-y-2">
          {c.includes.map((i) => (
            <li key={i} className="flex gap-2.5 text-sm text-ink-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-electric" aria-hidden="true" />
              {i}
            </li>
          ))}
        </ul>
        {"addOn" in c && c.addOn && (
          <p className="mt-5 text-sm text-ink-2">
            Optional: <span className="font-semibold text-ink">{c.addOn.name}</span> +{money(c.addOn.price)}
          </p>
        )}
        <p className="mt-5 flex items-center gap-2 rounded-md bg-tint px-3 py-2.5 text-sm font-medium text-ink">
          <Award className="h-4 w-4 shrink-0 text-electric" aria-hidden="true" />
          Includes the {TRAINING_CERTIFICATION}
        </p>
        {c.book ? (
          <BookLink href={trainingBookUrl(c)!} className={`${btnPrimary} mt-5 w-full`}>
            Book online
          </BookLink>
        ) : (
          <Link to={`/training/signup?course=${c.id}`} className={`${btnPrimary} mt-5 w-full`}>
            Reserve your seat
          </Link>
        )}
        {"page" in c && c.page && (
          <Link to={c.page} className={`${textLink} mt-4 inline-flex items-center justify-center gap-1.5 text-sm`}>
            View the full course
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        )}
      </div>
    </article>
  );
};

const Training = () => (
  <PageTransition>
    <div className="min-h-screen bg-canvas">
      <SEO
        title="Auto Detailing Training Calgary"
        description={`1-on-1, hands-on detailing, paint correction, ceramic coating and PPF courses at our Airdrie shop, serving Calgary. Certification included, from ${money(minPrice)}.`}
        canonical="/training"
        jsonLd={[buildFAQJsonLd(trainingFAQs)]}
      />
      <Navbar />
      <AutoBreadcrumbs />
      <ServicePageHero
        openings={false}
        eyebrow="1-on-1 · hands-on · certified"
        title="Detailing training"
        subtitle={`Learn detailing, paint correction, ceramic coating and PPF 1-on-1 from the crew that does the work every day. Real vehicles, professional products, and the instructor to yourself. Courses from ${money(minPrice)}.`}
        image={heroImg}
        imageAlt="Student machine polishing a MINI hood during a 1-on-1 course"
        ctaType="call"
        quoteHref="#courses"
        quoteLabel="Book online"
        bookHref="/training/signup"
        bookLabel="Need a different date? Request one"
      />

      {/* Fact strip */}
      <div className="border-b border-line bg-surface">
        <div className="shell py-8 sm:py-10">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-7 lg:grid-cols-4">
            {FACTS.map(({ icon: Icon, title, body }) => (
              <li key={title} className="flex gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-tint">
                  <Icon className="h-5 w-5 text-electric" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-heading text-base font-bold leading-snug text-ink">{title}</p>
                  <p className="mt-0.5 text-sm leading-snug text-ink-2">{body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Courses */}
      <Section id="courses">
        <SectionHeading
          eyebrow="Courses"
          title="Choose your course"
          intro="Four courses, each taught 1-on-1 at our shop. Prices include every tool and product used on the day, and every graduate leaves certified."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {TRAINING.map((c, i) => (
            <CourseCard key={c.id} c={c} index={i} />
          ))}
        </div>

        {/* Pro Path */}
        <div className="mt-5 grid overflow-hidden rounded-card bg-charcoal lg:grid-cols-[1fr_auto]">
          <div className="p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-label text-primary-foreground/60">Learn it all</p>
            <h3 className="mt-2 font-heading text-2xl font-bold leading-tight text-primary-foreground sm:text-3xl">
              {TRAINING_PRO.name}
            </h3>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-primary-foreground/70">
              Go from your first wash to installing film. Three courses taken in order, {TRAINING_PRO.duration} of 1-on-1
              training, one price.
            </p>
            <ol className="mt-6 grid gap-3 sm:grid-cols-3">
              {TRAINING_PRO.courses.map((c, i) => (
                <li key={c.id} className="border-t border-primary-foreground/15 pt-3">
                  <span className="num text-sm text-primary-foreground/50">0{i + 1}</span>
                  <p className="mt-1 font-semibold leading-snug text-primary-foreground">{c.name}</p>
                  <p className="mt-0.5 text-sm text-primary-foreground/60">
                    {c.duration} · {money(c.compareAt ?? c.price)}
                  </p>
                </li>
              ))}
            </ol>
          </div>
          <div className="flex flex-col justify-center gap-3 border-t border-primary-foreground/10 p-6 sm:p-8 lg:min-w-[320px] lg:border-l lg:border-t-0">
            <p className="text-sm text-primary-foreground/60">
              <s>{money(TRAINING_PRO.compareAt)}</s>{" "}
              <span className="font-semibold text-primary-foreground">Save {money(TRAINING_PRO.savings)}</span>
            </p>
            <p className="num text-5xl leading-none text-primary-foreground">{money(TRAINING_PRO.price)}</p>
            <Link to={`/training/signup?course=${TRAINING_PRO.id}`} className={`${btnPrimary} mt-2 w-full`}>
              Request your dates
            </Link>
            <a href={NAP.phoneHref} className={`${btnSecondaryDark} w-full`}>
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {NAP.phone}
            </a>
          </div>
        </div>

        <p className="mt-5 flex flex-col gap-1 rounded-card border border-electric bg-electric-soft px-5 py-4 text-[15px] text-ink sm:flex-row sm:items-center sm:justify-between">
          <span>
            Booking online? Use code <strong className="font-semibold tracking-wide">{TRAINING_PROMO.code}</strong> for{" "}
            {TRAINING_PROMO.percent}% off your course. One use per student.
          </span>
          <Link to="/training/signup" className={`${textLink} text-sm`}>
            None of the dates work? Request one
          </Link>
        </p>
      </Section>

      {/* Compare */}
      <Section tone="surface">
        <SectionHeading eyebrow="At a glance" title="Compare the courses" />
        <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          <table className="w-full min-w-[860px] border-collapse text-left text-[15px]">
            <thead>
              <tr className="border-b-2 border-ink">
                <th scope="col" className="w-[18%] py-4 pr-4 text-xs font-semibold uppercase tracking-label text-muted-ink">
                  <span className="sr-only">Detail</span>
                </th>
                {TRAINING.map((c) => (
                  <th key={c.id} scope="col" className="py-4 pr-4 font-heading text-lg font-bold text-ink">
                    {c.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-ink-2">
              {[
                { label: "Level", cell: (c: Course) => c.level },
                { label: "Length", cell: (c: Course) => c.schedule },
                { label: "Format", cell: () => "1-on-1, hands-on" },
                { label: "Before you start", cell: (c: Course) => c.prerequisite },
                { label: "Tools and products", cell: () => "Included" },
                { label: "Certification", cell: () => "Included" },
                {
                  label: "Price",
                  cell: (c: Course) => (
                    <span>
                      {c.compareAt && <s className="block text-sm text-muted-ink">{money(c.compareAt)}</s>}
                      <span className="num text-2xl text-ink">{money(c.price)}</span>
                    </span>
                  ),
                },
              ].map((row) => (
                <tr key={row.label} className="border-b border-line">
                  <th scope="row" className="py-4 pr-4 align-top text-sm font-semibold text-ink">
                    {row.label}
                  </th>
                  {TRAINING.map((c) => (
                    <td key={c.id} className="py-4 pr-4 align-top">
                      {row.cell(c)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* Where to start */}
      <Section>
        <SectionHeading
          eyebrow="Where to start"
          title="Find your starting point"
          intro="Most students fall into one of three groups. Here is where each one usually starts."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {PATHS.map((p) => (
            <article key={p.who} className="flex flex-col border-t-2 border-ink pt-6">
              <h3 className="font-heading text-xl font-bold leading-snug text-ink">{p.who}</h3>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-2">{p.body}</p>
              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex gap-3">
                  <dt className="w-14 shrink-0 font-semibold uppercase tracking-label text-electric">Start</dt>
                  <dd className="font-semibold text-ink">{p.start.name}</dd>
                </div>
                <div className="flex gap-3">
                  <dt className="w-14 shrink-0 font-semibold uppercase tracking-label text-muted-ink">Then</dt>
                  <dd className="text-ink-2">{p.then}</dd>
                </div>
              </dl>
              <BookLink href={trainingBookUrl(p.start)!} className={`${btnSecondary} mt-6`}>
                Book {p.start.name}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </BookLink>
            </article>
          ))}
        </div>
      </Section>

      {/* How it works */}
      <Section tone="surface">
        <div className="grid items-center gap-10 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div className="overflow-hidden rounded-[16px] bg-tint">
            <img
              src={oneOnOneImg}
              alt="Instructor guiding a student through machine polishing on a MINI in the shop"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <div>
            <SectionHeading
              eyebrow="How it works"
              title="Your hands on the machine"
              intro="There is no group to keep pace with and no watching from the back. You work on real vehicles with the instructor beside you the whole time."
            />
            <ol className="space-y-7">
              {STEPS.map((s, i) => (
                <li key={s.t} className="grid grid-cols-[3rem_1fr] gap-4">
                  <span className="num text-3xl leading-none text-electric">0{i + 1}</span>
                  <div className="border-b border-line pb-6">
                    <h3 className="font-heading text-xl font-bold text-ink">{s.t}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-ink-2">{s.b}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <WorkShowcase
        title="The work you'll learn"
        intro="Correction, coating and detailing on real customer vehicles, the same standard we teach."
        photos={[...PHOTOS.ceramic, ...PHOTOS.exterior.slice(0, 6), ...PHOTOS.interior.slice(0, 4)]}
      />

      <QualityProducts
        title="The products you train on"
        intro="The same professional lines our crews use on paid jobs, so what you learn carries straight into your own work."
      />

      {/* Where */}
      <Section>
        <div className="grid overflow-hidden rounded-card border border-line bg-surface lg:grid-cols-2">
          <img
            src={shopImg}
            alt="BMW in the Xpress shop bay under shop lighting"
            loading="lazy"
            className="aspect-[16/10] h-full w-full object-cover"
          />
          <div className="flex flex-col justify-center p-6 sm:p-10">
            <p className="eyebrow mb-3">Where you'll train</p>
            <h2 className="font-heading text-3xl font-bold leading-tight text-ink sm:text-4xl">Our {SHOP.city} shop</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-2">
              Courses run in our heated shop bay, under proper lighting, on the same setup we use for paid correction and
              coating work. A short drive up the QE2 from Calgary.
            </p>
            <ul className="mt-6 space-y-3 text-[15px] text-ink">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" />
                {SHOP.full}
              </li>
              <li className="flex gap-3">
                <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" />
                Full-day courses, 9 AM to 5 PM. Dates booked online.
              </li>
            </ul>
            <a href={SHOP.mapsUrl} target="_blank" rel="noopener noreferrer" className={`${textLink} mt-6 inline-flex items-center gap-1.5`}>
              Get directions
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </Section>

      <ServiceFAQ title="Training questions" faqs={trainingFAQs} />

      <Section tone="dark">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-heading text-4xl font-extrabold leading-[1.02] tracking-display text-primary-foreground sm:text-5xl">
              Book your course
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-primary-foreground/70">
              Pick a date online, or call {NAP.phone} and talk to the people who teach the course.
            </p>
            <Link
              to="/training/signup"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-foreground/80 underline decoration-primary-foreground/25 decoration-2 underline-offset-[6px] hover:text-primary-foreground hover:decoration-electric"
            >
              Request a different date
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="#courses" className={`${btnPrimary} min-h-[52px] px-7`}>
              Book online
            </a>
            <a href={NAP.phoneHref} className={`${btnSecondaryDark} min-h-[52px]`}>
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {NAP.phone}
            </a>
          </div>
        </div>
      </Section>

      <Footer />
    </div>
  </PageTransition>
);

export default Training;
