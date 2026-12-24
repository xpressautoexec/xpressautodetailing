import { useId } from "react";
import logoColour from "@/assets/xpress-logo-vector.svg";
import logoInk from "@/assets/xpress-logo-vector-ink.svg";
import type { PassTierId } from "@/data/pricing";

/** Calgary silhouette from src/assets/calgary-skyline.svg (viewBox 0 0 1600 400). */
const SKYLINE =
  "M425 400L429 214L423 214L416 200L414 190L456 190L454 200L447 214L441 214L445 400ZM417 187L453 187L449 176L443 170L427 170L421 176ZM433.5 170L434.3 128L435.7 128L436.5 170ZM520 400L520 196L526 196L526 184L534 184L534 174L560 174L560 184L568 184L568 196L574 196L574 400ZM586 400L586 204L592 204L592 192L600 192L600 182L626 182L626 192L634 192L634 204L640 204L640 400ZM664 400L664 176L690 152L716 152L716 400ZM724 400L724 262L744 244L764 244L764 400ZM800 400L800 186L822 150L850 168L850 400ZM856 400L856 226L880 196L898 208L898 400ZM930 400L930 130Q930 118 942 118L980 118Q992 118 992 130L992 400ZM1022 400L1022 262L1026 262L1026 226L1031 226L1031 192L1036 192L1036 164L1041 164L1041 146L1074 146L1074 170L1078 170L1078 206L1083 206L1083 248L1087 248L1087 400ZM1118 400L1118 142Q1160 116 1206 140L1206 400ZM40 400L40 308L86 308L86 400ZM96 400L96 334L136 334L136 400ZM372 400L372 280L412 280L412 400ZM462 400L462 258L508 258L508 400ZM648 400L648 280L662 280L662 400ZM770 400L770 250L796 250L796 400ZM902 400L902 260L926 260L926 400ZM996 400L996 272L1018 272L1018 400ZM1090 400L1090 282L1114 282L1114 400ZM1214 400L1214 232L1258 232L1258 400ZM1264 400L1264 266L1316 266L1316 400ZM1322 400L1322 214L1362 214L1362 400ZM1368 400L1368 282L1424 282L1424 400ZM1430 400L1430 250L1474 250L1474 400ZM1482 400L1482 304L1540 304L1540 400ZM1546 400L1546 328L1586 328L1586 400ZM150 400L158 352Q170 338 176 330Q250 372 330 330Q338 340 346 352L354 400ZM0 400L0 388L1600 388L1600 400Z";

/** Traced copies of public/xpress-logo-dark.png: full colour on Silver, single ink on Gold. */
const LOGO: Record<PassTierId, string> = { silver: logoColour, gold: logoInk };

/**
 * The Xpress Pass card, one design per tier. Flat printed artwork (members don't get a metal
 * card, so nothing here should look like brushed or embossed metal). Colours: `.pass-art` in index.css.
 */
const PassCard = ({ tier, name, className = "" }: { tier: PassTierId; name: string; className?: string }) => {
  const clip = `pass-${useId().replace(/:/g, "")}`;
  return (
    <svg
      viewBox="0 0 856 540"
      role="img"
      aria-label={`Xpress Pass ${name} card with the Xpress logo and the Calgary skyline`}
      data-tier={tier}
      className={`pass-art ${className}`}
    >
      <defs>
        <clipPath id={clip}>
          <rect width="856" height="540" rx="36" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <rect width="856" height="540" className="pass-art-base" />
        {/* The long slash of the logo's X, blown up */}
        <path d="M600 0H856V22L498 540H226Z" className="pass-art-slash" />
        <path d={SKYLINE} transform="translate(-190 176) scale(.7)" className="pass-art-ink" />
        <rect y="446" width="856" height="94" className="pass-art-ink" />
        <rect y="446" width="856" height="5" className="pass-art-rule" />
        <image href={LOGO[tier]} x="44" y="40" width="470" height="155" />
        <text x="48" y="507" className="pass-art-label">Xpress Pass</text>
        <text x="808" y="509" textAnchor="end" className="pass-art-tier">{name}</text>
      </g>
    </svg>
  );
};

export default PassCard;
