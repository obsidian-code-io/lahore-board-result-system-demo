/**
 * The board crest at the top of the left rail: fine white line art on the navy panel.
 *
 * This is a stand-in for the real emblem — pass `src` to swap in the official asset and
 * the SVG is bypassed entirely. Drawn as a shield (flat top, flared shoulders, sides
 * falling to a rounded point) carrying a curved board name, a script band, a central
 * medallion and a set of wavy base lines, matching the reference's silhouette and
 * visual weight at 92x90.
 */

const SHIELD_OUTER =
  "M12 8 H88 V44 C88 68 68 82 50 90 C32 82 12 68 12 44 Z";
const SHIELD_INNER =
  "M17 13 H83 V44 C83 65 65 77 50 84 C35 77 17 65 17 44 Z";

/** Arc the board name follows, tucked just inside the shoulders. */
const NAME_ARC = "M21 34 C21 18 79 18 79 34";

/** Short horizontal ticks that read as a line of script without being fake language. */
function scriptRun(y: number, x1: number, x2: number, count: number): string {
  let d = "";
  const gap = (x2 - x1) / count;
  for (let i = 0; i < count; i++) {
    const x = x1 + i * gap;
    d += `M${x.toFixed(1)} ${y}q${(gap * 0.32).toFixed(1)} -2.2 ${(gap * 0.64).toFixed(1)} 0`;
  }
  return d;
}

/** The wavy water lines filling the lower third of the crest. */
function waves(y: number, amp: number): string {
  return `M22 ${y}q7 -${amp} 14 0t14 0t14 0t14 0`;
}

const WAVES = [58, 63, 68, 73].map((y, i) => waves(y, i % 2 ? 1.8 : 2.4)).join("");

export function BiseLogo({
  src,
  width = 92,
  height = 90,
  className,
}: {
  src?: string;
  width?: number;
  height?: number;
  className?: string;
}) {
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- swap point for the real board asset; the card is a fixed-size print sheet, not a responsive image.
      <img
        src={src}
        alt=""
        className={className}
        style={{ display: "block", width, height, objectFit: "contain" }}
      />
    );
  }

  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 100 98"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="#fff"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <path id="bise-crest-name-arc" d={NAME_ARC} />
      </defs>

      <path d={SHIELD_OUTER} strokeWidth={1.6} />
      <path d={SHIELD_INNER} strokeWidth={0.8} opacity={0.85} />

      {/* board name curving under the shoulders */}
      <text
        fill="#fff"
        stroke="none"
        fontSize={4.2}
        fontWeight={700}
        letterSpacing="0.04em"
      >
        <textPath href="#bise-crest-name-arc" startOffset="50%" textAnchor="middle">
          BOARD OF INTERMEDIATE &amp; SECONDARY EDUCATION
        </textPath>
      </text>

      {/* script band across the upper middle */}
      <g strokeWidth={1.1} opacity={0.95}>
        <path d={scriptRun(41, 28, 72, 7)} />
        <path d={scriptRun(48, 33, 67, 5)} />
      </g>

      {/* central medallion */}
      <circle cx={50} cy={44} r={4.6} strokeWidth={0.9} opacity={0.9} />

      {/* wavy base */}
      <g strokeWidth={0.9} opacity={0.9}>
        <path d={WAVES} />
      </g>

      {/* small banner across the point */}
      <path d="M30 78 H70" strokeWidth={0.8} opacity={0.7} />
    </svg>
  );
}
