import logoSilver from "@/assets/xpress-logo-white-blue.svg";
import logoGold from "@/assets/xpress-logo-white-gold.svg";
import type { PassTierId } from "@/data/pricing";

/** White copies of public/xpress-logo-dark.png, traced to vector. "Detailing" takes the tier's accent. */
const LOGO: Record<PassTierId, string> = { silver: logoSilver, gold: logoGold };

/**
 * The Xpress Pass card, one per tier: navy with the X from the logo blown up in silver or gold.
 * Flat printed artwork (members don't get a metal card, so nothing here should look brushed or
 * embossed). Colours: `.pass-art` in index.css, which also rounds the corners.
 */
const PassCard = ({ tier, name, className = "" }: { tier: PassTierId; name: string; className?: string }) => (
  <svg viewBox="0 0 856 540" role="img" aria-label={`Xpress Pass ${name} card`} data-tier={tier} className={`pass-art ${className}`}>
    <rect width="856" height="540" className="pass-art-base" />
    <path d="M997 0H1121L463 540H339Z" className="pass-art-x-back" />
    <path d="M361 0H521L1099 540H939Z" className="pass-art-x-front" />
    <image href={LOGO[tier]} x="48" y="48" width="310" height="102.2" />
    <text x="52" y="424" className="pass-art-label">Xpress Pass</text>
    <text x="50" y="488" className="pass-art-tier">{name}</text>
  </svg>
);

export default PassCard;
