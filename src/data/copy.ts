/**
 * Repeated site copy. Verified claims only.
 * Anything not in here that makes a claim about the business must be verified first.
 */

import { VAULT, money, PHONE, EMAIL, HOURS, FIVE_STAR_REVIEWS, SEASON_STATS, SERVICE_AREAS, MOBILE_FEE, XPRESS_PASS, PASS_TERM_MONTHS, PASS_EARLY_EXIT_FEE } from "./pricing";

/** Work truck package as shown at the top of /fleet: one truck, company or personal. */
export const WORK_TRUCK_FLEET_COPY = {
  eyebrow: "One truck at a time",
  intro: "For a single work truck, company or personal. Book it yourself and we come to your home or job site. No yard walk or account needed.",
  points: [
    "Single trucks welcome",
    "Company or personal truck",
    "We invoice your company, or you pay at the appointment",
  ],
  paymentFaq: {
    q: "My company pays for my truck detail. How does payment work?",
    a: "Whatever is easiest for them. We can invoice your company directly, or you pay at the appointment and get an itemized receipt for your expense claim.",
  },
  fleetEyebrow: "Five trucks or more",
};

export const GIFT_CARD_BONUS_COPY = {
  eyebrow: "Holiday bonus · Ends December 24",
  title: "Get a $50 bonus card",
  intro: "Buy a gift card of $250 or more by December 24 and we email you a separate $50 bonus card within 24 hours. Keep it for yourself or give it as a second gift.",
  tierLabel: (min: number) => `Buy $${min} or more`,
  bonusLabel: (bonus: number) => `$${bonus} bonus card`,
  customNote: "Choose the $250 or $500 card, or enter $250 or more as a custom amount at checkout.",
  /** Short line for the hero and the amount cards. */
  short: (bonus: number, min: number) => `Buy $${min} or more and get a $${bonus} bonus card for yourself`,
  badge: (bonus: number) => `+ $${bonus} for you`,
  finePrint: "One bonus card per gift card purchased between now and December 24, 2026 at 11:59 PM MT. The bonus card is sent to the buyer's email and is promotional: it can't be exchanged for cash.",
};

/** /gift-cards page copy. Amounts and prices come from pricing.ts. */
export const GIFT_CARD_PAGE_COPY = {
  eyebrow: "Xpress gift cards",
  title: "The gift of a clean car",
  subtitle: (min: string) =>
    `Any amount from ${min}, good for every service we offer in Calgary, Airdrie and the surrounding area. Delivered by email the moment you check out, and it never expires.`,
  buyLabel: "Buy a gift card",
  amountsTitle: "Choose an amount",
  amountsIntro:
    "Every card works on any service. Here is what each amount covers at sedan prices. SUVs, pickups and 3-row vehicles cost a little more, and any difference is paid at the appointment.",
  amountCovers: (name: string) => `Covers the ${name} package`,
  amountToward: "Toward any service or add-on",
  stepsTitle: "How it works",
  steps: [
    { title: "Pick an amount", body: "Choose a preset card or enter your own amount, then check out securely." },
    { title: "It arrives by email", body: "Send it straight to them, or to yourself to print, wrap or forward." },
    { title: "They book when it suits", body: "No expiry and no fees. They pick the service and the day." },
  ],
  buyIntro: "Pick an amount and check out. Your card is emailed the moment payment goes through.",
  perks: ["Delivered instantly by email", "Never expires, no fees", "Good for any Xpress service", "Mobile across Calgary and area"],
  teamNote: "Buying for a team or want a custom amount? Call or text",
  trust: (reviews: string) => [`${reviews} five-star Google reviews`, "Emailed instantly", "Never expires"],
  bonusYouBuy: "The gift card you give",
  bonusWeAdd: "The bonus card you keep",
  bonusToBuyer: "Emailed to you, the buyer",
  bonusToBuyerBody: (bonus: string) =>
    `Your ${bonus} bonus card goes to the email you check out with, within 24 hours. The gift card goes to your recipient as usual.`,
};

/** One-line mobile fee note. Shown small under every price list for mobile services. */
export const MOBILE_FEE_NOTE = `Mobile visits include a $${MOBILE_FEE} mobile service fee. No fee at our Airdrie shop, and Xpress Pass members never pay it.`;

// ---------- XPRESS PASS ----------
const tier = (id: "silver" | "gold") => XPRESS_PASS.find((t) => t.id === id)!;
export const PASS_COPY = {
  title: "The Xpress Pass",
  subtitle: `A ${PASS_TERM_MONTHS}-month detailing membership. Included details every season, member pricing on everything else, and priority booking. Billed monthly.`,
  items: {
    insideOut: "Inside & Out details",
    deepClean: "Deep Clean & Seal details",
    upkeep: "Upkeep maintenance visits",
    headlights: "Headlight restoration",
    headlightsUv: "Headlight restoration with 3-year UV protectant",
    glassCeramic: "Ceramic coating on all glass",
    engineBay: "Engine bay details",
  },
  tiers: {
    silver: {
      goal: "A clean car all year",
      goalBody: "One full Inside & Out detail every season, with member pricing whenever you want more.",
      perks: [
        `${tier("silver").detailDiscount}% off every other detail and add-on`,
        `Priority booking within ${tier("silver").bookingWindowHrs} hours`,
        `No $${MOBILE_FEE} mobile fee, ever`,
        "48-hour early access to every sale",
      ],
    },
    gold: {
      goal: "Showroom condition + protection",
      goalBody: "A Deep Clean & Seal every season, an Upkeep visit between each one, and protection for your headlights and glass.",
      perks: [
        `${tier("gold").detailDiscount}% off every other detail and add-on`,
        `${tier("gold").protectionDiscount}% off ceramic coating, PPF and ExoShield windshield film`,
        `Priority booking within ${tier("gold").bookingWindowHrs} hours`,
        `No $${MOBILE_FEE} mobile fee, ever`,
        "48-hour early access to every sale",
      ],
    },
  },
  terms: [
    { title: `${PASS_TERM_MONTHS}-month membership, billed monthly`, body: `Card on file. Your first month is charged at sign-up. After ${PASS_TERM_MONTHS} months it continues month to month; cancel with 30 days' written notice. Leaving early costs the regular price of the included visits and items you've used, less the membership fees you've paid, with a $${PASS_EARLY_EXIT_FEE} minimum, plus GST.` },
    { title: "Included visits run on your membership year", body: "Book them when it suits you, one per season works best. Unused included visits end with the membership year." },
    { title: "Winter visits", body: "From November to March, included details happen at our heated Airdrie shop, or mobile when the weather allows." },
    { title: "Add a second vehicle", body: `Put another vehicle on the same membership for $${tier("silver").secondVehicle}/month on Silver or $${tier("gold").secondVehicle}/month on Gold. It gets the full set of benefits.` },
  ],
} as const;

/** The ONLY four trust claims allowed in the trust bar. All verified true. */
export const TRUST_CLAIMS = [
  `${FIVE_STAR_REVIEWS} five-star Google reviews`,
  `${SEASON_STATS.rvs} RVs this season`,
  "Serving Calgary since 2024",
  "Our vans carry their own water",
];

/** "Calgary, Airdrie, Cochrane, Chestermere, Okotoks and Rocky View County" */
export const SERVICE_AREA_SENTENCE = `${SERVICE_AREAS.slice(0, -1).join(", ")} and ${SERVICE_AREAS[SERVICE_AREAS.length - 1]}`;

export const WATER_LINE =
  "Our vans carry their own water and power — storage lot, campground, dealership or driveway, we arrive ready to work.";

export const GUARANTEES = [
  "Free changes 24 hours ahead",
  "No payment until service",
  "Satisfaction guarantee",
];

/**
 * Commercial account terms. Mirrors what /fleet already states (rate in writing,
 * rotations outside business hours, per-unit or single invoicing, net terms set after the yard walk).
 */
export const FLEET_TERMS = [
  { title: "Per-unit rate in writing", body: "Set after a yard walk, with a proposed rotation schedule." },
  { title: "Off-hours rotations", body: "Early mornings, evenings or weekends, so units stay on the road." },
  { title: "Invoicing your way", body: "Per-unit invoices, or one invoice with a per-unit breakdown. Net terms are agreed after the yard walk." },
  { title: "Self-sufficient on site", body: "Our vans bring their own water and power to your yard or lot." },
];

/** Owner-confirmed coverage amount. Do not reword to "Fully Insured" (banned) or add WCB. */
export const COVERAGE = "$2M liability coverage";

export const CERAMIC_CERTIFICATIONS = ["CARPRO", "Gyeon", "3M"];

/** Paint protection film installed on car and RV PPF jobs. Windshield film uses WINDSHIELD_FILM_BRAND. */
export const FILM_BRAND = "SunTek";

/** Film named on the /lp ad pages, kept as-is so live ad copy matches the landing page. Update with the ads. */
export const LP_FILM_BRAND = "SunTek";

/** Pattern software that drives our film plotter. PPF is computer-cut, not hand-cut on the paint. */
export const FILM_CUT_SYSTEM = "DigiCut";

/** Film brand installed on windshield protection film jobs (/windshield-ppf). */
export const WINDSHIELD_FILM_BRAND = "ExoShield";

/**
 * Product lines shown in the "Products we use" section on service pages.
 * Keep each line to what the brand is and what we use it for — no performance claims.
 */
export const PRODUCT_LINES = {
  suntek: { name: "SunTek", role: "Paint protection film", body: "SunTek Reaction, Ultra, Ultra Matte and Ultra Defense PPF, fitted by our authorized installer team." },
  /** Hidden from the site for now; kept so it can be switched back on. */
  llumar: { name: "LLumar", role: "Paint protection film", body: "LLumar Valor, Platinum Gloss, Platinum Matte and Platinum Extra PPF, fitted by our authorized installer team." },
  carpro: { name: "CARPRO", role: "DQUARTZ ceramic coating", body: "Synthetic nano-diamond reinforced ceramic coating, installed by our authorized CARPRO team. Pricing is confirmed by quote." },
  /** Hidden from the site for now; kept so it can be switched back on. */
  gtechniq: {
    name: "Gtechniq",
    role: "Ceramic coatings and sealants",
    body: "Coatings and sealants for paint, glass and trim, applied after correction so the finish lasts.",
  },
  menzerna: {
    name: "Menzerna",
    role: "Compounds and polishes",
    body: "German-made cutting compounds and finishing polishes for paint correction on cars, trucks and boats.",
  },
  "3m": {
    name: "3M",
    role: "Gelcoat restoration",
    body: "3M abrasives and compounds for gelcoat restoration on RVs, boats and trailers.",
  },
  exoshield: {
    name: "ExoShield",
    role: "Windshield protection film",
    body: "Nanoceramic windshield protection film: GT3+ for cars and trucks, the thicker ULTRA for RVs and heavy-duty, backed by ExoShield's 3-year limited warranty.",
  },
} as const;

export type ProductLine = keyof typeof PRODUCT_LINES;

/** What every training graduate receives. */
export const TRAINING_CERTIFICATION = "Xpress Auto & RV Detailing certification";

export const NAP = {
  name: "Xpress Auto & RV Detailing",
  phone: PHONE,
  phoneHref: `tel:${PHONE.replace(/-/g, "")}`,
  email: EMAIL,
  emailHref: `mailto:${EMAIL}`,
  hours: HOURS,
  areas: SERVICE_AREAS,
};

/** Nav order is deliberate: the four service lines that drive quotes, then proof, then everything else. */
export const NAV_LINKS: { label: string; href: string; children?: { label: string; href: string }[] }[] = [
  { label: "Car Detailing", href: "/detailing" },
  {
    label: "Ceramic & PPF",
    href: "/ceramic-paint-correction",
    children: [
      { label: "Ceramic coating & paint correction", href: "/ceramic-paint-correction" },
      { label: "Paint protection film", href: "/paint-protection-film" },
    ],
  },
  {
    label: "RV & Trailer",
    href: "/rv-trailer",
    children: [
      { label: "RV & trailer detailing", href: "/rv-trailer" },
      { label: "RV paint protection film", href: "/rv-trailer/ppf" },
      { label: "RV rental fleet care", href: "/rv-trailer/rental-fleet" },
    ],
  },
  {
    label: "For Business",
    href: "/fleet",
    children: [
      { label: "Fleet Program", href: "/fleet" },
      { label: "Dealerships", href: "/fleet#dealerships" },
      { label: "RV Rental Fleets", href: "/rv-trailer/rental-fleet" },
      { label: "Lease Return Prep", href: "/lease-return" },
    ],
  },
  { label: "Training", href: "/training" },
  { label: "Reviews", href: "/reviews" },
  {
    label: "More",
    href: "",
    children: [
      { label: "Xpress Pass", href: "/xpress-pass" },
      { label: "Headlights", href: "/headlight-restoration" },
      { label: "Windshield Film", href: "/windshield-ppf" },
      { label: "Marine", href: "/marine" },
      { label: "Gallery", href: "/gallery" },
      { label: "Gift Cards", href: "/gift-cards" },
      { label: "Blog", href: "/blog" },
      { label: "Warranty & Care", href: "/warranty" },
    ],
  },
];

/** Heated shop in Airdrie. Drop-offs welcome; the vans still come to you everywhere else. */
export const SHOP = {
  name: "Xpress Airdrie shop",
  street: "529 Gateway Rd NE, Unit 2012",
  city: "Airdrie",
  region: "AB",
  postal: "T4B 0J6",
  full: "Unit 2012, 529 Gateway Rd NE, Airdrie, AB T4B 0J6",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=529+Gateway+Rd+NE+Unit+2012+Airdrie+AB+T4B+0J6",
  embedUrl: "https://maps.google.com/maps?q=529%20Gateway%20Rd%20NE%2C%20Airdrie%2C%20AB%20T4B%200J6&z=15&output=embed",
};

export const SERVICE_AREA_LINKS = [
  { label: "Calgary", href: "/calgary" },
  { label: "Airdrie", href: "/airdrie" },
  { label: "Cochrane", href: "/cochrane" },
  { label: "Chestermere", href: "/chestermere" },
];

export const FOOTER_SERVICES = [
  { label: "RV & trailer detailing", href: "/rv-trailer" },
  { label: "RV paint protection film", href: "/rv-trailer/ppf" },
  { label: "Paint protection film", href: "/paint-protection-film" },
  { label: "Windshield protection film", href: "/windshield-ppf" },
  { label: "RV rental fleet care", href: "/rv-trailer/rental-fleet" },
  { label: "Marine & pontoon", href: "/marine" },
  { label: "Car detailing", href: "/detailing" },
  { label: "Ceramic coating & paint correction", href: "/ceramic-paint-correction" },
  { label: "Headlight restoration", href: "/headlight-restoration" },
  { label: "Fleet & dealership", href: "/fleet" },
  { label: "Lease return prep", href: "/lease-return" },
  { label: "The Xpress Pass", href: "/xpress-pass" },
];

export const FOOTER_COMPANY = [
  { label: "Reviews & why Xpress", href: "/reviews" },
  { label: "Gallery", href: "/gallery" },
  { label: "Price comparison", href: "/calgary-detailing-price-comparison" },
  { label: "Warranty & care", href: "/warranty" },
  { label: "Gift cards", href: "/gift-cards" },
  { label: "Training", href: "/training" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "Cancellation policy", href: "/cancellation-policy" },
  { label: "Privacy policy", href: "/privacy-policy" },
];

/** How it works — used on the home page. */
export const HOW_IT_WORKS = [
  {
    title: "Book or request an assessment",
    body: "Pick a package online, or ask us to come look at it first — free, no obligation.",
  },
  {
    title: "We arrive with our own water and power",
    body: "No hose, no outlet, no problem. Our vans are fully self-sufficient.",
  },
  {
    title: "We work where your vehicle sits",
    body: "Driveway, storage lot, campground, marina or job site.",
  },
  {
    title: "You inspect before we leave",
    body: "Walk around it with us. If something isn't right, we fix it on the spot.",
  },
];

/**
 * Verbatim Google reviews (Xpress Auto & RV Detail, Google Maps), re-checked Nov 12, 2026.
 * NEVER invent or paraphrase a testimonial. Trim only with an ellipsis.
 * `name` is the reviewer's name exactly as Google shows it. `vehicle` only when the review itself names it.
 */
export interface Review {
  name: string;
  vehicle?: string;
  service: string;
  text: string;
}

/** Order matters: the first three show on the homepage, so lead with a mix of car, RV and named vehicles. */
export const REAL_REVIEWS: Review[] = [
  {
    name: "Claire Erasmus",
    vehicle: "Travel trailer",
    service: "Paint correction",
    text: "We are super impressed with the paint correction on our trailer. We didn’t expect for it to look as good as it does. It looks brand new. Omar and team were punctual, friendly and went above and beyond to make sure we had a great experience and we were happy with the final result. I would highly recommend them. 10/10",
  },
  {
    name: "Kate Little",
    vehicle: "2014 Jeep",
    service: "Complete detail",
    text: "These guys are great. … We had Youssef and Adam, both lovely and kind - and honestly could not be happier with their work. My 2014 jeep looks the way it did the day we drove it off the lot!! Thanks so much guys! We will recommend you to everyone we know!!!",
  },
  {
    name: "Teni Babatunde",
    vehicle: "Honda Civic",
    service: "Interior + exterior detail",
    text: "Omar did a great job of detailing my interior and exterior of my Honda civic. He offered a great price and was extremely professional throughout the entire service. Would definitely recommend Xpress Auto to any one that needs car detailing.",
  },
  {
    name: "IllumiYYC",
    vehicle: "Hummer EV",
    service: "Full detail + ceramic coating",
    text: "Had my Hummer EV in for a full detail and ceramic coating the results were insane. They brought out a mirror finish on such a big vehicle, and the ceramic makes it pop even more. Top-tier work and great customer service. Highly recommend.",
  },
  {
    name: "Sharon Adolph",
    vehicle: "SUV",
    service: "Interior detail",
    text: "The workers were very friendly and they cared about the outcome of the cleaning. They made an extra effort to remove splinters of wood imbedded in the fabric in the cargo area of my SUV. They stayed after dark to complete the job. I really appreciated their efforts and the how thoroughly they cleaned my vehicle. Thank you so much.",
  },
  {
    name: "Muhammad Ashhad",
    service: "Complete detail",
    text: "Best mobile detailing in Calgary ! I booked them for a complete detail and the results exceeded my expectations. The attention to detail is fantastic, and they made the whole process completely hassle-free. I will definitely be using them again.",
  },
  {
    name: "Kimberly Riczu",
    service: "Car detail",
    text: "Last minute this morning I decided to get my car detailed as I haven’t in 4 years. It was embarrassing how dirty my car was to begin with however there was no judgement from Omar and my expectations were exceeded. Thank you for the incredible work and detail you put into making my car cozy again !!! Will definitely be recommending to everyone I know.",
  },
];

/** Opens the Google review form (for asking customers to leave one). */
export const GOOGLE_WRITE_REVIEW_URL = "https://g.page/r/CQ5ISLUTohBKEBM/review";
/** Opens the list of Xpress Auto & RV Detail reviews on Google. */
export const GOOGLE_REVIEWS_URL = "https://share.google/2MMngu3EuRPVNRLFP";


export const ASSESS_DISCLAIMER =
  "No obligation. We'll tell you what it actually needs — including if that's less than you thought.";

export const ASSESS_SUCCESS =
  "Got it. We'll call you within one business day to lock in a time.";


// ---------- CANCELLATION & RESCHEDULING ----------
/**
 * SINGLE SOURCE for the cancellation and rescheduling policy.
 * Terms of Service, /cancellation-policy, every FAQ and the booking chips read from here.
 * Change a number here and it changes everywhere. Do not restate the policy by hand in a page.
 */
export const CANCELLATION = {
  effective: "October 1, 2026",
  standardHours: 24,
  extendedHours: 48,
  lateReschedulePct: 10,
  lateRescheduleMin: 25,
  lateCancelPct: 25,
  noShowPct: 50,
  accessWaitMinutes: 30,
  invoiceDays: 14,
  standardServices: "Car detailing packages, add-ons, work truck packages, windshield film and Xpress Pass visits",
  extendedServices:
    "RV and trailer, marine, paint correction, ceramic coating, RV paint protection film and fleet bookings",
};

const C = CANCELLATION;

/** One-sentence version for FAQs and booking widgets. */
export const CANCELLATION_SUMMARY = `Cancel or reschedule free up to ${C.standardHours} hours before your appointment (${C.extendedHours} hours for RV, marine, correction, coating and fleet work). Inside that window a late fee applies, and we waive one late change per customer each year.`;

export const CANCELLATION_TIERS = [
  {
    label: "Standard services",
    services: C.standardServices,
    window: `${C.standardHours} hours`,
  },
  {
    label: "Extended services",
    services: C.extendedServices,
    window: `${C.extendedHours} hours`,
  },
];

export const CANCELLATION_FEES = [
  { when: "Change made before the notice window", fee: "Free" },
  {
    when: "Reschedule inside the notice window",
    fee: `${C.lateReschedulePct}% of the booked service (minimum $${C.lateRescheduleMin})`,
  },
  { when: "Cancel inside the notice window", fee: `${C.lateCancelPct}% of the booked service` },
  { when: "No-show or no access to the vehicle", fee: `${C.noShowPct}% of the booked service` },
  { when: "Weather reschedule, either side", fee: "Free" },
  { when: "We reschedule you", fee: "Free, with priority rebooking" },
];

export const CANCELLATION_SECTIONS: { title: string; body: string[] }[] = [
  {
    title: "Why there's a notice window",
    body: [
      "Every booking reserves a crew, a van and a block of the day that we turn other customers away for. Extended jobs like RV restoration or ceramic coating hold a crew for most or all of a day, so they need more notice.",
    ],
  },
  {
    title: "One late change a year, on us",
    body: [
      "Plans change. Once per customer each calendar year, we waive the late reschedule or late cancellation fee. No explanation needed. We also waive fees for genuine emergencies at our discretion.",
    ],
  },
  {
    title: "No-shows and access",
    body: [
      `If we arrive and can't reach the vehicle (it isn't at the booked address, it's locked with no keys arranged, or we can't get into the storage lot) we'll call and text you and wait ${C.accessWaitMinutes} minutes. If we still can't start, the booking counts as a no-show.`,
      "For storage lots, gated communities and job sites, please arrange access or a gate code before the appointment.",
    ],
  },
  {
    title: "Weather",
    body: [
      "We work outdoors, and rain, snow, hail, high wind or temperatures outside a product's application range can make work unsafe or affect the result. If the forecast looks wrong for your service, we'll contact you, usually the day before, to move it at no charge.",
      "You can also reschedule for weather at no charge at any time, even inside the notice window.",
    ],
  },
  {
    title: "If we need to reschedule",
    body: [
      "If we have to move your appointment, for weather, equipment or crew availability, there's never a fee to you and you get first pick of the next open slots. If we're running more than 30 minutes behind your arrival window, we'll text you with an updated time.",
    ],
  },
  {
    title: "Xpress Pass members",
    body: [
      `Member visits follow the ${C.standardHours}-hour rule. Moving an included visit with notice is always free, and members book inside their priority window: ${XPRESS_PASS.map((t) => `${t.bookingWindowHrs} hours for ${t.name}`).join(", ")}.`,
    ],
  },
  {
    title: "How to cancel or reschedule",
    body: [
      `Call or text ${PHONE}, email ${EMAIL}, or use the link in your booking confirmation. Notice counts from when we receive your message, and we'll confirm every change in writing.`,
    ],
  },
  {
    title: "How fees are charged",
    body: [
      `We never take payment at booking. Any late or no-show fee is calculated on the booked service total before tax, invoiced by email, and due within ${C.invoiceDays} days. GST applies.`,
    ],
  },
];

/** Temporary notice for the City of Calgary Stage 4 outdoor water restrictions (Nov 2026). */
export const WATER_RESTRICTION_COPY = {
  label: "Calgary water restrictions",
  title: "Stage 4 water restrictions are in effect in Calgary from November 4, and are expected to lift the week of December 7.",
  body: "Until then, all exterior work, including washes and exterior details, is done at our heated Airdrie shop only. Interior details are still available as mobile appointments with no changes.",
  questions: `Questions? Call ${PHONE}.`,
  sourceLabel: "City of Calgary notice (Water Utility Bylaw 40M2006)",
  sourceUrl: "https://www.calgary.ca/content/dam/www/uep/water/documents/water-documents/Declaration-Stage-4-Water-Restrictions-Nov-4-2026.pdf",
  /** Banner hides itself after this moment (end of Dec 13, 2026 MT). Extend if the City extends the restrictions. */
  hideAfter: Date.parse("2026-12-14T06:59:59Z"),
};

/** Reference photos illustrate colour and material only. Unsplash free licence.
 * Kitchen - Shoham Avisrur (-wRp187duWA), vanity - Ela De Pure (fTcI7Ji5k2Q),
 * table - Costa Live (PXfUGQXaHNQ), green - Louis Davis (0zgbTbuB5e8),
 * orange - Jumshanty Production (C1qWX_64wAk), blue - Maxime Renard (dl1MA0OoMGY),
 * burgundy - Mat Kilkeary (dGBCPudXmsM), purple - Martin Katler (LlcPGbpKY-s),
 * silver - Jesse Rohr (2BVASF7JTOA), bar - Ilia Bronskiy (mRcEgkR0Edk),
 * office - Aleksandrs Karevs (ZCDA1-cih6o), lobby - Aalo Lens (ke212Tnsmw0).
 */
const photo = (id: string, width = 960) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&h=${width * 0.75}&q=80`;

export const COLOUR_GUIDE = {
  title: "Colour PPF in Calgary | Colour Change Paint Protection Film",
  description: "Change the colour of your car, SUV or truck with coloured paint protection film in Calgary and Airdrie. Explore finishes and request a custom quote.",
  eyebrow: "Calgary & Airdrie · Paint protection film",
  intro: "Change the colour of your vehicle while shielding the paint underneath from road grit and light scratches. Try a shade on a car in our colour studio, then request a quote for a full change or a few accent panels.",
  hero: photo("1633865591812-89bc8229a360", 1440),
  alt: "Deep blue Porsche 911 with reflections across the hood",
  studio: "Design your colour",
  studioIntro: "Pick a vehicle and drag across the wheel. Move towards the middle for softer colours, or try a shade from the gallery.",
  guide: "Colour gallery",
  prompt: "Select any photo to try its shade in the studio. These are colour references. We’ll confirm available films with you and compare physical samples before installation.",
  options: [
    { label: "Deep blue", hex: "#174d9e", image: photo("1633865591812-89bc8229a360"), alt: "Blue sports car in the shade", detail: "A rich blue that looks darker in the shade. Ask about gloss if you like strong reflections." },
    { label: "Olive green", hex: "#646b39", image: photo("1786909969229-992ef5d15a87"), alt: "Olive green Porsche taking a bend", detail: "A muted green that works well with dark trim. Compare gloss and satin in daylight." },
    { label: "Bright orange", hex: "#fa610f", image: photo("1765464921119-fff05833ed56"), alt: "Close-up of a vivid orange fender and black vent", detail: "A bold contrast against black wheels and vents. Try a small accent or carry it across the body." },
    { label: "Black cherry", hex: "#861531", image: photo("1747891616275-f669323d04b6"), alt: "Burgundy Porsche in a glossy finish", detail: "A deep red with almost black shadows. Gloss makes the curves along the doors and fenders stand out." },
    { label: "Iris purple", hex: "#733cb3", image: photo("1678625741288-217321d71b51"), alt: "Purple sports car on the road", detail: "Try a vivid violet in gloss, then switch to satin to soften the reflections along the body." },
    { label: "Liquid silver", hex: "#b4bac1", image: photo("1603117682462-fc0fa5046a9d"), alt: "Silver Porsche next to a brick wall", detail: "A cool, light grey that brings out body lines. Pair it with the existing dark trim for a two-tone look." },
  ],
  stepsTitle: "Planning a colour change",
  steps: [
    { title: "Choose the coverage", body: "For a full change, start with the exterior painted panels. For contrast, point out the roof, mirrors or other panels you have in mind." },
    { title: "Check the paint", body: "Send photos of chips, peeling clear coat or past repairs. We’ll flag areas that need attention before film goes on." },
    { title: "Agree on the edges", body: "Open a door and you may still see the factory colour. We’ll go over returns, door jambs and visible seams with you before you commit." },
  ],
  quoteTitle: "Get a colour PPF quote",
  quoteHelp: "Tell us what you drive and add a reference photo in step two. Vehicle size, panel shape, paint condition and film choice all affect the price.",
  faqs: [
    { q: "How is colour PPF different from a vinyl wrap?", a: "Both can change the look of a car. Colour PPF uses a thicker protective film designed to absorb small road impacts. Vinyl wraps focus on appearance and graphics. A hard hit can still damage the paint." },
    { q: "What if I like my factory colour?", a: "Choose clear PPF to keep the original colour visible. You can cover only the front end or protect the entire exterior. A matte clear film can also change how the paint reflects light." },
    { q: "How do gloss, satin and matte compare?", a: "Gloss creates sharp reflections. Satin gives a softer glow and matte keeps reflections low. Metallic finishes have fine particles that catch the light as you walk around the car. Compare samples in direct sun and in shade." },
    { q: "Can I change just the roof or mirrors?", a: "Yes. Choose accent panels in the quote and list the pieces in your notes. A photo of the whole car and a close-up of any trim help us plan where the colour should stop." },
    { q: "Can I match a colour from a photo?", a: "A photo gives us a starting point. Screens and lighting change how a colour looks, so compare a physical sample against the car before choosing. Availability depends on the film line." },
    { q: "Will it hide paint damage?", a: "Chips, dents and rough repairs can show through. Tell us which panels have been repainted so we can assess the finish and discuss installation and removal risks." },
    { q: "How do I care for the film?", a: "Follow the cure time for your film. Use a gentle hand wash, keep high-pressure spray away from edges and avoid polishing satin or matte finishes." },
  ],
};

export const HOME_FILM_GUIDE = {
  title: "Residential & Commercial PPF Calgary | Surface Protection",
  description: "Explore clear film for kitchen islands, vanities, restaurant tables, bar tops, office desks and reception counters in Calgary and Airdrie. We measure on site.",
  eyebrow: "Calgary & Airdrie · Surface protection",
  intro: "Clear film helps protect kitchen islands, restaurant tables and office desks from spills and light scratches while keeping the original finish visible. We measure on site at our first visit.",
  hero: photo("1792541836338-3bda8cdcafb7", 1440),
  alt: "Bright kitchen with a marble waterfall island and upholstered stools",
  guide: "Choose your surfaces",
  prompt: "Select as many areas as you like. Share a photo or a short description and we’ll take measurements at our first visit.",
  groups: ["At home", "Commercial spaces"],
  options: [
    { commercial: false, label: "Counters & islands", image: photo("1792541836338-3bda8cdcafb7"), alt: "Marble kitchen island with a waterfall edge", detail: "Protect the spots where you set down mugs, slide dishes or unload groceries. We can look at the island, perimeter counters and waterfall sides separately." },
    { commercial: false, label: "Bathroom vanities", image: photo("1756079664354-34944e001f6d"), alt: "Double vanity with two vessel sinks on a stone counter", detail: "Bottles, cosmetics and water collect around the basin. We’ll check the space around taps and sinks to plan where each edge should finish." },
    { commercial: false, label: "Dining tables & desks", image: "/surfaces/walnut-dining-table.webp", alt: "Clear protective film lifted at the corner of a walnut dining table", detail: "Plates, keys and laptops can leave fine marks. We’ll check the topcoat on finished wood, glass or stone and discuss how film could change its sheen." },
    { commercial: true, label: "Restaurants & bars", image: photo("1768405942823-a8ff0aecdcef"), alt: "Marble bar counter and green stools", detail: "Show us dining tables, café counters and guest-facing bar tops. Let us know how often you reset tables and what you use to clean them so we can review compatibility." },
    { commercial: true, label: "Offices & boardrooms", image: photo("1703355685952-03ed19f70f51"), alt: "Office conference table surrounded by chairs", detail: "Protect shared desks, workstations and meeting tables where laptops and equipment move all day. We plan around cable openings, power modules and desk dividers." },
    { commercial: true, label: "Hotels & retail", image: photo("1758448721162-0c77cf477d6f"), alt: "Reception desk with marble and wood details", detail: "Consider hotel reception desks, checkout counters, display plinths and guest-room vanities. Flag the busiest areas so we can discuss access and work in stages." },
  ],
  stepsTitle: "We measure on site",
  steps: [
    { title: "Show us the space", body: "A wide photo shows the layout. A second photo can show a corner, sink or existing wear. For repeated units, share one example and an approximate count." },
    { title: "Walk through it together", body: "At the first visit we measure length and depth, map curves and cutouts, and check the finish. We’ll point out any edges or seams you might see." },
    { title: "Review your quote", body: "We’ll agree on the areas to cover before pricing the work. For a business, we’ll discuss opening hours, access and how to keep other areas usable." },
  ],
  quoteTitle: "Get a surface film quote",
  quoteHelp: "Tell us where the project is and what you’d like protected. A rough size is helpful if you know it. We’ll take all measurements at the first visit.",
  faqs: [
    { q: "Do I need to measure before asking for a quote?", a: "No. A description such as “one island that seats four” or “ten matching desks” is enough to start. We measure the surfaces, edges and openings during our first visit." },
    { q: "Can you quote a whole restaurant or office?", a: "Yes. Group similar tables or desks together and give us an approximate count. Send a photo of each style and let us know when we can access the space. We can discuss pricing different areas separately." },
    { q: "Can we keep our current cleaning routine?", a: "Share the names of your cleaners and sanitizers so we can check them against the film’s care instructions. For restaurants, tell us which surfaces touch food directly so we can assess those separately." },
    { q: "Does film work on marble, quartz or granite?", a: "Smooth, sound surfaces are the best starting point. Stone type, texture, sealers and existing repairs all affect adhesion. We’ll check compatibility before recommending film." },
    { q: "Will I see the film?", a: "Clear film leaves the pattern visible. It can change the sheen slightly, especially on honed finishes. Wide slabs, curves and cutouts may need seams. We’ll discuss where those edges would sit." },
    { q: "Can I cut on it or put hot pans on it?", a: "Use a cutting board and a trivet. A sharp knife can slice the film and a hot pan can mark it. Wipe up spills promptly, especially along edges and seams." },
    { q: "How should I clean it?", a: "Use a soft cloth, mild soap and water. Avoid abrasive pads and strong cleaners. Follow the care instructions for the film installed on your surface." },
    { q: "Can you cover just the island?", a: "Yes. You can request one area or several rooms. Point out the areas you use most and we’ll measure each one during our visit." },
  ],
};

const vaultRoll = money(VAULT.rollFrom);
const vaultDiscount = VAULT.discountPct + "%";
export const VAULT_COPY = {
  offer: `Retailers can buy rolls from ${vaultRoll} CAD. Drivers save ${vaultDiscount} on PPF packages.`,
  savings: `Choose The Vault for any PPF job and save ${vaultDiscount} on the regular package price.`,
  shop: "For detailing shops & retailers",
  intro: `Stock your shop with rolls from ${vaultRoll} CAD. Offer your customers gloss, satin, Stealth (matte) or a colour change in over 100 colours.`,
  tradeLabel: "Get a roll quote",
  installationLabel: `See installed prices · Save ${vaultDiscount}`,
  tradeTitle: `Rolls from ${vaultRoll} CAD`,
  tradeIntro: "Tell us what you plan to install. We’ll confirm the film, roll dimensions, availability and price for your shop.",
  features: [
    ["Finish", "Gloss keeps reflections crisp. Satin adds a soft sheen. Stealth gives the paint a matte look."],
    ["Colour PPF", "Choose from over 100 colours. Include the shade or colour code you need in your request."],
    ["Application", "Wet-apply and dry-apply films are available. We’ll match the film to your installation method."],
    ["Warranty", "8-year and 10-year warranty options are available. Ask for the terms for your chosen film."],
  ],
  shopForm: "Request roll pricing",
  received: "We’ve received your roll enquiry. We’ll contact you to confirm the film and pricing.",
  failed: "We couldn’t send your request. Please try again or email",
  driver: "Installed by Xpress · Calgary & Airdrie",
  driverTitle: `Save ${vaultDiscount} on installation packages`,
  estimate: "Compare starting prices in CAD by vehicle size. We’ll confirm your finish, coverage and final price before installation.",
  custom: "Custom coverage or help choosing",
  quoteTitle: "Get an installation quote",
  title: "The Vault PPF | Wholesale rolls & Calgary installation",
  description: `The Vault paint protection film for detailing shops from ${vaultRoll} CAD per roll. Save ${vaultDiscount} on installed PPF packages at Xpress. Over 100 colours available.`,
  faqTitle: "The Vault PPF questions",
  faqs: [
    { q: "Can I buy film for my detailing shop?", a: `Yes. Retailer pricing starts at ${vaultRoll} CAD per roll. Send your shop details, finish and quantity for a quote. The installation discount applies to customer packages only.` },
    { q: "Can I request a specific application method or warranty?", a: "Yes. Let us know whether you prefer wet or dry application and an 8-year or 10-year warranty. We’ll confirm which combinations are available and the terms for your film." },
    { q: `How do I get ${vaultDiscount} off a PPF package?`, a: `Choose The Vault for any PPF job and request your installation quote here. The Vault prices shown already include the discount. For custom work, tell us which panels you want covered and we’ll include the savings in your quote.` },
    { q: "Can I change the colour of my vehicle?", a: "Yes. The Vault colour PPF comes in over 100 colours. Tell us which shade you have in mind so we can check availability and confirm the colour with you." },
  ],
};
