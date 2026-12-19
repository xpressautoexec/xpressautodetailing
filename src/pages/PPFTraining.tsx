import { Link } from "react-router-dom";
import { ArrowRight, Award, CalendarDays, Check, Clock, GraduationCap, MapPin, Package, Phone, UserRound } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import Navbar from "@/components/Navbar";
import AutoBreadcrumbs from "@/components/AutoBreadcrumbs";
import Footer from "@/components/Footer";
import ServicePageHero from "@/components/ServicePageHero";
import ServiceFAQ from "@/components/ServiceFAQ";
import SEO, { buildFAQJsonLd } from "@/components/SEO";
import { Section, SectionHeading, btnPrimary, btnSecondary, btnSecondaryDark, cardClass, textLink } from "@/components/site/Section";
import BookLink from "@/components/site/BookLink";
import heroImg from "@/assets/jobs/ppf-defender-door-install.webp";
import windshieldImg from "@/assets/jobs/windshield-rock-chip-training.webp";
import { HUB_COURSE_WINDSHIELD_OPTION, TRAINING, TRAINING_PRO, TRAINING_TERMS, money, trainingBookUrl } from "@/data/pricing";
import { NAP, SHOP, TRAINING_CERTIFICATION } from "@/data/copy";

const course = TRAINING.find((c) => c.id === "ppf-installation")!;
const addOn = course.addOn!;
const signupHref = `/training/signup?course=${course.id}`;
const PAGE = "/training/ppf-installation";

const FACTS = [
  { icon: Clock, title: course.duration, body: course.schedule },
  { icon: UserRound, title: "1-on-1", body: "One student, one instructor, hands-on all day." },
  { icon: GraduationCap, title: course.level, body: course.prerequisite },
  { icon: Award, title: "Certified", body: `${TRAINING_CERTIFICATION} on completion.` },
];

const DAYS = [
  {
    day: "Day 1",
    title: "Film, prep and patterns",
    topics: [
      "How PPF is built: TPU, adhesive and the self-healing topcoat",
      "SunTek film lines, gloss and matte finishes, and what voids a warranty",
      "Pre-install inspection and documenting existing chips",
      "Decon wash, clay, polish where needed and panel wipe",
      "Shop setup for clean installs: temperature, dust control and lighting",
      "DigiCut: finding patterns by year, make and model",
      "Edge-wrap settings and nesting patterns to save film",
      "Plotter blade and pressure setup, weeding and labelling a kit",
    ],
    handsOn: "Prep a hood and cut a full-front kit.",
  },
  {
    day: "Day 2",
    title: "Installation technique",
    topics: [
      "Mixing slip and tack solution",
      "Anchoring and glassing film",
      "Squeegee pressure and overlapping strokes",
      "When to stretch film and when to compress it",
      "The front bumper: relief cuts, sensors and tight curves",
      "Hood, fenders, headlights and mirror caps",
      "Wrapped edges and exposed edges",
      "Removing and refitting emblems safely",
      "Hand-trimming on the vehicle without touching paint",
    ],
    handsOn: "Install a full front on a training vehicle.",
  },
  {
    day: "Day 3",
    title: "Finish, fix and sell",
    topics: [
      "Fixing lift lines, fingers, bubbles and trapped contamination",
      "Post-heating and sealing edges",
      "Final inspection under lighting",
      "Cure time and the aftercare instructions you give clients",
      "Removing old film and adhesive",
      "Quoting PPF: coverage packages, film cost per job and labour hours",
      "The customer walkaround at handover",
    ],
    handsOn: "Run a partial-front job start to finish, then certification sign-off.",
  },
];

const ADDON_TOPICS = [
  "ExoShield GT3+ windshield film",
  "Glass cleaning and decontamination",
  "Heat-shrinking film to curved glass",
  "Working around ADAS cameras and sensors",
  "Trimming to the frit line",
  "Sizing film by vehicle",
];

const INCLUDED = [
  "All film, tools and materials used during the course",
  "1-on-1 instruction in our heated shop",
  `The ${TRAINING_CERTIFICATION}`,
  "Questions answered by phone after the course",
];

const faqs = [
  {
    q: "Do I need experience?",
    a: `Yes, some. This is an advanced course: you should be comfortable washing, decontaminating and prepping paint. Machine correction experience helps. New to detailing? Start with ${TRAINING[0].name}, or take ${TRAINING_PRO.name}.`,
  },
  {
    q: "What do I bring?",
    a: "Nothing but closed-toe shoes and clothes you can work in. Film, tools, the plotter and every product are supplied.",
  },
  {
    q: "Where is it held?",
    a: `At our heated shop: ${SHOP.full}.`,
  },
  {
    q: "When are classes?",
    a: `On demand. Courses are booked around your schedule and run 9 AM to 5 PM. Book Day 1 online; Days 2 and 3 run the following days and we confirm all dates with you.`,
  },
  {
    q: "Can I add the windshield module later?",
    a: `Yes. Add the ${addOn.name} when you book, or add it after your course for ${money(addOn.price)}.`,
  },
  {
    q: "Can I change my dates?",
    a: `Yes. You can move your dates with ${TRAINING_TERMS.rescheduleDays} days' notice. A card on file holds your seat; there is no deposit.`,
  },
  {
    q: "Do I get a certificate?",
    a: `Yes. Every graduate earns the ${TRAINING_CERTIFICATION}, with a certificate you can show clients and employers.`,
  },
];

const courseJsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "PPF Installation Course",
  description: `${course.schedule}, 1-on-1 paint protection film installation training at our ${SHOP.city} shop, serving Calgary. SunTek film, DigiCut plotter cutting, installation technique, fixes and quoting.`,
  url: `https://xpressautodetail.ca${PAGE}`,
  provider: { "@type": "Organization", name: NAP.name, sameAs: "https://xpressautodetail.ca" },
  offers: { "@type": "Offer", price: course.price, priceCurrency: "CAD", category: "Paid", availability: "https://schema.org/InStock" },
  hasCourseInstance: {
    "@type": "CourseInstance",
    courseMode: "onsite",
    location: { "@type": "Place", name: SHOP.name, address: SHOP.full },
  },
};

/** Hub course page with this course chosen; the second link also ticks the windshield module. */
const bookUrl = trainingBookUrl(course, { source: "training-ppf" });
const bookWithModuleUrl = trainingBookUrl(course, { source: "training-ppf", option: HUB_COURSE_WINDSHIELD_OPTION });

const ReserveCta = ({ className = "", label = bookUrl ? "Book online" : "Reserve your seat" }: { className?: string; label?: string }) =>
  bookUrl ? (
    <BookLink href={bookUrl} className={`${btnPrimary} ${className}`}>
      {label}
    </BookLink>
  ) : (
    <Link to={signupHref} className={`${btnPrimary} ${className}`}>
      {label}
    </Link>
  );

const PPFTraining = () => (
  <PageTransition>
    <div className="min-h-screen bg-canvas">
      <SEO
        title="PPF Installation Course in Calgary & Airdrie"
        description={`Learn paint protection film installation 1-on-1 over ${course.duration} at our Airdrie shop. SunTek film, DigiCut plotter cutting, installation, fixes and quoting. ${money(course.price)}, certification included.`}
        canonical={PAGE}
        jsonLd={[courseJsonLd, buildFAQJsonLd(faqs)]}
      />
      <Navbar />
      <AutoBreadcrumbs />
      <ServicePageHero
        openings={false}
        eyebrow="Advanced · 1-on-1 · certified"
        title="PPF Installation Course"
        subtitle={`${course.duration}, 1-on-1 and hands-on at our ${SHOP.city} shop. Learn to cut, install and sell paint protection film on real vehicles. ${money(course.price)}.`}
        image={heroImg}
        imageAlt="Paint protection film being installed on the door of a black Land Rover Defender"
        ctaType="call"
        quoteHref={bookUrl ? "#pricing" : signupHref}
        quoteLabel={bookUrl ? "Book online" : "Reserve your seat"}
        bookHref="#curriculum"
        bookLabel="See the curriculum"
      />

      {/* Quick facts */}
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

      {/* Who it's for */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <SectionHeading eyebrow="Who it's for" title="Built for detailers adding film" />
          <div className="space-y-5 text-[15px] leading-relaxed text-ink-2">
            <p>{course.forWho}</p>
            <p>
              It also suits shop owners bringing PPF in-house. You leave able to prep a vehicle, cut a kit on a plotter, install
              a full front, fix the common problems and quote the job with confidence.
            </p>
            <p>
              Before you start: {course.prerequisite.toLowerCase()}.{" "}
              <Link to="/training" className={textLink}>
                See all courses
              </Link>
            </p>
          </div>
        </div>
      </Section>

      {/* Curriculum */}
      <Section id="curriculum" tone="surface">
        <SectionHeading
          eyebrow="Curriculum"
          title="Three days, day by day"
          intro="Each day mixes short demos with long stretches of you doing the work, with the instructor beside you."
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {DAYS.map((d) => (
            <article key={d.day} className={`${cardClass} flex flex-col p-6 sm:p-7`}>
              <p className="num text-sm text-electric">{d.day}</p>
              <h3 className="mt-1 font-heading text-2xl font-bold leading-tight text-ink">{d.title}</h3>
              <ul className="mt-5 flex-1 space-y-2.5">
                {d.topics.map((t) => (
                  <li key={t} className="flex gap-2.5 text-sm text-ink-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-electric" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-md bg-tint px-3 py-2.5 text-sm text-ink">
                <span className="font-semibold">Hands-on: </span>
                {d.handsOn}
              </p>
            </article>
          ))}
        </div>
      </Section>

      {/* Add-on */}
      <Section>
        <div className="grid overflow-hidden rounded-card border border-line bg-surface lg:grid-cols-2">
          <img
            src={windshieldImg}
            alt="Rock chip in a customer windshield, the damage windshield film is installed to prevent"
            loading="lazy"
            className="aspect-[16/10] h-full w-full object-cover"
          />
          <div className="flex flex-col justify-center p-6 sm:p-10">
            <p className="eyebrow mb-3">Optional add-on</p>
            <h2 className="font-heading text-3xl font-bold leading-tight text-ink sm:text-4xl">{addOn.name}</h2>
            <p className="mt-3 flex flex-wrap items-baseline gap-x-3">
              <span className="num text-4xl leading-none text-ink">+{money(addOn.price)}</span>
              <span className="text-sm text-muted-ink">{addOn.schedule}</span>
            </p>
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {ADDON_TOPICS.map((t) => (
                <li key={t} className="flex gap-2.5 text-sm text-ink-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-electric" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
            {bookWithModuleUrl ? (
              <BookLink href={bookWithModuleUrl} className={`${btnSecondary} mt-7 self-start`}>
                Book with the windshield module
              </BookLink>
            ) : (
              <Link to={`${signupHref}&addon=${addOn.id}`} className={`${btnSecondary} mt-7 self-start`}>
                Reserve with the windshield module
              </Link>
            )}
            {bookWithModuleUrl && <p className="mt-2 text-sm text-muted-ink">You can add or remove it when you book.</p>}
          </div>
        </div>
      </Section>

      {/* Pricing + included */}
      <Section id="pricing" tone="surface">
        <SectionHeading eyebrow="Pricing" title="What it costs" />
        <div className="grid gap-5 lg:grid-cols-[1fr_1fr_1.1fr]">
          <div className={`${cardClass} flex flex-col p-6 sm:p-7`}>
            <p className="font-heading text-xl font-bold text-ink">{course.name}</p>
            <p className="mt-1 text-sm text-muted-ink">{course.schedule}</p>
            <p className="num mt-5 text-5xl leading-none text-ink">{money(course.price)}</p>
            <ReserveCta className="mt-6 w-full" />
          </div>
          <div className={`${cardClass} flex flex-col p-6 sm:p-7`}>
            <p className="font-heading text-xl font-bold text-ink">With the {addOn.name}</p>
            <p className="mt-1 text-sm text-muted-ink">
              {course.duration} plus 1 extra day
            </p>
            <p className="num mt-5 text-5xl leading-none text-ink">{money(course.price + addOn.price)}</p>
            {bookWithModuleUrl ? (
              <BookLink href={bookWithModuleUrl} className={`${btnSecondary} mt-6 w-full`}>
                Book with the windshield module
              </BookLink>
            ) : (
              <Link to={`${signupHref}&addon=${addOn.id}`} className={`${btnSecondary} mt-6 w-full`}>
                Reserve with the module
              </Link>
            )}
          </div>
          <div className="rounded-card bg-tint p-6 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-label text-muted-ink">Included</p>
            <ul className="mt-4 space-y-3">
              {INCLUDED.map((i) => (
                <li key={i} className="flex gap-2.5 text-sm text-ink">
                  <Package className="mt-0.5 h-4 w-4 shrink-0 text-electric" aria-hidden="true" />
                  {i}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-5 flex flex-col gap-1 rounded-card border border-electric bg-electric-soft px-5 py-4 text-[15px] text-ink sm:flex-row sm:items-center sm:justify-between">
          <span>Book online and pick your start date. Days 2 and 3 run the following days.</span>
          <Link to="/training#courses" className={`${textLink} text-sm`}>
            Learning it all? See {TRAINING_PRO.name}, {money(TRAINING_PRO.price)}
          </Link>
        </p>
      </Section>

      {/* Where */}
      <Section>
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow mb-3">Where you'll train</p>
            <h2 className="font-heading text-3xl font-bold leading-tight text-ink sm:text-4xl">Our {SHOP.city} shop</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-2">
              A heated, well-lit bay with the plotter and film on hand, the same setup we use for paid PPF installs.
            </p>
          </div>
          <ul className="space-y-3 text-[15px] text-ink">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" />
              {SHOP.full}
            </li>
            <li className="flex gap-3">
              <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" />
              Booked on demand, 9 AM to 5 PM each day
            </li>
            <li>
              <a href={SHOP.mapsUrl} target="_blank" rel="noopener noreferrer" className={`${textLink} inline-flex items-center gap-1.5`}>
                Get directions
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      </Section>

      <ServiceFAQ title="PPF course questions" faqs={faqs} />

      <Section tone="dark">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-heading text-4xl font-extrabold leading-[1.02] tracking-display text-primary-foreground sm:text-5xl">
              Reserve your seat
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-primary-foreground/70">
              Book Day 1 online and we confirm the rest of your dates. Or call {NAP.phone} and talk
              to the people who teach the course.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ReserveCta className="min-h-[52px] px-7" />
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

export default PPFTraining;
