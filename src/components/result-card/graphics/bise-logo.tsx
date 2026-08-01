const SHIELD_OUTER =
  "M12 8 H88 V44 C88 68 68 82 50 90 C32 82 12 68 12 44 Z";
const SHIELD_INNER =
  "M17 13 H83 V44 C83 65 65 77 50 84 C35 77 17 65 17 44 Z";

const NAME_ARC = "M21 34 C21 18 79 18 79 34";

function scriptRun(y: number, x1: number, x2: number, count: number): string {
  let d = "";
  const gap = (x2 - x1) / count;
  for (let i = 0; i < count; i++) {
    const x = x1 + i * gap;
    d += `M${x.toFixed(1)} ${y}q${(gap * 0.32).toFixed(1)} -2.2 ${(gap * 0.64).toFixed(1)} 0`;
  }
  return d;
}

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
      // eslint-disable-next-line @next/next/no-img-element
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

      <g strokeWidth={1.1} opacity={0.95}>
        <path d={scriptRun(41, 28, 72, 7)} />
        <path d={scriptRun(48, 33, 67, 5)} />
      </g>

      <circle cx={50} cy={44} r={4.6} strokeWidth={0.9} opacity={0.9} />

      <g strokeWidth={0.9} opacity={0.9}>
        <path d={WAVES} />
      </g>

      <path d="M30 78 H70" strokeWidth={0.8} opacity={0.7} />
    </svg>
  );
}
