import logo from "@/assets/xpress-logo-vector.svg";
import type { PassTierId } from "@/data/pricing";

/** Sample member shown on the site. Not a real customer. */
const SAMPLE = { name: "Valued Customer", vehicle: "2022 Ford F-150", since: "Member since 2026", number: "0000 1234 5678" };

/**
 * The Xpress Pass membership card, one per tier. Same layout as the editable Canva design
 * "Xpress Pass membership cards - Silver and Gold": white plastic card, logo, tier band, member details.
 * Members don't get a metal card, so keep the fills flat. Colours: `.pass-art` in index.css.
 */
const PassCard = ({ tier, name, className = "" }: { tier: PassTierId; name: string; className?: string }) => (
  <svg viewBox="0 0 1012 638" role="img" aria-label={`Sample Xpress Pass ${name} member card`} data-tier={tier} className={`pass-art ${className}`}>
    <rect width="1012" height="638" className="pass-art-base" />
    <image href={logo} x="52" y="40" width="516" height="170" />
    <text x="956" y="138" textAnchor="end" className="pass-art-pass">Xpress Pass</text>
    <rect y="244" width="1012" height="112" className="pass-art-band" />
    <text x="56" y="323" className="pass-art-tier">{name} member</text>
    <text x="56" y="438" className="pass-art-name">{SAMPLE.name}</text>
    <text x="56" y="500" className="pass-art-line">{SAMPLE.vehicle}</text>
    <text x="56" y="550" className="pass-art-line">{SAMPLE.since}</text>
    <text x="956" y="550" textAnchor="end" className="pass-art-line">{SAMPLE.number}</text>
    <rect y="610" width="1012" height="28" className="pass-art-foot" />
  </svg>
);

export default PassCard;
