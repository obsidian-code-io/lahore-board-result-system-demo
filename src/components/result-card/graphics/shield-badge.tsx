/*
 * Gold verification shield in the left rail, under "BISE Lahore 2026".
 *
 * Traced off the reference pixels (scan region x 74..157, y 518..594) and normalised into
 * a 58 x 62 user-space box, so one SVG unit renders as exactly one CSS px at the default
 * size. The silhouette is the familiar security-shield: a peaked top with a scooped sweep
 * down to each raised shoulder, near-straight flanks, then a long taper to a point.
 *
 * Reading the scan outward-in there are four rings: a ~5px gold band, a navy gap, a solid
 * gold face, and a check mark cut back out of that face. Both navy areas are true holes —
 * nothing is painted there, so the rail's own gradient shows through and the badge reads
 * as hollow exactly the way the reference does.
 *
 * All ids are hard-coded — this is a Server Component, there is no useId.
 */

/** One cubic per entry (the first entry is the move-to). Scale-agnostic silhouette. */
const SHIELD_CONTOUR: readonly (readonly number[])[] = [
  [29, 0.5],
  [24.9, 4.7, 19.9, 8.6, 14.4, 10.4],
  [9.5, 11.7, 4.5, 10.3, 0.7, 6.6],
  [0, 13.5, 0.5, 19.6, 1.8, 24.5],
  [2.6, 31, 4.4, 38, 6.7, 44],
  [8.6, 48.6, 12.2, 53.4, 17.3, 57.1],
  [21, 59.6, 25, 61.3, 29, 62.2],
  [33, 61.3, 37, 59.6, 40.7, 57.1],
  [45.8, 53.4, 49.4, 48.6, 51.3, 44],
  [53.6, 38, 55.4, 31, 56.2, 24.5],
  [57.5, 19.6, 58, 13.5, 57.3, 6.6],
  [53.5, 10.3, 48.5, 11.7, 43.6, 10.4],
  [38.1, 8.6, 33.1, 4.7, 29, 0.5],
];

/** Centre the contour scales about — the reference's own concentric centre. */
const CX = 29;
const CY = 31.35;

function contour(scale: number): string {
  const sx = (v: number) => (CX + (v - CX) * scale).toFixed(2);
  const sy = (v: number) => (CY + (v - CY) * scale).toFixed(2);
  const parts = SHIELD_CONTOUR.map((seg, i) =>
    i === 0
      ? `M ${sx(seg[0])} ${sy(seg[1])}`
      : `C ${sx(seg[0])} ${sy(seg[1])} ${sx(seg[2])} ${sy(seg[3])} ${sx(seg[4])} ${sy(seg[5])}`,
  );
  return `${parts.join(" ")} Z`;
}

/** Outer band: silhouette with the inner contour punched out by the even-odd rule. */
const BAND = `${contour(1)} ${contour(0.836)}`;

/** Face: the solid inner shield the check is cut from. */
const FACE = contour(0.7);

/**
 * Check-mark centreline. Stroked into the mask, so the join miters on its own.
 * Sized to the scan: ~30% of the badge width, sitting just above the face's centre.
 */
const CHECK = "M 21.7 28.3 L 25.9 37.2 L 36.1 20.8";

export function ShieldBadge({
  width = 58,
  height = 62,
  className,
}: {
  width?: number;
  height?: number;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 58 62"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      style={{ display: "block" }}
    >
      <defs>
        <linearGradient
          id="shield-badge-band-gold"
          gradientUnits="userSpaceOnUse"
          x1="29"
          y1="0"
          x2="29"
          y2="62"
        >
          <stop offset="0" stopColor="var(--gold-hi)" />
          <stop offset="0.5" stopColor="var(--gold)" />
          <stop offset="1" stopColor="var(--gold-lo)" />
        </linearGradient>
        <linearGradient
          id="shield-badge-face-gold"
          gradientUnits="userSpaceOnUse"
          x1="29"
          y1="9"
          x2="29"
          y2="53"
        >
          <stop offset="0" stopColor="var(--gold-hi)" />
          <stop offset="0.45" stopColor="var(--gold-hi)" />
          <stop offset="1" stopColor="var(--gold)" />
        </linearGradient>
        <mask
          id="shield-badge-check-cut"
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="58"
          height="62"
        >
          <rect x="0" y="0" width="58" height="62" fill="#ffffff" />
          <path
            d={CHECK}
            fill="none"
            stroke="#000000"
            strokeWidth={3.4}
            strokeLinecap="butt"
            strokeLinejoin="miter"
            strokeMiterlimit={4}
          />
        </mask>
      </defs>

      <path d={BAND} fillRule="evenodd" fill="url(#shield-badge-band-gold)" />
      <path d={FACE} fill="url(#shield-badge-face-gold)" mask="url(#shield-badge-check-cut)" />
    </svg>
  );
}
