const CENTRE = 100;
const POINTS = 14;
const STEP_ANGLE = (2 * Math.PI) / POINTS;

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

const OUTER = [96, 92, 88, 84, 80, 76, 72, 68, 64, 60]
  .map((r) => ring(r, 0))
  .join("");

const MIDDLE = [54, 48, 42, 36, 30]
  .map((r) => ring(r, STEP_ANGLE / 2))
  .join("");

const CORE = [ring(18, 0), ring(13, 0)].join("");

export function Guilloche({
  size,
  outerStroke = "var(--rule-soft)",
  middleStroke,
  coreStroke = "var(--rule-soft)",
}: {
  size: number;
  outerStroke?: string;
  middleStroke?: string;
  coreStroke?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      fill="none"
    >
      <path d={OUTER} stroke={outerStroke} strokeWidth={0.45} opacity={0.85} />
      {middleStroke ? (
        <path d={MIDDLE} stroke={middleStroke} strokeWidth={0.4} opacity={0.8} />
      ) : null}
      <path d={CORE} stroke={coreStroke} strokeWidth={0.4} opacity={0.8} />
    </svg>
  );
}
