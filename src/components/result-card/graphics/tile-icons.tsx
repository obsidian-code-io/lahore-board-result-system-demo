/*
 * Glyphs for the six summary tiles.
 *
 * The reference document uses a bold, geometric icon set — chunky ~1.7px strokes and
 * solid navy masses, not hairline outline icons. Every shape is authored on a 24x24
 * grid and painted in `currentColor`, so the tile alone decides the colour.
 *
 * `PAPER` is the sheet white used purely as a knock-out inside the artwork (the way the
 * original knocks the magnifier lens out of the bar chart, or the pencil out of the
 * clipboard border). It is art shading, never a document colour.
 */

import type { SVGProps } from "react";

type IconProps = {
  size?: number;
  className?: string;
};

const DEFAULT_SIZE = 27;

const PAPER = "#fff";

/** Shared attributes: no intrinsic colour, no focus target, crisp at 24-28px. */
function svgProps(
  size: number | undefined,
  className: string | undefined,
): SVGProps<SVGSVGElement> {
  const px = size ?? DEFAULT_SIZE;
  return {
    className,
    width: px,
    height: px,
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": true,
    focusable: "false",
    style: { display: "block", flex: "none" },
  };
}

/** Clipboard of ruled entries with a pencil laid across it. */
export function TotalMarksIcon({ size, className }: IconProps) {
  const pencil = "M12.6 19.6 L14.95 18.85 L21.29 11.45 L19.31 9.76 L12.98 17.16 Z";

  return (
    <svg {...svgProps(size, className)}>
      {/* board */}
      <rect
        x={3.7}
        y={3.5}
        width={14.6}
        height={18.3}
        rx={2.2}
        stroke="currentColor"
        strokeWidth={1.7}
      />
      {/* clip */}
      <rect x={5.9} y={2.4} width={10.2} height={4.1} rx={1.3} fill="currentColor" />
      <circle cx={11} cy={2.15} r={1.05} stroke="currentColor" strokeWidth={1.15} />

      {/* ruled entries — the last rule stops short, where the nib rests */}
      <g fill="currentColor">
        <rect x={6.2} y={9.05} width={1.2} height={1.2} rx={0.28} />
        <rect x={6.2} y={12.05} width={1.2} height={1.2} rx={0.28} />
        <rect x={6.2} y={15.05} width={1.2} height={1.2} rx={0.28} />
        <rect x={6.2} y={18.05} width={1.2} height={1.2} rx={0.28} />
      </g>
      <g stroke="currentColor" strokeWidth={1.1} strokeLinecap="round">
        <path d="M8.7 9.65 H15.9" />
        <path d="M8.7 12.65 H15.9" />
        <path d="M8.7 15.65 H15.9" />
        <path d="M8.7 18.65 H13.3" />
      </g>

      {/* pencil — knocked out of the board edge, then filled */}
      <path d={pencil} stroke={PAPER} strokeWidth={2.4} strokeLinejoin="round" />
      <path d={pencil} fill="currentColor" />
      <path d="M13 17.2 L14.95 18.85" stroke={PAPER} strokeWidth={0.7} />
    </svg>
  );
}

/** Ring broken at the top right, with a heavy tapered check striking through it. */
export function ObtainedMarksIcon({ size, className }: IconProps) {
  return (
    <svg {...svgProps(size, className)}>
      <path
        d="M19.21 10.13 A8.1 8.1 0 1 1 13.7 5.08"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
      <path
        d="M5.91 12.59 L11.91 18.59 L20.28 5.91 L17.52 4.09 L11.09 13.81 L7.89 10.61 Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Award rosette: a 12-toothed starburst over two notched ribbon tails. */
export function GradeIcon({ size, className }: IconProps) {
  const cx = 12;
  const cy = 9.3;
  const outer = 7;
  const inner = 5.4;
  const teeth = 12;

  // Deterministic starburst: alternate outer/inner vertices, first point straight up.
  const star = Array.from({ length: teeth * 2 }, (_, i) => {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI * i) / teeth - Math.PI / 2;
    const x = cx + r * Math.cos(a);
    const y = cy + r * Math.sin(a);
    return `${x.toFixed(2)} ${y.toFixed(2)}`;
  }).join(" L");

  return (
    <svg {...svgProps(size, className)}>
      {/* tails first, so the medallion sits over their tops */}
      <g fill="currentColor">
        <path d="M8.4 13.8 L6.6 22.3 L8.5 20.4 L10.4 22.8 L11.5 15.2 Z" />
        <path d="M15.6 13.8 L17.4 22.3 L15.5 20.4 L13.6 22.8 L12.5 15.2 Z" />
      </g>

      <path d={`M${star} Z`} fill="currentColor" />
      {/* the knocked-out annulus leaves a solid centre disc */}
      <circle cx={cx} cy={cy} r={4.5} stroke={PAPER} strokeWidth={1.1} />
    </svg>
  );
}

/** Three ascending bars with a magnifier over the upper right. */
export function ResultIcon({ size, className }: IconProps) {
  return (
    <svg {...svgProps(size, className)}>
      <g fill="currentColor">
        <rect x={2.2} y={15} width={3} height={5.4} rx={0.3} />
        <rect x={6} y={10.6} width={3.2} height={9.8} rx={0.3} />
        <rect x={9.8} y={4.6} width={4.4} height={15.8} rx={0.3} />
      </g>

      {/* lens knocks the bars out, then the ring, glint and handle draw on top */}
      <circle cx={15.4} cy={10.2} r={5.5} fill={PAPER} />
      <path d="M18.5 13.3 L21.5 16.5" stroke={PAPER} strokeWidth={3.4} strokeLinecap="round" />
      <circle cx={15.4} cy={10.2} r={4.55} stroke="currentColor" strokeWidth={1.7} />
      <path
        d="M12.75 9.15 A3 3 0 0 1 14.9 7.25"
        stroke="currentColor"
        strokeWidth={0.9}
        strokeLinecap="round"
      />
      <path
        d="M18.7 13.5 L21.3 16.3"
        stroke="currentColor"
        strokeWidth={1.9}
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Bold percent sign inside a ring. */
export function PercentageIcon({ size, className }: IconProps) {
  return (
    <svg {...svgProps(size, className)}>
      <circle cx={12} cy={12} r={9} stroke="currentColor" strokeWidth={1.9} />
      <path
        d="M8.4 16.4 L15.6 7.6"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <circle cx={9.1} cy={9.1} r={1.75} stroke="currentColor" strokeWidth={1.8} />
      <circle cx={14.9} cy={14.9} r={1.75} stroke="currentColor" strokeWidth={1.8} />
    </svg>
  );
}

/** Checklist clipboard with a person bust overlapping the lower right. */
export function PassingCriteriaIcon({ size, className }: IconProps) {
  const head = { cx: 16.4, cy: 13.9, r: 3.05 };
  const bust = "M10.7 22.5 C10.7 18.6, 13.2 17.1, 16.4 17.1 C19.6 17.1, 22.1 18.6, 22.1 22.5 Z";

  return (
    <svg {...svgProps(size, className)}>
      {/* board */}
      <rect
        x={2.4}
        y={3.4}
        width={14}
        height={17.6}
        rx={1.8}
        stroke="currentColor"
        strokeWidth={1.6}
      />
      {/* clip */}
      <rect x={5.2} y={2.3} width={8.4} height={3.6} rx={1.1} fill="currentColor" />
      <circle cx={9.4} cy={2.05} r={0.95} stroke="currentColor" strokeWidth={1.1} />

      {/* three ticked entries */}
      <g stroke="currentColor" strokeWidth={1.45} strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.5 9.1 L5.9 10.5 L8 8" />
        <path d="M4.5 12.6 L5.9 14 L8 11.5" />
        <path d="M4.5 16.1 L5.9 17.5 L8 15" />
      </g>
      <g stroke="currentColor" strokeWidth={1.45} strokeLinecap="round">
        <path d="M9.3 9.5 H13.6" />
        <path d="M9.3 13 H13.6" />
        <path d="M9.3 16.5 H13.6" />
      </g>

      {/* bust — knocked out of the board, then filled */}
      <g stroke={PAPER} strokeWidth={2.2} strokeLinejoin="round">
        <circle cx={head.cx} cy={head.cy} r={head.r} />
        <path d={bust} />
      </g>
      <g fill="currentColor">
        <circle cx={head.cx} cy={head.cy} r={head.r} />
        <path d={bust} />
      </g>
    </svg>
  );
}
