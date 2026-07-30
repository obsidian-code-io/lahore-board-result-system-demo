/**
 * The security rosette watermarked behind the lower half of the card.
 *
 * The reference pattern is string art, not a smooth curve: points spaced evenly on a
 * circle with every chord of step 1..5 drawn, layered at three radii with a small
 * rotation between layers. Step-5 chords never reach the middle, which is what leaves
 * the clear centre hole, and the overlapping layers produce the scalloped petal edge.
 * A small copy of the same figure sits inside the hole.
 */

const CENTRE = 100;
/** Fourteen, counted off the lobes around the reference rosette's rim. */
const POINTS = 14;
const STEP_ANGLE = (2 * Math.PI) / POINTS;

/**
 * Steps 5 and 6 only. Short chords (1..4) would trace rings around the rim and read as
 * a ball of wire. Step 6's envelope sits at 0.223r, which is what opens the clear
 * centre hole; step 5 (0.434r) fills the annulus between rim and hole.
 */
const STEPS = [5, 6];

function ring(radius: number, rotation: number): string {
  const pt = (i: number) => {
    const a = rotation + i * STEP_ANGLE;
    return [CENTRE + radius * Math.cos(a), CENTRE + radius * Math.sin(a)] as const;
  };

  let d = "";
  for (const step of STEPS) {
    for (let i = 0; i < POINTS; i++) {
      const [x1, y1] = pt(i);
      const [x2, y2] = pt(i + step);
      d += `M${x1.toFixed(2)} ${y1.toFixed(2)}L${x2.toFixed(2)} ${y2.toFixed(2)}`;
    }
  }
  return d;
}

/**
 * Concentric rings, all in phase. Any rotation between layers shears the figure into a
 * turbine; keeping them aligned is what bundles the chords into symmetric petals the
 * way the reference does. Density comes from ring count, not from twisting.
 */
const OUTER = [96, 92, 88, 84, 80, 76, 72, 68, 64, 60]
  .map((r) => ring(r, 0))
  .join("");

const CORE = [ring(18, 0), ring(13, 0)].join("");

export function Guilloche({
  className,
  size = 170,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="var(--rule-soft)"
    >
      <path d={OUTER} strokeWidth={0.45} opacity={0.85} />
      <path d={CORE} strokeWidth={0.4} opacity={0.8} />
    </svg>
  );
}
