import brandKls from "@/assets/brand-kls.png";
import brandDirtt from "@/assets/brand-dirtt.png";
import brandSilverhillAcura from "@/assets/brand-silverhill-acura.png";
import brandLandform from "@/assets/brand-landform.png";
import brandNewWestTruck from "@/assets/brand-new-west-truck.png.asset.json";
import brandRanchmans from "@/assets/brand-ranchmans.png.asset.json";
import brandMidas from "@/assets/brand-midas.png";
import brandIntegratedSustainability from "@/assets/brand-integrated-sustainability.png";
import brandCarstar from "@/assets/brand-carstar.webp";

/** `logo` is optional: a partner without a file yet renders as a neutral text label. */
const partners: { name: string; logo?: string }[] = [
  { name: "Integrated Sustainability", logo: brandIntegratedSustainability },
  { name: "KLS Earthworks", logo: brandKls },
  { name: "DIRTT", logo: brandDirtt },
  { name: "Silverhill Acura", logo: brandSilverhillAcura },
  { name: "Landform", logo: brandLandform },
  { name: "New West Truck Centres", logo: brandNewWestTruck.url },
  { name: "Ranchman's", logo: brandRanchmans.url },
  { name: "Midas", logo: brandMidas },
  { name: "CARSTAR", logo: brandCarstar },
];

const CompanyLogos = () => (
  <section className="border-y border-line bg-surface py-10 sm:py-12">
    <div className="shell">
      <h2 className="text-balance text-center font-heading text-lg font-semibold leading-snug tracking-tight text-ink">
        Companies that have trusted us with their vehicles and equipment
      </h2>
      {/* One even row of nine on desktop; three rows of three below that. */}
      <ul className="mt-6 grid grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-9">
        {partners.map((partner) => (
          <li
            key={partner.name}
            className="flex h-14 items-center justify-center rounded-card border border-line bg-canvas px-2 sm:h-20 sm:px-4"
          >
            {partner.logo ? (
              <img
                src={partner.logo}
                alt={`${partner.name}, commercial detailing client`}
                loading="lazy"
                className="max-h-8 w-auto max-w-[88%] object-contain sm:max-h-10 opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0"
              />
            ) : (
              <span className="font-heading text-sm font-semibold uppercase tracking-[0.1em] text-muted-ink opacity-80 sm:text-base">
                {partner.name}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default CompanyLogos;
