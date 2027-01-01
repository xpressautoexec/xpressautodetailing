/**
 * Central paint protection film catalogue: the three film brands we offer, their product lines,
 * the comparison rows, the "what matters most" priorities and the film finder rules.
 *
 * Everything customer-facing about a film brand comes from this file, so a spec, warranty term or
 * product can be changed in one place. Rules for editing:
 *  - Only state a figure that is on the manufacturer's own page or data sheet (`source`). Where a
 *    figure is not confirmed yet, use the wording in UNCONFIRMED and leave the number out.
 *  - Supplier names, costs and margins never go in this file: it ships to the browser.
 *  - Prices are never written here. Package prices for all three brands come from pricing.ts
 *    (CAR_PPF for SunTek, CAR_PPF_BRAND_PRICES for the others).
 *  - "Authorized installer" is only claimed where `authorized` is true.
 */
import { CAR_PPF, carPpfBrandFrom, carPpfBrandPrice, type CarPpfPricedSize } from "@/data/pricing";

export type BrandId = "vault" | "suntek" | "stek";
export type FilmLine = "clear" | "matte" | "colour";
export const COMPARE_PATH = "/paint-protection-film/compare-brands";

export const UNCONFIRMED = "Confirmed in writing with your quote";

export type PpfProduct = {
  id: string;
  name: string;
  line: FilmLine;
  finish: string;
  summary: string;
  points: string[];
  /** Manufacturer warranty as published, or the owner-confirmed range. */
  warranty: string;
  /** Subject to supply: shown with an availability note. */
  onRequest?: boolean;
  source?: string;
};

export type PpfBrand = {
  id: BrandId;
  name: string;
  /** Relative price position, 1 to 3. Not a price. */
  tier: 1 | 2 | 3;
  tierLabel: string;
  badge: string;
  headline: string;
  blurb: string;
  highlights: string[];
  idealFor: string;
  finishes: string;
  warrantySummary: string;
  /** True only where Xpress holds the manufacturer's installer authorization. */
  authorized: boolean;
  /** Package prices are published for this brand. Set false to show "Request a quote" instead. */
  priced: boolean;
  /** Our own label: shown with an "our own brand" line. */
  own?: boolean;
  /** Has an "Explore" button and a detailed section on the comparison page. */
  explore: boolean;
  intro: string[];
  technologies: string[];
  limits: string[];
  care: string;
  official?: string;
  products: PpfProduct[];
};

export const PPF_BRANDS: PpfBrand[] = [
  {
    id: "vault",
    name: "The Vault",
    tier: 1,
    tierLabel: "Accessible pricing",
    badge: "Best for value and customization",
    headline: "More coverage. More colour. Exceptional value.",
    blurb:
      "The Vault is our own brand of film. Protect more of your vehicle for your budget, or change its look completely with a wide range of colours and finishes.",
    highlights: ["8 to 10-year warranty options", "100+ colour options", "Affordable full-body protection", "Clear and colour film"],
    idealFor: "Daily drivers on a budget, full-body coverage, colour changes and owners protecting more than one vehicle.",
    finishes: "Gloss, matte, satin and colour",
    warrantySummary: "8 to 10 years, depending on the film",
    authorized: false,
    priced: true,
    own: true,
    explore: false,
    intro: [
      "The Vault is our own film label. It gives you quality self-healing protection at a lower film cost, so the same budget covers more panels.",
      "It is also our widest colour range, which makes it a strong alternative to a vinyl wrap when you want a new colour and real chip protection in one layer.",
    ],
    technologies: ["TPU film with a self-healing top coat", "Water-repellent, anti-yellowing surface", "Clear, matte and colour films in one range"],
    limits: [
      "Newer label with a shorter track record than SunTek or STEK",
      "Warranty term depends on the film you pick, so check the term on your quote",
    ],
    care: "Wash by hand or touchless, keep pressure washers back from edges, and wait a few days after install before the first wash.",
    products: [
      {
        id: "vault-clear",
        name: "The Vault Clear",
        line: "clear",
        finish: "Gloss",
        summary: "Clear gloss film for everyday protection at an accessible price.",
        points: ["Self-healing top coat", "Water-repellent surface", "Lets a budget stretch to more panels"],
        warranty: "8 to 10 years, depending on the film",
      },
      {
        id: "vault-matte",
        name: "The Vault Matte",
        line: "matte",
        finish: "Matte with a satin look",
        summary: "Turns gloss paint satin, or protects factory matte paint.",
        points: ["Self-healing top coat", "Even satin finish", "Removable later to return to gloss"],
        warranty: "8 to 10 years, depending on the film",
      },
      {
        id: "vault-colour",
        name: "The Vault Colour",
        line: "colour",
        finish: "Gloss, matte, metallic, pearl, colour-shift, carbon fibre and chrome looks",
        summary: "Colour-change film with chip protection built in.",
        points: ["100+ colour options", "Self-healing colour film", "Full-body colour changes at an accessible price"],
        warranty: UNCONFIRMED,
      },
    ],
  },
  {
    id: "suntek",
    name: "SunTek",
    tier: 2,
    tierLabel: "Balanced performance",
    badge: "Best for everyday protection",
    headline: "Dependable protection for every kilometre.",
    blurb:
      "Dependable protection for everyday driving, backed by an established manufacturer and clear warranty terms on every film.",
    highlights: ["10 and 12-year limited warranties", "Made by Eastman", "Everyday and high-impact films", "Authorized SunTek installer"],
    idealFor: "Daily drivers, new vehicles, highway commuters, family vehicles and owners keeping a vehicle long term.",
    finishes: "Gloss and matte",
    warrantySummary: "10 years on Ultra, Ultra Matte and Ultra Defense; 12 years on Reaction",
    authorized: true,
    priced: true,
    explore: true,
    intro: [
      "SunTek paint protection film from Xpress is SunTek PPF installed by an authorized SunTek installer, at our Airdrie shop.",
      "SunTek film is a clear, self-healing layer that guards your factory paint against rock chips, surface scratches, bird droppings and road debris while keeping the original finish looking new.",
    ],
    technologies: [
      "HydroResist top coat on Ultra, Ultra Matte and Ultra Defense limits water and dirt on the surface",
      "Reaction uses Eastman's Tetrashield resin system with a super-hydrophobic top coat",
      "Self-healing surface on every film in the range",
    ],
    limits: ["Smaller colour range than The Vault or STEK", "Reaction costs more than Ultra for the same coverage"],
    care: "Hand wash or touchless wash. A ceramic coating can go over Ultra; Reaction already has a slick, water-beading surface.",
    official: "https://suntekfilms.com/na/en/paint-protection-film/",
    products: [
      {
        id: "suntek-ultra",
        name: "SunTek Ultra",
        line: "clear",
        finish: "Gloss",
        summary: "Everyday gloss film with a HydroResist top coat.",
        points: ["Self-healing", "Top coat limits water and dirt buildup", "Clear finish that is hard to spot once installed"],
        warranty: "10-year limited warranty",
        source: "https://suntekfilms.com/paintprotection/ppf-ultra",
      },
      {
        id: "suntek-reaction",
        name: "SunTek Reaction",
        line: "clear",
        finish: "High gloss",
        summary: "Film and a ceramic-style, water-beading surface in one layer.",
        points: ["Super-hydrophobic top coat for easier washing", "High-gloss finish with no orange-peel look", "SunTek's longest warranty"],
        warranty: "12-year limited warranty",
        source: "https://suntekfilms.com/paintprotection/ppf-reaction",
      },
      {
        id: "suntek-ultra-matte",
        name: "SunTek Ultra Matte",
        line: "matte",
        finish: "Satin",
        summary: "Satin film for factory matte paint or a gloss-to-satin change.",
        points: ["Self-healing", "Protects matte paint without adding gloss", "Removable later to return to gloss"],
        warranty: "10-year limited warranty",
        source: "https://suntekfilms.com/paintprotection/ppf-ultra",
      },
      {
        id: "suntek-ultra-defense",
        name: "SunTek Ultra Defense",
        line: "clear",
        finish: "Gloss",
        summary: "SunTek's thickest film, made for gravel and rough highways.",
        points: ["Higher impact resistance than Ultra", "HydroResist top coat", "Suited to rockers, bumpers and hoods that take the most hits"],
        warranty: "10-year limited warranty",
        source: "https://suntekfilms.com/paintprotection/ppf-ultra-defense",
      },
    ],
  },
  {
    id: "stek",
    name: "STEK",
    tier: 3,
    tierLabel: "Premium protection",
    badge: "Best for premium performance",
    headline: "Exceptional protection. Uncompromising finish.",
    blurb:
      "High clarity, a refined surface finish and advanced top coats for owners who want the best-looking result.",
    highlights: ["Ultra-gloss, high-clarity finish", "Fluorine-infused, water-repellent top coat", "Premium colour and pattern films", "Warranty of up to 12 years on DYNOshield"],
    idealFor: "Luxury, performance and exotic vehicles, premium daily drivers, dark paint and owners who care most about finish.",
    finishes: "Gloss, matte, colour and pattern",
    warrantySummary: "Up to 12 years on DYNOshield, conditions apply",
    authorized: false,
    priced: true,
    explore: true,
    intro: [
      "STEK is our flagship film. Its DYNO range is built around surface quality: a deep gloss, strong water beading and a top coat that resists staining.",
      "It also covers premium colour and pattern films, so a colour change can carry the same level of finish as the clear film.",
    ],
    technologies: [
      "Fluorine-infused top coat on DYNOshield for a super-hydrophobic surface",
      "Self-healing surface",
      "Colour and pattern films built on protection film, which is thicker than vinyl",
    ],
    limits: [
      "Highest film cost of the three for the same coverage",
      "Warranty depends on following STEK's maintenance conditions",
      "Some specialty films are ordered in, so allow extra lead time",
    ],
    care: "Follow STEK's maintenance conditions to keep the warranty valid. We give you the care sheet at pickup.",
    official: "https://stekautomotive.com",
    products: [
      {
        id: "stek-dynoshield",
        name: "STEK DYNOshield",
        line: "clear",
        finish: "Ultra gloss",
        summary: "STEK's main clear film, known for gloss and water beading.",
        points: ["Fluorine-infused top coat", "Super-hydrophobic and self-healing", "Ultra-gloss finish"],
        warranty: "Up to 12 years, conditions apply",
        source: "https://stekautomotive.com/brands/dyno/clear/dynoshield",
      },
      {
        id: "stek-dynomatte",
        name: "STEK DYNOmatte",
        line: "matte",
        finish: "Matte",
        summary: "Smooth matte film with the same self-healing, water-repellent surface.",
        points: ["Self-healing", "Water-repellent surface", "Gloss-to-matte change or protection for matte paint"],
        warranty: UNCONFIRMED,
        source: "https://stekautomotive.com/brands/dyno/clear/dynomatte",
      },
      {
        id: "stek-dynomight",
        name: "STEK DYNOmight",
        line: "clear",
        finish: "Gloss",
        summary: "Heavy-duty clear film for rough roads.",
        points: ["Thicker build for higher-impact use", "Hydrophobic, self-healing top coat"],
        warranty: UNCONFIRMED,
        onRequest: true,
      },
      {
        id: "stek-colour",
        name: "STEK DYNO colour and pattern films",
        line: "colour",
        finish: "Gloss colours, colour-shift and carbon patterns",
        summary: "Premium colour-change and pattern films with protection built in.",
        points: ["Colours such as DYNOred and DYNOmiami-blue", "Carbon-pattern films such as DYNOcarbon", "Deeper colour than vinyl thanks to the thicker film"],
        warranty: UNCONFIRMED,
        onRequest: true,
        source: "https://stekautomotive.com/brands/dyno/color",
      },
    ],
  },
];

export const brandById = (id: BrandId) => PPF_BRANDS.find((b) => b.id === id)!;
export const productById = (id: string) => PPF_BRANDS.flatMap((b) => b.products).find((p) => p.id === id);
export const productsFor = (brand: BrandId, line: FilmLine) => brandById(brand).products.filter((p) => p.line === line);

/** Quote form choices. "Not sure" is always offered so nobody has to know a brand first. */
export const FILM_PREFERENCES = [...PPF_BRANDS.map((b) => b.name), "Not sure, help me choose"] as const;
export const FINISH_PREFERENCES = ["Clear gloss", "Matte", "Satin", "Colour PPF", "Specialty finish", "Unsure"] as const;

// ---------------------------------------------------------------- comparison rows
export type CompareGroup = "overview" | "protection" | "appearance" | "options" | "ownership" | "value";
export const COMPARE_GROUPS: { id: CompareGroup; label: string }[] = [
  { id: "overview", label: "Quick overview" },
  { id: "protection", label: "Protection" },
  { id: "appearance", label: "Appearance" },
  { id: "options", label: "Product options" },
  { id: "ownership", label: "Warranty and ownership" },
  { id: "value", label: "Price and value" },
];

export type CompareRow = {
  id: string;
  group: CompareGroup;
  label: string;
  /** Plain-English explanation shown under the label. */
  tip?: string;
  /** Hidden until "Show technical details" is on. */
  advanced?: boolean;
  /** Film lines this row applies to; all three when omitted. */
  lines?: FilmLine[];
  values: Record<BrandId, string>;
};


export const COMPARE_ROWS: CompareRow[] = [
  { id: "price", group: "overview", label: "Relative price", values: { vault: "$ · Accessible", suntek: "$$ · Balanced", stek: "$$$ · Premium" } },
  { id: "best", group: "overview", label: "Best for", values: { vault: "Value and customization", suntek: "Everyday protection", stek: "Premium performance" } },
  {
    id: "customer",
    group: "overview",
    label: "Ideal for",
    values: {
      vault: "Budget-minded owners, full-body coverage, colour changes",
      suntek: "Daily drivers, new vehicles, highway commuters",
      stek: "Luxury and performance vehicles, dark paint, premium daily drivers",
    },
  },
  {
    id: "warranty-clear",
    group: "overview",
    label: "Warranty",
    lines: ["clear"],
    values: { vault: "8 to 10 years, by film", suntek: "10 years (Ultra, Ultra Defense) or 12 years (Reaction)", stek: "Up to 12 years on DYNOshield, conditions apply" },
  },
  {
    id: "warranty-matte",
    group: "overview",
    label: "Warranty",
    lines: ["matte"],
    values: { vault: "8 to 10 years, by film", suntek: "10 years (Ultra Matte)", stek: UNCONFIRMED },
  },
  {
    id: "warranty-colour",
    group: "overview",
    label: "Warranty",
    lines: ["colour"],
    values: { vault: UNCONFIRMED, suntek: "Ask us about SunTek colour film", stek: UNCONFIRMED },
  },
  { id: "finishes", group: "overview", label: "Finishes", values: { vault: "Gloss, matte, satin, colour", suntek: "Gloss, matte", stek: "Gloss, matte, colour, pattern" } },

  { id: "material", group: "protection", label: "Film material", tip: "The base layer that absorbs the hit.", values: { vault: "TPU film", suntek: "Polyurethane film made by Eastman", stek: "TPU film" } },
  {
    id: "impact",
    group: "protection",
    label: "Heavy-impact film",
    tip: "A thicker film for gravel roads, rockers and bumpers.",
    lines: ["clear"],
    values: { vault: "Ask us about a thicker Vault film", suntek: "Ultra Defense, SunTek's thickest film", stek: "DYNOmight, on request" },
  },
  { id: "healing", group: "protection", label: "Self-healing", tip: "Light swirls in the top coat close up with heat from the sun or warm water.", values: { vault: "Yes, heat-activated", suntek: "Yes, heat-activated", stek: "Yes, heat-activated" } },
  {
    id: "topcoat",
    group: "protection",
    label: "Top coat",
    tip: "The top coat decides how easily water, bugs and road film wash off.",
    values: {
      vault: "Water-repellent top coat",
      suntek: "HydroResist; Reaction adds a super-hydrophobic top coat",
      stek: "Fluorine-infused, super-hydrophobic top coat",
    },
  },
  {
    id: "thickness",
    group: "protection",
    label: "Film thickness",
    tip: "Thicker film absorbs more, but a thicker film is harder to wrap around tight edges. We quote the data-sheet figure for the exact film.",
    advanced: true,
    values: { vault: "Data-sheet figure given with your quote", suntek: "Data-sheet figure given with your quote", stek: "Data-sheet figure given with your quote" },
  },
  {
    id: "yellowing",
    group: "protection",
    label: "Yellowing",
    advanced: true,
    values: { vault: "Anti-yellowing film", suntek: "Warranted against yellowing", stek: "Warranty covers yellowing" },
  },
  {
    id: "stains",
    group: "protection",
    label: "Stain resistance",
    advanced: true,
    values: {
      vault: "Water-repellent surface sheds most road film",
      suntek: "HydroResist limits staining; Reaction resists bird droppings and tree sap better",
      stek: "Fluorine top coat resists staining",
    },
  },

  {
    id: "gloss",
    group: "appearance",
    label: "Gloss and clarity",
    tip: "Clarity matters most on black and dark paint, where haze or texture is easiest to see.",
    lines: ["clear"],
    values: { vault: "Low-haze clear finish", suntek: "Clear finish; Reaction is high gloss with no orange-peel look", stek: "Ultra-gloss finish, STEK's main selling point" },
  },
  {
    id: "matte",
    group: "appearance",
    label: "Matte and satin",
    lines: ["matte"],
    values: { vault: "The Vault Matte, a satin look", suntek: "Ultra Matte, a satin finish", stek: "DYNOmatte, a smooth matte" },
  },
  {
    id: "washing",
    group: "appearance",
    label: "Ease of washing",
    values: { vault: "Water-repellent", suntek: "Water-repellent; Reaction beads like a ceramic coating", stek: "Strong water beading on DYNOshield" },
  },
  {
    id: "colour-range",
    group: "appearance",
    label: "Colour range",
    lines: ["colour"],
    values: { vault: "100+ colours across gloss, matte, metallic, pearl, colour-shift, carbon and chrome looks", suntek: "Limited; ask us", stek: "Curated premium colours, colour-shift and carbon patterns" },
  },

  { id: "opt-clear", group: "options", label: "Clear gloss", lines: ["clear"], values: { vault: "The Vault Clear", suntek: "Ultra, Reaction, Ultra Defense", stek: "DYNOshield" } },
  { id: "opt-matte", group: "options", label: "Matte or satin", lines: ["matte"], values: { vault: "The Vault Matte", suntek: "Ultra Matte", stek: "DYNOmatte" } },
  { id: "opt-colour", group: "options", label: "Colour film", lines: ["colour"], values: { vault: "The Vault Colour", suntek: "Ask us", stek: "DYNO colour films" } },
  { id: "opt-pattern", group: "options", label: "Carbon and pattern", lines: ["colour"], values: { vault: "Carbon fibre look", suntek: "Not offered", stek: "DYNOcarbon pattern films" } },
  { id: "opt-special", group: "options", label: "Metallic, pearl, colour-shift, chrome", lines: ["colour"], advanced: true, values: { vault: "Available", suntek: "Not offered", stek: "Colour-shift available; ask for the current list" } },

  { id: "provider", group: "ownership", label: "Who backs the warranty", values: { vault: UNCONFIRMED, suntek: "SunTek, a manufacturer's limited warranty", stek: "STEK, a manufacturer's limited warranty" } },
  {
    id: "covers",
    group: "ownership",
    label: "What it covers",
    values: { vault: "Listed on your warranty card", suntek: "Cracking, bubbling and yellowing", stek: "Yellowing, bubbling, delamination and cracking" },
  },
  {
    id: "installer",
    group: "ownership",
    label: "Installer status",
    values: { vault: "Installed by Xpress", suntek: "Authorized SunTek installer", stek: "Installed by Xpress" },
  },
  {
    id: "conditions",
    group: "ownership",
    label: "Conditions",
    advanced: true,
    values: {
      vault: UNCONFIRMED,
      suntek: "Professionally sold and installed, on original factory paint; keep your invoice",
      stek: "STEK's maintenance conditions apply; Canadian terms confirmed with your quote",
    },
  },
  { id: "claims", group: "ownership", label: "Claims", advanced: true, values: { vault: "Bring it to us; we inspect it first", suntek: "We inspect it and file the claim with SunTek", stek: "We inspect it and file the claim with STEK" } },

  { id: "pricing", group: "value", label: "Pricing", values: { vault: `Packages from $${carPpfBrandFrom("vault")}`, suntek: `Packages from $${carPpfBrandFrom("suntek")}`, stek: `Packages from $${carPpfBrandFrom("stek")}` } },
  {
    id: "value",
    group: "value",
    label: "Where the money goes",
    values: { vault: "More panels covered for the same budget", suntek: "Proven film with a long manufacturer warranty", stek: "The best-looking finish and top coat" },
  },
];

// ---------------------------------------------------------------- what matters most
export type Priority = { id: string; label: string; brands: BrandId[]; products: string[]; why: string };

export const PRIORITIES: Priority[] = [
  { id: "afford", label: "Affordable protection", brands: ["vault"], products: ["vault-clear"], why: "A lower film cost means the same budget protects more of the vehicle. The Vault Clear is the place to start." },
  { id: "coverage", label: "Maximum coverage", brands: ["vault", "suntek"], products: ["vault-clear", "suntek-ultra"], why: "If covering more panels matters most, The Vault stretches a budget furthest. SunTek Ultra is the step up when you want a long manufacturer warranty on that coverage." },
  { id: "everyday", label: "Everyday durability", brands: ["suntek"], products: ["suntek-ultra"], why: "SunTek Ultra is built for daily use and comes from an established manufacturer with a 10-year limited warranty." },
  { id: "highway", label: "Highway driving", brands: ["suntek", "stek"], products: ["suntek-ultra-defense", "stek-dynoshield"], why: "Highway kilometres mean constant small impacts. SunTek Ultra Defense is the thicker choice for the front end; STEK DYNOshield suits owners who also want the highest gloss." },
  { id: "longterm", label: "Long-term ownership", brands: ["suntek", "stek"], products: ["suntek-reaction", "stek-dynoshield"], why: "For a vehicle you are keeping, look at the longest terms: SunTek Reaction carries a 12-year limited warranty and STEK DYNOshield up to 12 years with conditions." },
  { id: "warranty", label: "Manufacturer warranty", brands: ["suntek", "stek", "vault"], products: ["suntek-reaction", "stek-dynoshield", "vault-clear"], why: "SunTek: 10 years on Ultra, Ultra Matte and Ultra Defense, 12 on Reaction. STEK: up to 12 years on DYNOshield, subject to its maintenance conditions. The Vault: 8 to 10 years depending on the film." },
  { id: "gloss", label: "Maximum clarity and gloss", brands: ["stek", "suntek"], products: ["stek-dynoshield", "suntek-reaction"], why: "STEK DYNOshield is chosen for its ultra-gloss finish. SunTek Reaction is the alternative, with a high-gloss finish and no orange-peel look." },
  { id: "easy", label: "Easy maintenance", brands: ["vault", "suntek", "stek"], products: ["vault-clear", "suntek-reaction", "stek-dynoshield"], why: "All three films have a water-repellent top coat, so dirt and bugs rinse off with less effort. SunTek Reaction and STEK DYNOshield go a step further with a super-hydrophobic top coat, and The Vault Clear gets you easy washing at a lower film cost." },
  { id: "colour", label: "Colour transformation", brands: ["vault", "stek"], products: ["vault-colour", "stek-colour"], why: "The Vault gives the widest colour choice at an accessible price. STEK offers a curated set of premium colours and patterns with a more refined finish." },
  { id: "matte", label: "Matte transformation", brands: ["vault", "suntek", "stek"], products: ["vault-matte", "suntek-ultra-matte", "stek-dynomatte"], why: "All three make a matte or satin film. Pick by priority: The Vault for value, SunTek Ultra Matte for its 10-year warranty, STEK DYNOmatte for surface finish." },
  { id: "custom", label: "Premium customization", brands: ["stek"], products: ["stek-colour"], why: "STEK's colour and pattern films, such as its carbon patterns, are the choice when the look matters as much as the protection." },
  { id: "impact", label: "Heavy-impact protection", brands: ["suntek", "stek"], products: ["suntek-ultra-defense", "stek-dynomight"], why: "SunTek Ultra Defense is SunTek's thickest film and is made for gravel and rough roads. STEK DYNOmight is the comparable heavy-duty film and can be ordered on request." },
];

// ---------------------------------------------------------------- film finder
export type FinderQuestion = { id: string; title: string; multi?: boolean; options: { id: string; label: string }[] };

export const FINDER_QUESTIONS: FinderQuestion[] = [
  { id: "vehicle", title: "What do you drive?", options: ["Sedan", "Coupe", "SUV", "Pickup truck", "Luxury vehicle", "Performance vehicle", "Exotic vehicle", "Other"].map((l) => ({ id: l.toLowerCase().split(" ")[0], label: l })) },
  { id: "use", title: "How do you use it?", options: [["city", "Daily city driving"], ["highway", "Frequent highway commuting"], ["gravel", "Gravel roads"], ["recreation", "Recreational driving"], ["weekend", "Weekend driving"], ["track", "Track use"], ["commercial", "Commercial use"], ["mixed", "Mixed driving"]].map(([id, label]) => ({ id, label })) },
  { id: "keep", title: "How long will you keep it?", options: [["lt3", "Less than three years"], ["3to5", "Three to five years"], ["5to8", "Five to eight years"], ["8plus", "Eight years or longer"], ["unsure", "Unsure"]].map(([id, label]) => ({ id, label })) },
  { id: "matters", title: "What matters most?", multi: true, options: [["afford", "Affordability"], ["protect", "Maximum protection"], ["coverage", "Maximum coverage"], ["appearance", "Appearance"], ["warranty", "Warranty"], ["easy", "Ease of maintenance"], ["colour", "Colour customization"], ["premium", "Premium quality"]].map(([id, label]) => ({ id, label })) },
  { id: "finish", title: "What finish do you want?", options: [["gloss", "Original gloss"], ["enhanced", "Enhanced gloss"], ["matte", "Matte"], ["satin", "Satin"], ["colour", "Colour change"], ["specialty", "Specialty finish"], ["unsure", "Unsure"]].map(([id, label]) => ({ id, label })) },
  { id: "coverage", title: "What coverage are you considering?", options: [["partial-front", "Partial front"], ["full-front", "Full front"], ["track-pack", "Track package"], ["full-vehicle", "Full body"], ["custom", "Custom panels"], ["unsure", "Unsure"]].map(([id, label]) => ({ id, label })) },
  { id: "budget", title: "What is your approximate budget?", options: [["lt1000", "Under $1,000"], ["1to2", "$1,000 to $2,000"], ["2to5", "$2,000 to $5,000"], ["5plus", "$5,000 or more"], ["flex", "Flexible, quality comes first"]].map(([id, label]) => ({ id, label })) },
];

export type FinderAnswers = Record<string, string[]>;

/**
 * Points each answer adds to a brand. Edit these numbers to tune the finder; nothing else in
 * the tool needs to change. Brands within TIE_MARGIN of the top score are shown side by side.
 */
export const FINDER_WEIGHTS: Record<string, Record<string, Partial<Record<BrandId, number>>>> = {
  vehicle: {
    sedan: { suntek: 1 }, coupe: { suntek: 1 }, suv: { suntek: 1 }, pickup: { suntek: 1 },
    luxury: { stek: 3 }, performance: { stek: 3 }, exotic: { stek: 3 },
  },
  use: {
    city: { suntek: 1, vault: 1 }, highway: { suntek: 2 }, gravel: { suntek: 2 }, recreation: { stek: 1 },
    weekend: { stek: 1 }, track: { suntek: 1, stek: 1 }, commercial: { vault: 2, suntek: 1 }, mixed: { suntek: 1 },
  },
  keep: { lt3: { vault: 2 }, "3to5": { vault: 1, suntek: 1 }, "5to8": { suntek: 2, stek: 1 }, "8plus": { suntek: 2, stek: 2 } },
  matters: {
    afford: { vault: 3 }, protect: { suntek: 2, stek: 1 }, coverage: { vault: 3 }, appearance: { stek: 3 },
    warranty: { suntek: 2, stek: 1 }, easy: { suntek: 2, stek: 2 }, colour: { vault: 2, stek: 2 }, premium: { stek: 3 },
  },
  finish: { enhanced: { stek: 2 }, colour: { vault: 2, stek: 2 }, specialty: { stek: 2, vault: 1 }, matte: {}, satin: {}, gloss: { suntek: 1 } },
  coverage: { "full-vehicle": { vault: 1 } },
  budget: { lt1000: { vault: 2 }, "1to2": { vault: 1, suntek: 1 }, "2to5": { suntek: 1 }, "5plus": { stek: 1 }, flex: { stek: 2 } },
};
export const TIE_MARGIN = 1;

const has = (a: FinderAnswers, q: string, ...ids: string[]) => ids.some((id) => (a[q] ?? []).includes(id));

/** The product each brand would use for these answers. */
export const pickProduct = (brand: BrandId, a: FinderAnswers): string => {
  const colour = has(a, "finish", "colour", "specialty");
  const matte = has(a, "finish", "matte", "satin");
  const rough = has(a, "use", "gravel", "track") || has(a, "matters", "protect");
  if (brand === "vault") return colour ? "vault-colour" : matte ? "vault-matte" : "vault-clear";
  if (brand === "stek") return colour ? "stek-colour" : matte ? "stek-dynomatte" : has(a, "use", "gravel") ? "stek-dynomight" : "stek-dynoshield";
  if (matte) return "suntek-ultra-matte";
  if (rough) return "suntek-ultra-defense";
  if (has(a, "matters", "easy", "warranty") || has(a, "keep", "8plus")) return "suntek-reaction";
  return "suntek-ultra";
};

const SIZE_FOR: Record<string, CarPpfPricedSize | null> = { sedan: "car", coupe: "car", suv: "suv", pickup: "truck", luxury: "car", performance: "car", exotic: null, other: null };

/** Coverage to suggest when the visitor is unsure, from how they drive and what they can spend. */
const suggestCoverage = (a: FinderAnswers): (typeof CAR_PPF)[number]["id"] => {
  if (has(a, "budget", "lt1000")) return "partial-front";
  if (has(a, "use", "gravel", "track")) return "track-pack";
  if (has(a, "budget", "5plus") && has(a, "matters", "coverage")) return "full-vehicle";
  return "full-front";
};

export type FinderResult = {
  brands: { brand: PpfBrand; product: PpfProduct; score: number; reasons: string[] }[];
  /** Next-closest brand, when it did not tie. */
  alternative: { brand: PpfBrand; product: PpfProduct } | null;
  coverage: { id: string; name: string; suggested: boolean } | null;
  /** Package price per brand for this coverage and vehicle; null for exotics and custom coverage. */
  prices: Record<BrandId, number | null>;
};

const REASONS: Record<BrandId, [string, (a: FinderAnswers) => boolean][]> = {
  vault: [
    ["Keeps the film cost down so your budget covers more panels", (a) => has(a, "matters", "afford", "coverage") || has(a, "budget", "lt1000", "1to2")],
    ["Widest colour range at an accessible price", (a) => has(a, "finish", "colour", "specialty") || has(a, "matters", "colour")],
    ["A sensible match for a vehicle you will keep a few years", (a) => has(a, "keep", "lt3", "3to5")],
    ["Suits work vehicles and protecting more than one vehicle", (a) => has(a, "use", "commercial")],
  ],
  suntek: [
    ["Made for daily and highway kilometres on Alberta roads", (a) => has(a, "use", "city", "highway", "mixed", "gravel")],
    ["Long manufacturer warranty from an established maker", (a) => has(a, "matters", "warranty") || has(a, "keep", "5to8", "8plus")],
    ["Ultra Defense gives a thicker film where the hits land", (a) => has(a, "use", "gravel", "track") || has(a, "matters", "protect")],
    ["Reaction's water-beading top coat makes washing easier", (a) => has(a, "matters", "easy")],
    ["Installed by an authorized SunTek installer", () => true],
  ],
  stek: [
    ["Chosen for gloss and clarity, which shows most on a high-value vehicle", (a) => has(a, "vehicle", "luxury", "performance", "exotic") || has(a, "matters", "appearance", "premium")],
    ["Premium colour and pattern films for a refined colour change", (a) => has(a, "finish", "colour", "specialty") || has(a, "matters", "colour")],
    ["Strong water beading keeps it cleaner between washes", (a) => has(a, "matters", "easy")],
    ["Warranty of up to 12 years on DYNOshield for a long-term keeper", (a) => has(a, "keep", "5to8", "8plus")],
  ],
};

export const runFinder = (a: FinderAnswers): FinderResult => {
  const score: Record<BrandId, number> = { vault: 0, suntek: 0, stek: 0 };
  for (const [q, picks] of Object.entries(a))
    for (const p of picks)
      for (const [b, n] of Object.entries(FINDER_WEIGHTS[q]?.[p] ?? {})) score[b as BrandId] += n ?? 0;

  const ranked = (Object.keys(score) as BrandId[]).sort((x, y) => score[y] - score[x] || brandById(x).tier - brandById(y).tier);
  const top = score[ranked[0]];
  const build = (id: BrandId) => {
    const brand = brandById(id);
    return { brand, product: productById(pickProduct(id, a))!, score: score[id], reasons: REASONS[id].filter(([, test]) => test(a)).map(([r]) => r).slice(0, 3) };
  };
  const winners = ranked.filter((id) => top - score[id] <= TIE_MARGIN).map(build);
  const next = ranked.find((id) => top - score[id] > TIE_MARGIN);

  const chosen = a.coverage?.[0];
  const pkgId = chosen && chosen !== "unsure" && chosen !== "custom" ? chosen : chosen === "custom" ? null : suggestCoverage(a);
  const pkg = CAR_PPF.find((p) => p.id === pkgId) ?? null;
  const size = SIZE_FOR[a.vehicle?.[0] ?? "other"] ?? null;
  return {
    brands: winners,
    alternative: next ? { brand: brandById(next), product: productById(pickProduct(next, a))! } : null,
    coverage: pkg ? { id: pkg.id, name: pkg.name, suggested: !chosen || chosen === "unsure" } : null,
    prices: Object.fromEntries(PPF_BRANDS.map((b) => [b.id, pkg && size && b.priced ? carPpfBrandPrice(b.id, pkg, size) : null])) as Record<BrandId, number | null>,
  };
};

// ---------------------------------------------------------------- colour film: The Vault and STEK
export const COLOUR_COMPARE: { label: string; vault: string; stek: string }[] = [
  { label: "Relative price", vault: "$ · Accessible", stek: "$$$ · Premium" },
  { label: "Colour selection", vault: "100+ colours", stek: "A curated set of premium colours" },
  { label: "Finishes", vault: "Gloss, matte, metallic, pearl, colour-shift, carbon fibre and chrome looks", stek: "Gloss colours, colour-shift and carbon patterns" },
  { label: "Surface", vault: "Self-healing colour film", stek: "Self-healing, with STEK's refined top coat" },
  { label: "Warranty", vault: UNCONFIRMED, stek: UNCONFIRMED },
  { label: "Best for", vault: "A full colour change at an accessible price", stek: "A premium colour change on a high-value vehicle" },
];

// ---------------------------------------------------------------- questions
export const BRAND_FAQS: { q: string; a: string }[] = [
  { q: "Which PPF brand is best?", a: "There is no single best film. The Vault gives the most coverage and colour choice for the money, SunTek is our pick for everyday protection with a long manufacturer warranty, and STEK is the premium choice for finish and clarity. The right one depends on what matters most to you." },
  { q: "What is the difference between The Vault, SunTek and STEK?", a: "Mainly price, finish and warranty. The Vault is the accessible option with 100+ colours. SunTek is made by Eastman and carries 10 and 12-year limited warranties. STEK costs the most and is chosen for its gloss, clarity and premium colour films." },
  { q: "Is STEK worth the extra money?", a: "It is if the look of the finish is a priority, for example on black paint or a luxury or performance vehicle. If your priority is covering more panels, the same budget goes further with The Vault or SunTek." },
  { q: "Is SunTek better than STEK?", a: "Neither is better across the board. SunTek gives you an established manufacturer, a heavy-impact film in Ultra Defense and an authorized installer. STEK gives you the highest-gloss finish and premium colours." },
  { q: "Is The Vault a good paint protection film?", a: "Yes. The Vault is our own brand of film. It is a self-healing, water-repellent film with 8 to 10-year warranty options, installed to the same standard as every film we fit. Its strength is value: more protection for the same spend." },
  { q: "Which PPF is best for Calgary winters and highway driving?", a: "For gravel, sanded roads and the QEII, look at film thickness on the front end and rockers. SunTek Ultra Defense is the thicker film made for that use. Coverage matters as much as the film, so a full front in any of the three beats a partial front in the most expensive one." },
  { q: "Which PPF has the strongest warranty?", a: "SunTek Reaction carries a 12-year limited warranty and STEK DYNOshield up to 12 years, subject to STEK's maintenance conditions. SunTek Ultra, Ultra Matte and Ultra Defense are 10 years. The Vault is 8 to 10 years depending on the film." },
  { q: "Does thicker film protect better?", a: "Thicker film absorbs more from a stone, which is why heavy-impact films exist. It is also harder to wrap around tight edges, and the top coat, clarity and install quality matter too. Thicker is the right call for rockers and bumpers on gravel roads, less so for a whole car." },
  { q: "Will the film turn yellow?", a: "Modern films are made to resist yellowing, and the SunTek and STEK warranties name yellowing as a covered defect." },
  { q: "Can the film repair itself?", a: "Light swirls and wash marks in the top coat close up with heat, from the sun, warm water or the engine. A cut or a chip through the film does not heal; that panel gets replaced." },
  { q: "Can ceramic coating go over PPF?", a: "Yes. A coating over the film makes it easier to wash and coats the paint the film does not cover. SunTek Reaction and STEK DYNOshield already bead water strongly, so a coating adds less there." },
  { q: "Is colour PPF better than a vinyl wrap?", a: "Colour PPF is thicker than vinyl, so it protects against chips as well as changing the colour, and it self-heals light marks. Vinyl costs less and comes in more finishes. If you want protection and a new colour together, colour PPF is the better fit." },
  { q: "What is the difference between matte and satin film?", a: "Matte is flat with almost no shine. Satin has a soft sheen, which is what most matte PPF looks like on the car. We show you samples of each before you decide." },
  { q: "Should I spend on coverage or on a better film?", a: "Start with coverage. Film only protects the panels it is on, so a full front in an accessible film usually protects more than a partial front in a premium one. Move up in film when the finish, warranty or ease of washing matters to you." },
  { q: "Can I mix films on one vehicle?", a: "Yes. A common build is a thicker film on the rockers and bumper with a gloss film on the rest, or clear film on the front and a ceramic coating everywhere else." },
  { q: "Can PPF be removed safely?", a: "Yes, on original factory paint. We warm the film and peel it at a low angle. Repainted panels are the risk, which is why film over a repaint is excluded from manufacturer warranties." },
  { q: "Which brand should I pick for a new or luxury vehicle?", a: "For a new daily driver, SunTek Ultra or Reaction. For a luxury or performance vehicle where the finish matters most, STEK DYNOshield. If the budget is fixed and you want the whole front or the whole car covered, The Vault." },
];
