import logo from "@/assets/xpress-logo-vector.svg";
import type { PassTierId } from "@/data/pricing";

/** Sample member shown on the site. Not a real customer; the barcode encodes the sample number. */
const SAMPLE = { name: "Jordan Lee", vehicle: "2022 Ford F-150", since: "Member since 2026", number: "0000 1234 5678" };
const BARCODE =
  "M0 0H2V30H0ZM3 0H4V30H3ZM6 0H9V30H6ZM11 0H13V30H11ZM14 0H16V30H14ZM18 0H20V30H18ZM22 0H24V30H22ZM25 0H27V30H25ZM29 0H31V30H29ZM33 0H34V30H33ZM35 0H37V30H35ZM39 0H42V30H39ZM44 0H45V30H44ZM48 0H49V30H48ZM50 0H52V30H50ZM55 0H58V30H55ZM61 0H62V30H61ZM63 0H65V30H63ZM66 0H68V30H66ZM72 0H73V30H72ZM74 0H75V30H74ZM77 0H81V30H77ZM82 0H83V30H82ZM86 0H87V30H86ZM88 0H90V30H88ZM93 0H96V30H93ZM97 0H98V30H97ZM99 0H101V30H99Z";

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
    <path d={BARCODE} transform="translate(576 394) scale(3.762 3.733)" />
    <text x="766" y="550" textAnchor="middle" className="pass-art-line">{SAMPLE.number}</text>
    <rect y="610" width="1012" height="28" className="pass-art-foot" />
  </svg>
);

export default PassCard;
