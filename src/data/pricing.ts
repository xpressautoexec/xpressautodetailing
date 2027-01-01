/**
 * SINGLE SOURCE OF TRUTH FOR ALL PRICING.
 * Never hardcode a price in a component — import from here.
 */

export const VEHICLE_SIZES = [
  { id: "sedan", label: "Sedan / Coupe" },
  { id: "suv", label: "SUV" },
  { id: "minivan", label: "3-Row / Minivan" },
  { id: "truck", label: "Pickup" },
] as const;

export type VehicleSizeId = (typeof VEHICLE_SIZES)[number]["id"];
export type SizePrice = Record<VehicleSizeId, number>;

/** Each Pass price is published for the enrolled vehicle class, including pickups. */
export type PassSizeId = VehicleSizeId;
export const PASS_SIZES: { id: PassSizeId; label: string }[] = [
  { id: "sedan", label: "Sedan / Coupe" },
  { id: "suv", label: "SUV 5-Seat" },
  { id: "minivan", label: "3-Row / Minivan" },
  { id: "truck", label: "Pickup" },
];

// ---------- ONLINE BOOKING (Fieldd) ----------
export const BOOKING_URL = "https://xpressauto.fieldd.co/";

/** Regular value of ceramic coating on all glass for the Xpress Pass (no standalone listing). */
export const GLASS_CERAMIC_VALUE = 150;
/**
 * Fieldd booking shortlink keys (Fieldd > Settings > Services > Booking Shortlink).
 * Each opens booking straight on that service, so customers skip the service picker.
 */
export type FielddKey = string;
/** Either a shortlink key, or a full Fieldd booking link (fieldd.me/q/..., created per service in Fieldd). */
export const fielddUrl = (key: FielddKey) => (key.startsWith("http") ? key : `${BOOKING_URL}service/${key}`);

// ---------- XPRESS HUB BOOKING (live: owner approved the switch Dec 2026) ----------
/**
 * Origin of the Xpress Hub booking app. The embed kit (index.html) loads from here and opens
 * the hub wizard on the page as a popup or sidebar.
 * null = every link falls back to its Fieldd key. Never point this at a staging or preview URL.
 */
export const HUB_BOOKING_ORIGIN: string | null = "https://xpresshub-ochre.vercel.app";
export const HUB_ORIGIN_NORMALIZED = HUB_BOOKING_ORIGIN?.replace(/\/$/, "") ?? null;

/** Hub vehicle sizes (Hub > Services pricing columns). */
export type HubSize = "sedan" | "suv" | "three_row" | "truck_van" | "rv";
export const HUB_SIZES: readonly HubSize[] = ["sedan", "suv", "three_row", "truck_van", "rv"];
/** Site size ids (and the PPF page's car/truck) to hub sizes. */
export const HUB_SIZE: Record<string, HubSize> = {
  sedan: "sedan",
  car: "sedan",
  suv: "suv",
  minivan: "three_row",
  truck: "truck_van",
  rv: "rv",
  three_row: "three_row",
  truck_van: "truck_van",
};
export const toHubSize = (size?: string): HubSize | undefined => (size ? HUB_SIZE[size] : undefined);

/** How a booking button opens the hub: popup for package/price cards, sidebar for general CTAs. */
export type HubMode = "popup" | "sidebar";

/**
 * Hub course booking links (/book/course). The hub does not let other sites frame that page,
 * so these open as a normal link in the same tab and never go through the embed kit.
 */
export const isHubCourseUrl = (href: string, origin: string | null = HUB_ORIGIN_NORMALIZED): boolean => {
  if (!origin) return false;
  try {
    const url = new URL(href);
    return url.origin === origin.replace(/\/$/, "") && url.pathname === "/book/course";
  } catch {
    return false;
  }
};

/** Only hub wizard links on the enabled origin get the on-page booking treatment. */
export const isHubBookUrl = (href: string, origin: string | null = HUB_ORIGIN_NORMALIZED): boolean => {
  if (!origin) return false;
  try {
    const url = new URL(href);
    return url.origin === origin.replace(/\/$/, "") && url.pathname === "/book" &&
      url.searchParams.get("utm_source") === "website";
  } catch {
    return false;
  }
};

/**
 * Hub service per site package. Value = the hub's label slug ("Deep Clean & Seal" -> "deep-clean-seal"),
 * or the service id where two labels slug the same ("PPF: Full Front" and "PPF: Full Front +" both slug
 * to "ppf-full-front", so both use ids). Services renamed in Dec 2026 also use ids, so a new hub name cannot break the link.
 * Keys are "<group>:<site id>". Anything not listed here or in FIELDD_KEEP has no booking link.
 */
export const HUB_SERVICE: Record<string, string> = {
  // Auto detailing (AUTO_PACKAGES, interior-only versions as ":interior")
  "auto:maintain": "upkeep",
  "auto:refresh": "inside-out",
  "auto:refresh:interior": "interior-detail",
  "auto:showroom": "deep-clean-seal",
  "auto:showroom:interior": "interior-deep-clean",
  "auto:restore": "531ff528-b3a5-4759-b605-7a71095ffbbc",
  // Ceramic (CERAMIC_PACKAGES, GLOSS_PACKAGE)
  "ceramic:essential": "753d33f5-f4a2-4a95-ae24-8ad30f5187ad",
  "ceramic:signature": "0c7fd68e-a765-40f4-97b0-2352a3d0e5e2",
  "ceramic:elite": "4915d485-3d52-483a-9f47-671dbbe60261",
  "ceramic:gloss": "gloss-enhancement",
  // Car PPF (CAR_PPF)
  "ppf:partial-front": "ppf-partial-front",
  "ppf:full-front": "e99213ee-51e3-4d49-b637-85e167856ffb",
  "ppf:track-pack": "fa9f4310-cd0e-4ba4-ade3-92fb3986cab4",
  "ppf:full-vehicle": "ppf-full-coverage",
  // Windshield film (WINDSHIELD_PPF, RV_WINDSHIELD_ULTRA, HEAVY_DUTY_ULTRA)
  "windshield:gt3": "exoshield-gt3-windshield-film",
  "ultra:van": "exoshield-ultra-class-b-class-c-work-vans",
  "ultra:class-a": "exoshield-ultra-class-a-two-piece-windshield",
  "ultra:hd-pickup": "exoshield-ultra-hd-pickup",
  "ultra:equipment": "exoshield-ultra-one-piece-class-a-super-c-semi-or-equipment",
  "ultra:semi": "exoshield-ultra-one-piece-class-a-super-c-semi-or-equipment",
  // Work truck (WORK_TRUCK_PACKAGE.tiers)
  "worktruck:interior": "work-truck-interior-only",
  "worktruck:full": "work-truck-interior-exterior",
  // Headlights
  headlights: "headlight-restoration-pair",
  // RV (RV_SERVICES, RV_BUNDLES)
  "rv:wash": "rv-exterior-wash",
  "rv:sealant": "rv-ceramic-sealant",
  "rv:uv": "rv-uv-protectant",
  "rv:polish": "rv-polish-gloss-restoration",
  "rv:oxidation": "rv-oxidation-removal-gelcoat-restoration",
  "rv:interior": "rv-interior-detail",
  "rv:decal": "rv-decal-removal-replacement",
  "rvbundle:washseal": "rv-wash-seal",
  "rvbundle:storageprep": "rv-storage-prep",
  "rvbundle:oxiseal": "rv-oxidation-sealant",
  "rvbundle:fullrestore": "rv-full-restoration",
};

/**
 * Bookings the hub catalog doesn't sell yet. These keep their Fieldd link on purpose.
 * Move an entry into HUB_SERVICE once the hub lists the service.
 */
export const FIELDD_KEEP: Record<string, string> = {};

/** ExoShield GT3+ tiers (WINDSHIELD_PPF ids) to the hub size that carries the same price. */
export const WINDSHIELD_HUB_SIZE: Record<string, HubSize> = { compact: "sedan", midsize: "suv", fullsize: "truck_van" };

// ---------- AUTO PACKAGES ----------
export interface AutoPackage {
  id: string;
  name: string;
  tagline: string;
  duration: string;
  memberOnly?: boolean;
  popular?: boolean;
  premium?: boolean;
  includes: string[];
  price: SizePrice;
  /** Fieldd shortlink key per vehicle size. */
  book: Record<VehicleSizeId, FielddKey>;
  /**
   * Interior-only version: no exterior wash, wheels or paint sealant. Middle two packages only.
   * Priced at ~75% of the full package (travel and setup do not shrink), same ratio as the
   * Work Truck interior tier. Not covered by Xpress Pass member pricing.
   */
  interiorOnly?: {
    /** Customer-facing name of the interior-only version; matches the Fieldd service name. */
    name: string;
    tagline: string;
    duration: string;
    includes: string[];
    price: SizePrice;
    /** Fieldd shortlink key per size. */
    book: Record<VehicleSizeId, FielddKey>;
  };
}

/** Legacy Upkeep member price (old Pass). Upkeep is bookable by anyone at its package price since Nov 21 2026; kept for reference. */
export const UPKEEP_MEMBER_PRICE: Record<PassSizeId, number> = { sedan: 119, suv: 135, minivan: 143, truck: 151 };

export const AUTO_PACKAGES: AutoPackage[] = [
  {
    id: "maintain",
    name: "Upkeep",
    tagline: "For the car that's already been detailed properly and you want to keep it that way.",
    duration: "45 min",
    includes: [
      "Exterior hand wash",
      "Wheels, tires & arches",
      "Glass in & out",
      "Interior vacuum",
      "Dash & console wipe-down",
    ],
    price: {
      sedan: 129,
      suv: 149,
      minivan: 159,
      truck: 169,
    },
    book: { sedan: "M8", suv: "5M", minivan: "5D", truck: "Er" },
  },
  {
    id: "refresh",
    name: "Inside & Out",
    tagline: "For a car that's been lived in for a few months and needs a deep clean inside and out.",
    duration: "2.5–3 hrs",
    includes: [
      "Everything in Upkeep",
      "Full interior vacuum & shampoo",
      "Door jambs",
      "Plastics & vinyl dressed",
      "Exterior hand wash & dry",
      "Tire dressing",
    ],
    price: { sedan: 249, suv: 299, minivan: 329, truck: 349 },
    book: { sedan: "xo", suv: "pU", minivan: "8G", truck: "mx" },
    interiorOnly: {
      name: "Interior Detail",
      tagline: "For a cabin that's been lived in for a few months and needs a full clean.",
      duration: "2 hrs",
      includes: [
        "Full interior vacuum & shampoo",
        "Seats scrubbed & cleaned",
        "Dash, console, vents & cup holders",
        "Plastics & vinyl dressed",
        "Door jambs",
        "Interior glass & floor mats",
      ],
      price: { sedan: 189, suv: 229, minivan: 249, truck: 259 },
      book: { sedan: "G0", suv: "j0", minivan: "N7", truck: "85" },
    },
  },
  {
    id: "showroom",
    name: "Deep Clean & Seal",
    tagline: "For a Calgary winter car: salt on the carpets, something spilled in the back, paint unprotected.",
    duration: "4–4.5 hrs",
    popular: true,
    includes: [
      "Everything in Inside & Out",
      "Deep interior extraction",
      "Leather clean & condition",
      "Salt stain removal",
      "Clay decontamination of the paint",
      "Ceramic spray sealant on all paint",
      "Engine bay wipe-down",
      "Streak-free glass",
    ],
    price: { sedan: 399, suv: 449, minivan: 479, truck: 499 },
    book: { sedan: "eC", suv: "bN", minivan: "0g", truck: "Yb" },
    interiorOnly: {
      name: "Interior Deep Clean",
      tagline: "For a Calgary winter cabin: salt on the carpets, something spilled in the back.",
      duration: "2.5–3 hrs",
      includes: [
        "Everything in Interior Detail",
        "Deep interior extraction",
        "Leather clean & condition",
        "Salt stain removal",
        "UV protection on interior surfaces",
        "Streak-free interior glass",
      ],
      price: { sedan: 299, suv: 339, minivan: 359, truck: 369 },
      book: { sedan: "Ca", suv: "wN", minivan: "ra", truck: "Gq" },
    },
  },
  {
    id: "restore",
    name: "Showroom Reset",
    tagline: "Deep Clean & Seal plus a one-step machine polish and a one-year ceramic sealant.",
    duration: "8 hrs",
    premium: true,
    includes: [
      "Everything in Deep Clean & Seal",
      "1-step machine polish",
      "1-year ceramic sealant",
    ],
    price: { sedan: 699, suv: 779, minivan: 829, truck: 869 },
    book: { sedan: "N-", suv: "D1", minivan: "GC", truck: "Cs" },
  },
];

// ---------- WORK TRUCK PACKAGE ----------
export const WORK_TRUCK_PACKAGE = {
  id: "work-truck",
  name: "Work Truck Package",
  tagline:
    "Built for landscaping, construction, trades and service trucks — mud, sawdust, salt, coffee cups and a cab that gets used hard every day.",
  tiers: [
    {
      id: "interior",
      name: "Interior Only",
      price: 329,
      /** Fieldd: Truck > Work Truck Package > "Work Truck — Interior Only". */
      book: "D6",
      duration: "2.5–3 hrs",
      includes: [
        "Full cab clean-out and deep vacuum",
        "Carpet and floor mat shampoo or extraction",
        "Heavy dirt, mud and salt stain removal",
        "Seats cleaned — cloth shampooed, leather conditioned",
        "Dash, console, vents and door panels degreased",
        "Interior glass streak-free",
      ],
    },
    {
      id: "full",
      name: "Interior + Exterior",
      price: 450,
      /** Fieldd: Truck > Work Truck Package > "Work Truck — Interior + Exterior". */
      book: "3b",
      duration: "4–4.5 hrs",
      popular: true,
      includes: [
        "Everything in the interior package",
        "Exterior hand wash and dry",
        "Wheels, tires, arches and running boards",
        "Bug, tar and road-film removal",
        "Box and tailgate rinsed out",
        "Tire dressing and exterior glass",
      ],
    },
  ],
};


// ---------- CERAMIC COATING (standalone) ----------
/** `price` is the sedan price ("from"); `prices` has every size; `book` the Fieldd key per size. */
export const CERAMIC_PACKAGES: {
  id: string;
  name: string;
  correction: string;
  coating: string;
  price: number;
  prices: SizePrice;
  book: Record<VehicleSizeId, FielddKey>;
  popular?: boolean;
  includes: string[];
}[] = [
  {
    id: "essential",
    name: "Essential",
    correction: "1-step machine enhancement",
    coating: "2-year ceramic",
    price: 849,
    prices: { sedan: 849, suv: 949, minivan: 999, truck: 1049 },
    book: { sedan: "KL", suv: "zU", minivan: "Qf", truck: "3A" },
    includes: [
      "Full decontamination wash",
      "Iron & tar removal",
      "Clay bar",
      "1-step machine enhancement",
      "2-year ceramic coating",
      "Coated: paint",
      "Coating registered & warrantied",
    ],
  },
  {
    id: "signature",
    name: "Signature",
    correction: "2-step machine correction",
    coating: "3-year ceramic",
    price: 1299,
    prices: { sedan: 1299, suv: 1449, minivan: 1499, truck: 1549 },
    book: { sedan: "Mk", suv: "CG", minivan: "WJ", truck: "gV" },
    popular: true,
    includes: [
      "Full decontamination wash",
      "Iron & tar removal",
      "Clay bar",
      "2-step cut & polish",
      "3-year ceramic coating",
      "Coated: paint, glass and wheel faces",
      "Coating registered & warrantied",
    ],
  },
  {
    id: "elite",
    name: "Flagship",
    correction: "2-step machine correction",
    coating: "DQUARTZ + Finest Reserve",
    price: 1899,
    prices: { sedan: 1899, suv: 2049, minivan: 2099, truck: 2149 },
    book: { sedan: "YN", suv: "oy", minivan: "s6", truck: "rQ" },
    includes: [
      "Full decontamination wash",
      "Iron & tar removal",
      "Clay bar",
      "2-step cut & polish",
      "DQUARTZ + Finest Reserve ceramic coating",
      "Coated: paint, glass and wheel faces",
      "Coating registered & warrantied",
      "Annual inspection included",
    ],
  },
];

/**
 * Entry package below the coating tiers: 1-step gloss enhancement plus a 1-year ceramic spray
 * sealant on paint. A sealant, not a coating, so it stays out of CERAMIC_PACKAGES ("coating from $").
 */
export const GLOSS_PACKAGE: {
  id: string;
  name: string;
  correction: string;
  price: number;
  prices: SizePrice;
  book?: Record<VehicleSizeId, FielddKey>;
  includes: string[];
} = {
  id: "gloss",
  name: "Gloss Enhancement",
  correction: "1-step gloss enhancement",
  price: 399,
  prices: { sedan: 399, suv: 449, minivan: 479, truck: 499 },
  /** Fieldd booking links (Discounts > QR codes "Website - Gloss Enhancement ..."). */
  book: {
    sedan: "https://fieldd.me/q/IenkP",
    suv: "https://fieldd.me/q/yTPBM",
    minivan: "https://fieldd.me/q/VLDml",
    truck: "https://fieldd.me/q/8nb2d",
  },
  includes: [
    "Basic exterior detail",
    "1-step gloss enhancement (entry-level correction)",
    "1-year ceramic spray sealant",
    "Sealed: paint",
  ],
};

export const CERAMIC_EXOTIC_PCT = 25;
/** Extra over the sedan price across the coating packages, e.g. "$100 to $150". */
export const ceramicSizeStep = (size: Exclude<VehicleSizeId, "sedan">): string => {
  const steps = CERAMIC_PACKAGES.map((p) => p.prices[size] - p.prices.sedan);
  const [lo, hi] = [Math.min(...steps), Math.max(...steps)];
  return lo === hi ? money(lo) : `${money(lo)} to ${money(hi)}`;
};

// ---------- RV — À LA CARTE ----------
/**
 * `book` is the Fieldd shortlink key. `assessment: true` marks restoration work where the
 * site leads with the free assessment form; the Fieldd link books the free on-site assessment.
 */
export const RV_SERVICES = [
  { id: "wash", name: "Exterior Wash", unit: "/ft", price: 11, book: "ht" },
  { id: "sealant", name: "Ceramic Sealant", unit: "/ft", price: 19, book: "fj" },
  { id: "uv", name: "UV Protectant", unit: "/ft", price: 11.5, book: "Zl" },
  { id: "polish", name: "Polish / Gloss Restoration", unit: "/ft", price: 38, book: "H0", assessment: true },
  {
    id: "oxidation",
    name: "Oxidation Removal / Gelcoat Restoration",
    unit: "/ft",
    price: 63,
    popular: true,
    book: "Tn",
    assessment: true,
  },
  { id: "interior", name: "RV Interior Detail", unit: "/hr", price: 90, book: "T_" },
  { id: "decal", name: "Decal Removal / Replacement", unit: "", price: 0, quote: true, book: "ux", assessment: true },
];

// ---------- RV — BUNDLES ----------
export const RV_BUNDLES = [
  {
    id: "washseal",
    book: "mR",
    name: "Wash & Seal",
    bestFor: "Spring or pre-trip clean and protect",
    includes: ["Exterior Wash", "Ceramic Sealant"],
    listPrice: 30.0,
    price: 24,
    unit: "/ft",
    save: "20%",
  },
  {
    id: "storageprep",
    book: "d_",
    name: "Storage Prep Package",
    bestFor: "Before the unit sits for the winter",
    seasonal: "Book Oct–Nov",
    includes: ["Exterior Wash", "Ceramic Sealant", "UV Protectant"],
    listPrice: 41.5,
    price: 34,
    unit: "/ft",
    save: "18%",
  },
  {
    id: "oxiseal",
    book: "pP",
    assessment: true,
    name: "Oxidation Removal + Ceramic Sealant",
    bestFor: "Light or early-stage oxidation",
    roof: true,
    oxidation: "Machine cut & polish for light oxidation",
    includes: ["Oxidation Removal", "Ceramic Sealant"],
    listPrice: 82.0,
    price: 69,
    unit: "/ft",
    save: "16%",
  },
  {
    id: "fullrestore",
    book: "m6",
    assessment: true,
    name: "Full Restoration Package",
    bestFor: "Heavy oxidation or older gelcoat",
    roof: true,
    oxidation: "3-stage sand-down, then cut & polish",
    popular: true,
    /** Includes the sand-down, which is not sold separately, so there is no list price to compare. */
    includes: ["Oxidation Removal", "Ceramic Sealant", "UV Protectant"],
    price: 95,
    unit: "/ft",
  },
];

// ---------- RV PPF ----------
export const RV_PPF = [
  { name: "Front Cap Defender", price: 1499 },
  { name: "Highway Shield", price: 2299, popular: true },
  { name: "Full Trail Armor", price: 3799 },
  { name: "Showroom Forever", price: 7999 },
];

// ---------- RV RENTAL FLEET ----------
export const RV_FLEET = [
  { name: "Turnover Basic", price: 199, unit: "/unit" },
  { name: "Turnover Plus", price: 349, unit: "/unit" },
  { name: "Seasonal Refresh", price: 749, unit: "/unit" },
];

// ---------- MARINE ----------
// Raised about 25% across the board, owner-approved 31 Dec 2026.
export const MARINE_SERVICES = [
  { name: "Wash & Wax", price: 15, unit: "/ft" },
  { name: "Interior Detail", price: 22, unit: "/ft" },
  { name: "Exterior Polish & Seal", price: 35, unit: "/ft" },
  { name: "Full Interior + Exterior", price: 52, unit: "/ft" },
  { name: "Marine Ceramic Coating", price: 69, unit: "/ft" },
  { name: "Aluminum Pontoon Acid Restoration", price: 375, unit: "/side" },
  { name: "Interior Seat Ceramic Coating", price: 795, unit: "+" },
];

// ---------- HEADLIGHT RESTORATION ----------
/** Per pair of headlights. Standalone visit, or added to a detail booking at the add-on rate. */
export const HEADLIGHT_RESTORATION = {
  standalone: 140,
  addOn: 90,
  /** Fog light pair, added to a headlight restoration. Owner-approved Oct 2026. */
  fogLights: 60,
  time: "45 min",
  /** Fieldd shortlink key for the standalone visit (fog lights are its only add-on). */
  book: "um" as FielddKey,
};

// ---------- ADD-ONS ----------
export const ADDONS = [
  { name: "Strong Odour Removal", price: 85, time: "15 min attended" },
  { name: "Ceramic Sealant Upgrade", price: 110, time: "20 min" },
  { name: "Clay Bar Treatment", price: 120, time: "45 min" },
  { name: "Tree Sap Removal", price: 75, time: "20 min" },
  { name: "Headliner Cleaning", price: 75, time: "30 min" },
  { name: "Headlight Restoration", price: HEADLIGHT_RESTORATION.addOn, time: HEADLIGHT_RESTORATION.time },
  { name: "Engine Bay Detail", price: 50, time: "15 min" },
  { name: "Extra Set of Carpets / Mats", price: 50, time: "20 min" },
  { name: "Trunk Deep Clean", price: 30, time: "20 min" },
  { name: "Excessively Soiled Interior", price: 135, time: "1 hr" },
  { name: "Full Body Polish — Sedan / Mid SUV", price: 299, time: "2.5 hrs" },
  { name: "Full Body Polish — Truck / Van / Large SUV", price: 355, time: "3 hrs" },
  { name: "Interior Leather Ceramic UV — Sedan / Mid SUV", price: 265, time: "1 hr" },
  { name: "Interior Leather Ceramic UV — Truck / Van / SUV", price: 320, time: "1 hr" },
];

export const PET_HAIR_TIERS = [
  { label: "Light — surface hair, one row", price: 60 },
  { label: "Moderate — embedded, full cabin", price: 95 },
  { label: "Heavy — matted, seats + trunk", price: 140 },
];

// ---------- CONDITION ADJUSTMENTS (chosen by the customer at booking) ----------
export const CONDITION_TIERS = [
  { label: "Normal use", price: 0 },
  { label: "Kids, pets or a work truck", price: 75 },
  { label: "It's rough — be honest with us", price: 135 },
];

// ---------- MOBILE SERVICE FEE ----------
/**
 * Charged once per mobile visit, by straight-line distance from the Airdrie shop. Same rules as the
 * Hub (`src/lib/mobile-fee.ts` there), which decides the fee at booking. Change both together.
 * No fee at the shop. Xpress Pass members never pay it.
 */
export const MOBILE_FEE_FREE_KM = 10;
/** `beyond` applies past the last band, to the edge of the service area. */
export const MOBILE_FEE_BANDS = { upTo: [{ km: 20, fee: 20 }, { km: 35, fee: 30 }], beyond: 40 } as const;
/** "$20 to $40" */
export const MOBILE_FEE_RANGE = `$${MOBILE_FEE_BANDS.upTo[0].fee} to $${MOBILE_FEE_BANDS.beyond}`;

// ---------- XPRESS PASS (membership) ----------
/**
 * Owner-approved Nov 2026. Two tiers on a 12-month term, billed monthly. Each tier bundles included
 * visits, standing discounts and perks (AMA / Costco style), instead of mapping to one package.
 * Monthly price is per vehicle class; a second vehicle on the same membership is a flat add-on.
 */
export type PassTierId = "silver" | "gold";
export type PassItemId = "insideOut" | "deepClean" | "upkeep" | "headlights" | "headlightsUv" | "glassCeramic" | "engineBay";

export type HubBookOptions = {
  source: string;
  /** Site size id (sedan, suv, minivan, truck, car) or a hub size; sent as the hub size. */
  size?: string;
  service?: string;
  promo?: string;
  pass?: PassTierId;
};

/**
 * Pure hub URL builder: /book?size=&service=&promo=&pass=&utm_source=website&utm_campaign=<source>.
 * This is the plain page link (no-JS and failed-script fallback). The embed kit adds embed=1
 * itself when it opens the same booking on our page. Never put names, emails or phone numbers here.
 */
export const buildHubBookUrl = (origin: string, o: HubBookOptions): string => {
  const q = new URLSearchParams();
  const size = toHubSize(o.size);
  if (size) q.set("size", size);
  if (o.service) q.set("service", o.service);
  if (o.promo) q.set("promo", o.promo);
  if (o.pass) q.set("pass", o.pass);
  q.set("utm_source", "website");
  q.set("utm_campaign", o.source);
  return `${origin.replace(/\/$/, "")}/book?${q.toString()}`;
};

/**
 * Hub booking link, or null while HUB_BOOKING_ORIGIN is null (callers then fall back to Fieldd).
 * The hub validates the promo code itself and ignores anything it cannot match.
 */
export const hubBookUrl = (o: HubBookOptions): string | null => {
  if (!HUB_BOOKING_ORIGIN) return null;
  return buildHubBookUrl(HUB_BOOKING_ORIGIN, o);
};

/**
 * The booking link for one site package: the hub when it sells it, else the Fieldd link.
 * `key` is a HUB_SERVICE key ("auto:showroom"); `fieldd` the package's Fieldd key or URL.
 */
export const bookingHref = (
  key: string,
  fieldd: FielddKey | null | undefined,
  o: { source: string; size?: string; promo?: string },
): string | null => {
  const service = HUB_SERVICE[key];
  const hub = service ? hubBookUrl({ ...o, service }) : null;
  return hub ?? (fieldd ? fielddUrl(fieldd) : null);
};

/** Plain hub booking (no package): general "Book online" CTAs. */
export const hubGeneralBookUrl = (source: string): string | null => hubBookUrl({ source });

/** Hub gift card shop, framed on /gift-cards. Null = keep the Fieldd purchase page. */
export const HUB_GIFT_URL: string | null = HUB_ORIGIN_NORMALIZED ? `${HUB_ORIGIN_NORMALIZED}/gift?embed=1` : null;
export const FIELDD_GIFT_URL = `${BOOKING_URL}gift-cards/purchase`;

export const PASS_TERM_MONTHS = 12;
export const PASS_EARLY_EXIT_FEE = 99;

export const XPRESS_PASS = [
  {
    id: "silver" as PassTierId,
    name: "Silver",
    monthly: { sedan: 79, suv: 89, minivan: 99, truck: 99 } as Record<PassSizeId, number>,
    secondVehicle: 60,
    detailDiscount: 15,
    addOnDiscount: 15,
    protectionDiscount: 0,
    bookingWindowHrs: 72,
    included: [
      { item: "insideOut" as PassItemId, qty: 4 },
      { item: "headlights" as PassItemId, qty: 1 },
      { item: "engineBay" as PassItemId, qty: 2 },
    ],
  },
  {
    id: "gold" as PassTierId,
    name: "Gold",
    popular: true,
    monthly: { sedan: 149, suv: 164, minivan: 179, truck: 179 } as Record<PassSizeId, number>,
    secondVehicle: 120,
    detailDiscount: 20,
    addOnDiscount: 20,
    protectionDiscount: 10,
    bookingWindowHrs: 48,
    included: [
      { item: "deepClean" as PassItemId, qty: 4 },
      { item: "upkeep" as PassItemId, qty: 4 },
      { item: "headlightsUv" as PassItemId, qty: 1 },
      { item: "glassCeramic" as PassItemId, qty: 1 },
      { item: "engineBay" as PassItemId, qty: 2 },
    ],
  },
];

const pkgPrice = (id: string, size: PassSizeId) => AUTO_PACKAGES.find((p) => p.id === id)?.price[size] ?? 0;

/** Regular value of one included item for a vehicle class, from the published price lists. */
export const passItemValue = (item: PassItemId, size: PassSizeId): number => {
  switch (item) {
    case "insideOut": return pkgPrice("refresh", size);
    case "deepClean": return pkgPrice("showroom", size);
    case "upkeep": return pkgPrice("maintain", size);
    case "headlights":
    case "headlightsUv": return HEADLIGHT_RESTORATION.standalone;
    case "glassCeramic": return GLASS_CERAMIC_VALUE;
    case "engineBay": return ADDONS.find((a) => a.name === "Engine Bay Detail")?.price ?? 0;
  }
};

/** Included visits per year (each one has no mobile fee; its value depends on distance, so it is left out of the totals). Engine bay and headlights ride along on a visit. */
export const passVisitsPerYear = (tier: (typeof XPRESS_PASS)[number]) =>
  tier.included.filter((i) => ["insideOut", "deepClean", "upkeep"].includes(i.item)).reduce((n, i) => n + i.qty, 0);

/** Annual value vs. annual price for one vehicle, used for the "you get back" line. */
export const passAnnualValue = (tierId: PassTierId, size: PassSizeId) => {
  const tier = XPRESS_PASS.find((t) => t.id === tierId)!;
  const items = tier.included.map((i) => ({ ...i, value: passItemValue(i.item, size) * i.qty }));
  const included = items.reduce((n, i) => n + i.value, 0);
  const cost = tier.monthly[size] * PASS_TERM_MONTHS;
  return { items, included, cost, net: included - cost };
};

/** Lowest per-add-on discount across tiers (detailing page footnote). */
export const PASS_ADDON_DISCOUNT = Math.min(...XPRESS_PASS.map((t) => t.addOnDiscount));
export const PASS_MAX_DETAIL_DISCOUNT = Math.max(...XPRESS_PASS.map((t) => t.detailDiscount));
export const PASS_MIN_DETAIL_DISCOUNT = Math.min(...XPRESS_PASS.map((t) => t.detailDiscount));


/**
 * Member price per tier for a regular (non member-only) package at a vehicle size.
 * Member-only Upkeep returns its fixed member price for both tiers.
 */
export const memberPricesFor = (pkg: AutoPackage, size: VehicleSizeId): Record<PassTierId, number> | undefined => {
  const regular = pkg.price[size];
  if (regular === undefined) return undefined;
  if (pkg.memberOnly) return { silver: UPKEEP_MEMBER_PRICE[size], gold: UPKEEP_MEMBER_PRICE[size] };
  return Object.fromEntries(XPRESS_PASS.map((t) => [t.id, Math.round(regular * (1 - t.detailDiscount / 100))])) as Record<PassTierId, number>;
};
// NO 6-MONTH TIER. Do not add one.

// ---------- CAR PPF ----------
/**
 * Car paint protection film coverage packages (/paint-protection-film).
 * Prices per size class, from the Dec 2026 pricing review. Exotics are quoted.
 */
/** `book`: Fieldd booking links per size (Discounts > QR codes "Website - PPF ..."). Exotic is quote only. */
export const CAR_PPF = [
  { id: "partial-front", book: { car: "https://fieldd.me/q/TXbFH", suv: "https://fieldd.me/q/Uy-7D", truck: "https://fieldd.me/q/nNc6m" }, name: "Partial", prices: { car: 749, suv: 829, truck: 879 }, time: "1 day", forWho: "Daily drivers that see city streets more than highways.", covers: ["Front bumper", "Leading half of the hood", "Leading half of the front fenders", "Mirror caps"] },
  { id: "full-front", book: { car: "https://fieldd.me/q/Y54l-", suv: "https://fieldd.me/q/9Syk5", truck: "https://fieldd.me/q/aAQ5C" }, name: "Full Front", prices: { car: 1499, suv: 1649, truck: 1749 }, popular: true, time: "1 day", forWho: "Highway commuters and new vehicles. No seam line on the hood.", covers: ["Front bumper", "Full hood", "Full front fenders", "Headlights", "Mirror caps", "A-pillars and roof leading edge"] },
  { id: "track-pack", book: { car: "https://fieldd.me/q/fzSWz", suv: "https://fieldd.me/q/fYq7-", truck: "https://fieldd.me/q/k5EKj" }, name: "Track", prices: { car: 1999, suv: 2199, truck: 2299 }, time: "1–2 days", forWho: "Gravel roads, mountain trips and lowered or performance cars.", covers: ["Everything in Full Front", "Rocker panels", "Lower door impact areas", "Rear wheel impact areas", "Door cups and luggage strip"] },
  { id: "full-vehicle", book: { car: "https://fieldd.me/q/8kkMR", suv: "https://fieldd.me/q/zvwBH", truck: "https://fieldd.me/q/N_2qQ" }, name: "Full Coverage", prices: { car: 4999, suv: 5499, truck: 5999 }, time: "2–3 days", forWho: "Collector, exotic and long-term vehicles.", covers: ["Every painted panel", "Headlights and mirror caps", "Door cups", "Wrapped edges wherever the panel allows"] },
];

/**
 * Package prices for the other two film brands, same coverage and vehicle sizes as CAR_PPF.
 * CAR_PPF.prices are the SunTek prices and the only ones bookable online; The Vault and STEK
 * are quoted from these numbers and confirmed before booking. Proposed 31 Dec 2026.
 */
export const CAR_PPF_BRAND_PRICES = {
  vault: { "partial-front": { car: 689, suv: 759, truck: 809 }, "full-front": { car: 1349, suv: 1499, truck: 1549 }, "track-pack": { car: 1799, suv: 1949, truck: 2049 }, "full-vehicle": { car: 4449, suv: 4899, truck: 5349 } },
  stek: { "partial-front": { car: 869, suv: 959, truck: 999 }, "full-front": { car: 1799, suv: 1999, truck: 2099 }, "track-pack": { car: 2399, suv: 2649, truck: 2799 }, "full-vehicle": { car: 5999, suv: 6599, truck: 7199 } },
} as const;
export type PpfFilmBrand = "vault" | "suntek" | "stek";
export type CarPpfPricedSize = "car" | "suv" | "truck";
/** Price of a CAR_PPF package in a given film brand and vehicle size. */
export const carPpfBrandPrice = (brand: PpfFilmBrand, pkg: (typeof CAR_PPF)[number], size: CarPpfPricedSize) =>
  brand === "suntek" ? pkg.prices[size] : CAR_PPF_BRAND_PRICES[brand][pkg.id][size];
/** Lowest package price for a film brand (sedan or coupe). */
export const carPpfBrandFrom = (brand: PpfFilmBrand) => Math.min(...CAR_PPF.map((p) => carPpfBrandPrice(brand, p, "car")));

/**
 * Film add-ons for a single area. `includedIn` lists the CAR_PPF packages that already cover it.
 * Headlights match the hub's "Headlight PPF (pair)" add-on.
 */
export const CAR_PPF_ADDONS = [
  {
    id: "headlights",
    name: "Headlight PPF (pair)",
    price: 149,
    body: "Clear film over both headlight lenses to guard against rock chips and pitting.",
    includedIn: ["full-front", "track-pack", "full-vehicle"],
  },
  {
    id: "door-cups",
    name: "Door cup PPF (set of 4)",
    price: 99,
    body: "Film behind each door handle, where rings, keys and fingernails mark the paint.",
    includedIn: ["track-pack", "full-vehicle"],
  },
] as const;

/** Vehicle size classes for car PPF. Prices per class live on each package in CAR_PPF. */
export const CAR_PPF_SIZES = [
  { id: "car", label: "Sedan / Coupe", examples: "Civic, Model 3, Mazda 3, BMW 4 Series" },
  { id: "suv", label: "SUV / Crossover", examples: "Audi Q5, RAV4, CR-V, Model Y" },
  { id: "truck", label: "3-Row / Pickup", examples: "F-150, Silverado, RAM, Tahoe, Highlander" },
  /** Quote only: no published prices. The page recommends Full Coverage and a call for custom coverage. */
  { id: "exotic", label: "Exotic", examples: "Ferrari, Lamborghini, McLaren, Porsche GT cars", quoteOnly: true },
] as const;

export type CarPpfSizeId = (typeof CAR_PPF_SIZES)[number]["id"];

export type PricedPpfSize = Exclude<CarPpfSizeId, "exotic">;
/** Package price for a size class. Exotics are quoted, so they fall back to the car price for sorting and tracking only. */
export const carPpfPrice = (p: (typeof CAR_PPF)[number], size: CarPpfSizeId): number => p.prices[size === "exotic" ? "car" : size];
/** Lowest published car PPF price. */
export const CAR_PPF_FROM = Math.min(...CAR_PPF.map((p) => p.prices.car));

// ---------- WINDSHIELD PPF ----------
/** Windshield PPF by vehicle size. */
export const WINDSHIELD_PPF = [
  { id: "compact", label: "Compact / Sedan", book: "ed", price: 479, installTime: "2–3 hrs", examples: "Civic, Corolla, Mazda 3, Model 3" },
  { id: "midsize", label: "Midsize SUV / Crossover", book: "l0", price: 579, installTime: "3–4 hrs", examples: "RAV4, CR-V, Tucson, Model Y, Outback" },
  { id: "fullsize", label: "Full-size SUV / Truck", book: "DL", price: 679, installTime: "3–4 hrs", examples: "F-150, Silverado, Tahoe, RAM 1500, F-250/350" },
];

/** Off ExoShield GT3+ when it is added to any car PPF package. */
export const WINDSHIELD_WITH_PPF_OFF = 100;

// ---------- ULTRA WINDSHIELD FILM: RV AND HEAVY-DUTY ----------
/**
 * ExoShield ULTRA (8 mil) is reserved for RVs, vans and heavy-duty work. GT3+ stays on the
 * automotive page. Priced flat per windshield, since the glass follows the chassis, not the
 * unit's length: a 24 ft and a 32 ft Class C on the same Ford E-450 share one windshield.
 * Owner-approved Nov 2026. Film cost: ULTRA 48" x 25' $795 CAD, 48" x 100' $2,575 CAD
 * (ExoShield partner portal, Nov 2026).
 */
export const RV_WINDSHIELD_ULTRA = [
  {
    id: "van",
    label: "Class B, Class C and work vans",
    examples: "Sprinter, Transit, ProMaster, Ford E-450 and Chevy 4500 cutaways",
    price: 1029,
    from: false,
    installTime: "4–5 hrs",
    book: "9M" as string | null,
    note: "Mobile, at your driveway or storage lot",
  },
  {
    id: "class-a",
    label: "Class A, two-piece windshield",
    examples: "Most gas and diesel pushers with a centre divider",
    price: 1899,
    from: true,
    installTime: "1 day",
    book: "https://fieldd.me/q/5QXnd" as string | null,
    note: "Mobile, at your storage lot or campsite",
  },
  {
    id: "quote",
    label: "One-piece Class A, Super C and coaches",
    examples: "Panoramic one-piece glass, Freightliner Super C, buses",
    price: null as number | null,
    from: false,
    installTime: "1–2 days",
    book: null as string | null,
    note: "Quoted from photos or a free look",
  },
] as const;

/** Heavy-duty and fleet ULTRA pricing, shown on /fleet. */
export const HEAVY_DUTY_ULTRA = [
  { id: "hd-pickup", label: "HD pickups", examples: "F-250/350, RAM 2500/3500, Silverado and Sierra HD", price: 829, unit: "per windshield", from: false, book: "https://fieldd.me/q/bMeLP", cta: "Book" },
  { id: "van", label: "Work vans and cutaways", examples: "Sprinter, Transit, ProMaster, E-450 box trucks", price: 1029, unit: "per windshield", from: false, book: "9M", cta: "Book" },
  { id: "equipment", label: "Equipment cab glass", examples: "Excavators, loaders, dozers, tractors", price: 449, unit: "per glass panel", from: true, book: "https://fieldd.me/q/E-QIe", cta: "Book a free look" },
  { id: "semi", label: "Semis and medium-duty", examples: "Two-piece and one-piece truck glass", price: null as number | null, unit: "quoted", from: false, book: "https://fieldd.me/q/E-QIe", cta: "Book a free look" },
] as const;

/**
 * Motorhome windshield replacement costs for the RV windshield section. USD sources converted at
 * USD_TO_CAD. Re-check when prices change (last checked Nov 2026).
 */
export const RV_WINDSHIELD_REPLACEMENT_COSTS = [
  {
    what: "Class A windshield replacement, 2026",
    cad: "$5,440–$11,560",
    note: "US$4,000–$8,500+",
    source: "Fit Protection",
    url: "https://fitprotection.com/blogs/news/rv-windshield-replacement-cost",
  },
  {
    what: "Class A windshield, paid by an owner in Canada",
    cad: "$5,500",
    note: "After three quotes of $7,200 and up",
    source: "Jayco Owners Forum",
    url: "https://www.jaycoowners.com/threads/precept-windshield.572697/",
  },
  {
    what: "Half of a two-piece Class A windshield, Alberta and Saskatchewan",
    cad: "About $1,800 per half",
    note: "Owner report, three replacements",
    source: "iRV2 Forums",
    url: "https://www.irv2.com/threads/class-a-windshields.1914331/",
  },
  {
    what: "Class C motorhome windshield replacement, 2026",
    cad: "$2,450–$4,760",
    note: "US$1,800–$3,500",
    source: "Fit Protection",
    url: "https://fitprotection.com/blogs/news/rv-windshield-replacement-cost",
  },
] as const;

/**
 * What a windshield replacement costs, for the "pays for itself" section on /windshield-ppf.
 * Every figure must link to its source. Re-check these when prices change (last checked Nov 2026).
 */
export const USD_TO_CAD = 1.36;
const usd = (n: number) => Math.round((n * USD_TO_CAD) / 10) * 10;
export const WINDSHIELD_REPLACEMENT_COSTS = [
  {
    what: "Tesla Model Y windshield, Tesla Service quote",
    cad: `$${usd(1337.85).toLocaleString("en-CA")}`,
    note: "US$1,337.85",
    source: "InsideEVs",
    url: "https://insideevs.com/news/425374/video-tesla-model-y-windshield-replacement-cost/",
  },
  {
    what: "Windshield with camera calibration, Canada",
    cad: "$900–$1,400",
    source: "isure insurance brokers",
    url: "https://isure.ca/inews/does-your-insurance-cover-a-cracked-windshield/",
  },
  {
    what: "Tesla Model 3 or Y windshield, part only",
    cad: `$${usd(900).toLocaleString("en-CA")}`,
    note: "US$900",
    source: "Drive Tesla Canada",
    url: "https://driveteslacanada.ca/news/tesla-introduces-affordable-windshield-protection-plan-in-the-u-s/",
  },
  {
    what: "Average camera-equipped vehicle, 10,000 quotes",
    cad: `$${usd(766).toLocaleString("en-CA")}`,
    note: "US$766",
    source: "Glass.com",
    url: "https://www.glass.com/info/how-much-does-windshield-replacement-cost/",
  },
  {
    what: "Camera recalibration alone, Canada",
    cad: "$200–$400",
    source: "isure insurance brokers",
    url: "https://isure.ca/inews/does-your-insurance-cover-a-cracked-windshield/",
  },
] as const;

/** ExoShield films. GT3+ is the automotive film; ULTRA is sold on RVs, vans and heavy-duty (above). */
export const WINDSHIELD_ULTRA_UPGRADE = 150;
export const WINDSHIELD_FILMS = [
  {
    id: "gt3",
    name: "ExoShield GT3+",
    tag: "Everyday",
    bestFor: "Daily drivers, city and highway commutes",
    body: "ExoShield's flagship film and the one for most daily drivers. A 5 mil PET film with a nanoceramic hardcoat that resists wiper scratching and stays optically clear.",
    highlights: ["5 mil PET with nanoceramic scratch resistance", "Optically clear, no effect on ADAS cameras or HUDs", "3-year ExoShield limited warranty"],
    upgrade: 0,
  },
  {
    id: "ultra",
    name: "ExoShield ULTRA",
    tag: "Max impact",
    bestFor: "Motorhomes, vans, heavy-duty trucks and equipment",
    body: "ExoShield's heavy-duty film. At 8 mil it is 60% thicker than GT3+, built for flatter, upright glass where rocks hit hardest.",
    highlights: ["8 mil PET, 60% thicker than GT3+", "Built for motorhomes, vans, HD trucks and equipment", "3-year ExoShield limited warranty"],
    upgrade: WINDSHIELD_ULTRA_UPGRADE,
  },
] as const;

// ---------- TRAINING ----------
/**
 * Course list for /training and /training/signup. Claims here must be true:
 * Every graduate is certified by Xpress (TRAINING_CERTIFICATION in copy.ts).
 * `hubCourse` is the course id in the hub catalog (booked at /book/course); `book` is the old
 * Fieldd link, used only while HUB_BOOKING_ORIGIN is null.
 */
export const TRAINING = [
  {
    id: "detailing-fundamentals",
    hubCourse: "course-fundamentals",
    name: "Detailing Fundamentals",
    price: 449,
    /** Fieldd > Training Courses (1-on-1). Books 9 AM to 5 PM at the Airdrie shop. */
    book: "https://fieldd.me/q/75Uzy",
    duration: "1 day",
    schedule: "1 day, 6–8 hours",
    level: "Beginner",
    prerequisite: "None",
    forWho: "Beginners who want to learn proper detailing from the ground up.",
    includes: [
      "Interior deep cleaning and hot-water extraction",
      "Exterior wash, clay bar and decontamination",
      "Product selection and dilution ratios",
      "Paint-safe washing technique",
      "Wheels, tires, leather and fabric care",
      "Pricing and startup basics",
    ],
  },
  {
    id: "paint-correction",
    hubCourse: "course-correction",
    name: "Paint Correction Mastery",
    price: 899,
    /** Books Day 1 (9 AM to 5 PM); Day 2 runs the next day and is confirmed by us. */
    book: "https://fieldd.me/q/w_cb9",
    duration: "2 days",
    schedule: "2 days, 6–8 hours each day",
    level: "Intermediate",
    prerequisite: "Detailing experience or Detailing Fundamentals",
    forWho: "Detailers ready to add machine correction to their services.",
    includes: [
      "Paint thickness measurement and assessment",
      "Single-stage and multi-stage correction",
      "Rotary and dual-action polisher technique",
      "Compound, polish and pad selection",
      "Swirl, scratch and oxidation removal",
      "Wet sanding fundamentals",
    ],
  },
  {
    id: "correction-ceramic",
    hubCourse: "course-correction-ceramic",
    name: "Paint Correction Mastery + Ceramic",
    price: 1250,
    /** Struck-through anchor: the two halves priced separately. */
    compareAt: 1498,
    /** Fieldd > Training Courses: correction + ceramic combo. Day 2 runs the next day and is confirmed by us. */
    book: "https://fieldd.me/q/QW5E2",
    duration: "2 days",
    schedule: "2 days, 8 hours each day",
    level: "Intermediate",
    prerequisite: "Detailing experience or Detailing Fundamentals",
    forWho: "Everything in Paint Correction Mastery, plus ceramic coating from prep to cure, so you can sell both on the same job.",
    includes: [
      "Everything in Paint Correction Mastery",
      "Surface prep and panel wipe before coating",
      "Coating application across several product lines",
      "Curing, environment and layering",
      "Maintenance coatings and aftercare",
      "Setting client expectations",
    ],
  },
  {
    id: "ppf-installation",
    hubCourse: "course-ppf",
    name: "PPF Installation",
    price: 1950,
    /**
     * Fieldd > Training Courses (1-on-1) > "PPF Installation Course (3 days)" (QR "Website - PPF Installation Course").
     * Books Day 1; Days 2 and 3 are confirmed by us. The Windshield Film Module is an option on the hub course page.
     */
    book: "https://fieldd.me/q/msgfa" as string | null,
    /** Full course page. */
    page: "/training/ppf-installation",
    duration: "3 days",
    schedule: "3 days, 6–8 hours each day",
    level: "Advanced",
    prerequisite: "Detailing experience; correction experience helps",
    forWho: "Detailers ready to add paint protection film, one of the highest-ticket services in detailing.",
    includes: [
      "SunTek film types, finishes and warranties",
      "Paint inspection, decontamination and prep for film",
      "DigiCut pattern software and plotter cutting",
      "Slip and tack solutions, squeegee technique",
      "Bumpers, hoods, fenders, headlights and mirror caps",
      "Stretching, corners, relief cuts and wrapped edges",
      "Fixing lift lines, fingers and contamination",
      "Quoting PPF jobs and client handover",
    ],
    /** Optional add-on, owner-approved Dec 18 2026. Not part of The Pro Path bundle price. */
    addOn: {
      id: "windshield-film",
      name: "Windshield Film Module",
      price: 800,
      schedule: "Adds 1 extra day, 4–6 hours",
    },
  },
];

/** "Learn it all": Fundamentals + Correction & Ceramic + PPF at one price. Struck-through total uses each course's compareAt or price. */
export const TRAINING_PRO = (() => {
  const ids = ["detailing-fundamentals", "correction-ceramic", "ppf-installation"];
  const courses = ids.map((id) => TRAINING.find((c) => c.id === id)!);
  const compareAt = courses.reduce((sum, c) => sum + (c.compareAt ?? c.price), 0);
  const price = 3100;
  return {
    id: "pro-path",
    hubCourse: "course-pro-bundle",
    /** No Fieldd service: without the hub this falls back to the seat request form. */
    book: null as string | null,
    name: "The Pro Path",
    courses,
    price,
    compareAt,
    savings: compareAt - price,
    duration: "6 days",
    schedule: "6 days across three courses",
  };
})();

/** Option on the hub's PPF Installation course (TRAINING addOn "windshield-film"). */
export const HUB_COURSE_WINDSHIELD_OPTION = "windshield-module";

/**
 * Pure hub course link: /book/course?course=<hub course id>&option=&utm_source=website&utm_campaign=<source>.
 * A plain page link. Never put names, emails or phone numbers here.
 */
export const buildHubCourseUrl = (origin: string, o: { course: string; source: string; option?: string }): string => {
  const q = new URLSearchParams();
  q.set("course", o.course);
  if (o.option) q.set("option", o.option);
  q.set("utm_source", "website");
  q.set("utm_campaign", o.source);
  return `${origin.replace(/\/$/, "")}/book/course?${q.toString()}`;
};

/** Course booking link: the hub course page with the course chosen, else the Fieldd link while the hub is off. */
export const trainingBookUrl = (
  c: { hubCourse: string; book: string | null },
  o: { source?: string; option?: string } = {},
): string | null =>
  HUB_BOOKING_ORIGIN
    ? buildHubCourseUrl(HUB_BOOKING_ORIGIN, { course: c.hubCourse, source: o.source ?? "training", option: o.option })
    : c.book ? fielddUrl(c.book) : null;

/** Training seat terms. Shown on /training/signup and in Terms of Service section 12. */
export const TRAINING_TERMS = {
  /** No deposit: a card on file holds the seat. */
  classSize: "1-on-1",
  rescheduleDays: 7,
};

// ---------- GIFT CARDS ----------
/** Preset amounts on the hub gift card page (Hub > Settings, Dec 2026). Custom amounts are also allowed there. */
export const GIFT_CARD_TIERS = [100, 150, 250, 500];

/**
 * Holiday bonus card: buy a card at or above `min`, get a separate bonus card worth `bonus`,
 * emailed to the buyer within `deliveryHours`. Issued manually in Fieldd.
 */
export const GIFT_CARD_BONUS = {
  /** December 24, 2026 at 11:59 PM MT. */
  deadline: Date.parse("2026-12-25T06:59:59Z"),
  deliveryHours: 24,
  tiers: [
    { min: 250, bonus: 50 },
  ],
} as const;

/** Bonus card value for a purchase amount (0 below the first tier). */
export const giftCardBonusFor = (amount: number): number =>
  GIFT_CARD_BONUS.tiers.reduce((bonus, tier) => (amount >= tier.min ? tier.bonus : bonus), 0 as number);

// ---------- CONSTANTS ----------
export const SERVICE_AREAS = ["Calgary", "Airdrie", "Cochrane", "Chestermere", "Okotoks", "Rocky View County"];
export const PHONE = "587-500-4523";
export const EMAIL = "support@xpressautodetail.ca";
export const REVIEW_COUNT = 116; // Google Maps, Sept 30 2026
/** Kept for internal reference only. The site advertises five-star count, not the average. */
export const REVIEW_SCORE = 4.8;
/** Public review claim. Verified by owner: 100+ five-star Google reviews. */
export const FIVE_STAR_REVIEWS = "100+";

/** Season volume, verified by owner (2026 season). */
export const SEASON_STATS = { cars: "300+", rvs: "40+" };

// ---------- FINANCING ----------
/**
 * Third-party consumer financing for RV restoration work.
 * `lender` / `applyUrl` stay null until a provider agreement is signed.
 * While null, the CTA routes to the assessment form instead of an application.
 * `representativeApr` must be replaced with the signed lender's representative rate —
 * Alberta cost-of-credit disclosure requires APR, term and total cost beside any payment figure.
 */
export const FINANCING = {
  lender: null as string | null,
  applyUrl: null as string | null,
  representativeApr: 19.99,
  terms: [12, 24, 36, 48, 60],
  defaultTerm: 24,
  minAmount: 1000,
};

/**
 * True only once a lender agreement is signed and an application URL exists.
 * While false, the site says "coming soon" and shows no payment figures, APR or estimator.
 */
export const FINANCING_LIVE = FINANCING.lender !== null && FINANCING.applyUrl !== null;

/** Standard amortized monthly payment. */
export const monthlyPayment = (principal: number, aprPct: number, months: number) => {
  const r = aprPct / 100 / 12;
  if (r === 0) return principal / months;
  return (principal * r) / (1 - Math.pow(1 + r, -months));
};
export const HOURS = "Monday–Sunday, 9:00 AM – 5:00 PM";

/** Money formatter — whole dollars unless cents are meaningful. */
export const money = (n: number) =>
  `$${n % 1 === 0 ? n.toLocaleString("en-CA") : n.toFixed(2)}`;
