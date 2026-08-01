const VIEW = 120;
const CX = 60;
const CY = 60;
const R = 60;

const RAD = Math.PI / 180;
const round = (n: number) => Number(n.toFixed(3));

const X_COUNT = 30;
const X_RING_R = R * 0.882;
const X_START_DEG = 6;
const X_STEP_DEG = 360 / X_COUNT;

const X_MARKS = Array.from({ length: X_COUNT }, (_, i) => {
  const deg = X_START_DEG + i * X_STEP_DEG;
  const a = deg * RAD;
  return {
    key: `x${deg}`,
    transform: `translate(${round(CX + X_RING_R * Math.cos(a))} ${round(
      CY + X_RING_R * Math.sin(a),
    )}) rotate(${round(deg + 90)})`,
  };
});

const SHIELD_PATH =
  "M60 21C50.5 21 44.2 24.6 40.4 30H26.6L21.2 36.2V62.4C21.2 78.6 35.8 92.6 60 102.4" +
  "C84.2 92.6 98.8 78.6 98.8 62.4V36.2L93.4 30H79.6C75.8 24.6 69.5 21 60 21Z";

const RAY_ORIGIN = { x: 60, y: 53.5 };
const RAY_COUNT = 25;
const RAY_SPREAD = 74;
const RAYS = Array.from({ length: RAY_COUNT }, (_, i) => {
  const deg = -90 - RAY_SPREAD + (2 * RAY_SPREAD * i) / (RAY_COUNT - 1);
  const a = deg * RAD;
  const cos = Math.cos(a);
  const sin = Math.sin(a);
  return {
    key: `ray${i}`,
    x1: round(RAY_ORIGIN.x + 9.5 * cos),
    y1: round(RAY_ORIGIN.y + 9.5 * sin),
    x2: round(RAY_ORIGIN.x + 29 * cos),
    y2: round(RAY_ORIGIN.y + 29 * sin),
  };
});

const BANNER_TICKS = Array.from({ length: 21 }, (_, i) => {
  const x = round(27.5 + i * 3.25);
  return { key: `tick${i}`, x };
});

const WAVES = Array.from({ length: 6 }, (_, i) => {
  const y = 84.4 + i * 2.35;
  const half = 27 - i * 3.4;
  const humps = Math.max(4, Math.round(half / 2.4));
  const step = round((2 * half) / (humps * 2));
  let d = `M${round(60 - half)} ${round(y)}q${step} -1.6 ${round(step * 2)} 0`;
  for (let k = 1; k < humps; k += 1) d += `t${round(step * 2)} 0`;
  return { key: `wave${i}`, d };
});

const LETTER_A = [
  "M129 -65V-11",
  "M129 -30C129 -18 121 -11 110 -11C99 -11 92 -19 92 -30C92 -41 101 -46 114 -48L129 -50",
  "M94 -50C96 -61 104 -65 114 -65C125 -65 129 -60 129 -54",
];

const PASS_STROKES = [
  "M10.5 -89.5V-10.5",
  "M10.5 -89.5H32C46 -89.5 54 -81 54 -70.5C54 -60 46 -51.5 32 -51.5H10.5",
  ...LETTER_A,
  "M202 -51C199 -60 193 -65 183 -65C173 -65 166 -60 166 -52C166 -45 171 -41 183 -38" +
    "C195 -35 202 -32 202 -25C202 -17 195 -11 184 -11C174 -11 168 -16 166 -24",
  "M275 -51C272 -60 266 -65 256 -65C246 -65 239 -60 239 -52C239 -45 244 -41 256 -38" +
    "C268 -35 275 -32 275 -25C275 -17 268 -11 257 -11C247 -11 241 -16 239 -24",
];

const FAIL_STROKES = [
  "M10.5 -89.5V-10.5",
  "M10.5 -89.5H52",
  "M10.5 -48H40",
  ...LETTER_A,
  "M166 -65V-11",
  "M166 -92.5V-91.5",
  "M205 -89.5V-11",
];

const WORD_SCALE = 0.364;
const WORD_BASELINE = 79.8;

/**
 * Half the word's inked width, scaled, so either word sits centred on the disc.
 * "Pass" runs 0..285.5 in glyph space, "Fail" 0..215.5.
 */
const WORD_CENTRE = { PASS: 53.5, FAIL: 40.8 } as const;

const wordTransform = (result: "PASS" | "FAIL") =>
  `translate(${CX} ${WORD_BASELINE}) rotate(-3.8) translate(${-WORD_CENTRE[result]} 0) ` +
  `scale(${WORD_SCALE}) skewX(-6)`;

const FACE_WEIGHT = 21;
const OUTLINE_WEIGHT = 24;

const EXTRUDE_STEPS = [3, 2.4, 1.8, 1.2, 0.6].map((t) => ({
  key: `ex${t}`,
  transform: `translate(${round(-t)} ${round(t * 1.07)})`,
}));

export function PassHologram({
  size = 107,
  className,
  result = "PASS",
}: {
  size?: number;
  className?: string;
  result?: "PASS" | "FAIL";
}) {
  const strokes = result === "PASS" ? PASS_STROKES : FAIL_STROKES;
  const WORD_TRANSFORM = wordTransform(result);
  const pass = result === "PASS";
  const faceFill = pass ? "url(#bise-holo-gold)" : "url(#bise-holo-steel)";
  const SHADOW_INK = pass ? "#4A3818" : "#2A3145";
  const EXTRUDE_INK = pass ? "#95784A" : "#6E778D";

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox={`0 0 ${VIEW} ${VIEW}`}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      style={{ display: "block" }}
    >
      <defs>
        <linearGradient
          id="bise-holo-film"
          x1="0.06"
          y1="0.9"
          x2="0.94"
          y2="0.1"
        >
          <stop offset="0" stopColor="#F3C3CD" />
          <stop offset="0.18" stopColor="#FBE3C6" />
          <stop offset="0.36" stopColor="#FCF7D2" />
          <stop offset="0.54" stopColor="#CDE5DA" />
          <stop offset="0.72" stopColor="#BEDCF0" />
          <stop offset="0.88" stopColor="#D4D0E7" />
          <stop offset="1" stopColor="#F2C0CB" />
        </linearGradient>

        <radialGradient id="bise-holo-rose" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#F4B4C1" stopOpacity="1" />
          <stop offset="0.5" stopColor="#F4B4C1" stopOpacity="0.72" />
          <stop offset="1" stopColor="#F4B4C1" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="bise-holo-peach" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FCE0B7" stopOpacity="1" />
          <stop offset="0.5" stopColor="#FCE0B7" stopOpacity="0.72" />
          <stop offset="1" stopColor="#FCE0B7" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="bise-holo-lemon" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FDF8C6" stopOpacity="1" />
          <stop offset="0.5" stopColor="#FDF8C6" stopOpacity="0.74" />
          <stop offset="1" stopColor="#FDF8C6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="bise-holo-mint" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#BCE4CE" stopOpacity="1" />
          <stop offset="0.5" stopColor="#BCE4CE" stopOpacity="0.7" />
          <stop offset="1" stopColor="#BCE4CE" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="bise-holo-ice" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#A9D6F2" stopOpacity="1" />
          <stop offset="0.5" stopColor="#A9D6F2" stopOpacity="0.7" />
          <stop offset="1" stopColor="#A9D6F2" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="bise-holo-lilac" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#CCC5EA" stopOpacity="0.95" />
          <stop offset="0.5" stopColor="#CCC5EA" stopOpacity="0.62" />
          <stop offset="1" stopColor="#CCC5EA" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="bise-holo-sheen" cx="0.34" cy="0.27" r="0.56">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.4" />
          <stop offset="0.55" stopColor="#FFFFFF" stopOpacity="0.1" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="bise-holo-vignette" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0.74" stopColor="#6B7FA3" stopOpacity="0" />
          <stop offset="0.93" stopColor="#6B7FA3" stopOpacity="0.1" />
          <stop offset="1" stopColor="#4E608B" stopOpacity="0.26" />
        </radialGradient>

        <linearGradient id="bise-holo-rim" x1="0.08" y1="0" x2="0.92" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.2" stopColor="#C2C7D6" />
          <stop offset="0.4" stopColor="#8B92A6" />
          <stop offset="0.56" stopColor="#EFF2F8" />
          <stop offset="0.74" stopColor="#98A0B4" />
          <stop offset="0.9" stopColor="#DCE1EB" />
          <stop offset="1" stopColor="#A3AABC" />
        </linearGradient>

        <linearGradient
          id="bise-holo-gold"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="-100"
          x2="0"
          y2="4"
        >
          <stop offset="0" stopColor="#FFFDF3" />
          <stop offset="0.44" stopColor="#F6EFD8" />
          <stop offset="0.72" stopColor="var(--gold-hi)" />
          <stop offset="0.91" stopColor="var(--gold)" />
          <stop offset="1" stopColor="var(--gold-lo)" />
        </linearGradient>

        <linearGradient
          id="bise-holo-steel"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="-100"
          x2="0"
          y2="4"
        >
          <stop offset="0" stopColor="#FBFCFE" />
          <stop offset="0.44" stopColor="#DFE4EC" />
          <stop offset="0.72" stopColor="#A9B2C4" />
          <stop offset="0.91" stopColor="#79839A" />
          <stop offset="1" stopColor="#4E576C" />
        </linearGradient>

        <clipPath id="bise-holo-clip">
          <circle cx={CX} cy={CY} r={R} />
        </clipPath>
      </defs>

      <g clipPath="url(#bise-holo-clip)">
        <circle cx={CX} cy={CY} r={R} fill="url(#bise-holo-film)" />
        <circle cx="95.7" cy="69.6" r="40" fill="url(#bise-holo-ice)" />
        <circle cx="75.6" cy="93.5" r="38" fill="url(#bise-holo-rose)" />
        <circle cx="56.8" cy="96.9" r="34" fill="url(#bise-holo-peach)" />
        <circle cx="38.8" cy="90.3" r="34" fill="url(#bise-holo-mint)" />
        <circle cx="23.6" cy="66.4" r="38" fill="url(#bise-holo-lemon)" />
        <circle cx="28" cy="41.5" r="36" fill="url(#bise-holo-rose)" />
        <circle cx="53.6" cy="23.5" r="36" fill="url(#bise-holo-ice)" />
        <circle cx="81.2" cy="29.7" r="34" fill="url(#bise-holo-peach)" />
        <circle cx="99" cy="46" r="28" fill="url(#bise-holo-lilac)" />
        <circle cx={CX} cy={CY} r={R} fill="url(#bise-holo-sheen)" />

        <g opacity="0.6">
          <path
            d={SHIELD_PATH}
            fill="#E8F2F8"
            fillOpacity="0.28"
            stroke="#3E8DBE"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
          <g stroke="#67A6CD" strokeWidth="0.5" strokeLinecap="round">
            {RAYS.map((r) => (
              <line key={r.key} x1={r.x1} y1={r.y1} x2={r.x2} y2={r.y2} />
            ))}
          </g>
          <circle
            cx={RAY_ORIGIN.x}
            cy={RAY_ORIGIN.y}
            r="4.2"
            fill="#DCEAF4"
            stroke="#2F79AE"
            strokeWidth="0.7"
          />
          <path
            d="M57.6 52.4c0.9-1.6 3.9-1.6 4.8 0"
            fill="none"
            stroke="#2F79AE"
            strokeWidth="0.7"
            strokeLinecap="round"
          />

          <path
            d="M25.6 70.6C41 68 79 68 94.4 70.6L93.4 77.4C78.4 74.9 41.6 74.9 26.6 77.4Z"
            fill="#2E6FA8"
            fillOpacity="0.4"
            stroke="#2A6FA8"
            strokeWidth="0.7"
            strokeLinejoin="round"
          />
          <g stroke="#F2F7FB" strokeWidth="0.7" opacity="0.8">
            {BANNER_TICKS.map((t) => (
              <line key={t.key} x1={t.x} y1="71.6" x2={t.x} y2="76.2" />
            ))}
          </g>

          <g
            fill="none"
            stroke="#255F97"
            strokeWidth="0.85"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M36.5 82.6c1.6 1.5 3.3 1.5 4.6-0.2M42.8 79.6c0.5 2.6 1.6 3.3 3.2 3M47.6 82.5c1.8 1.4 3.6 1.2 4.7-0.5M54.4 79.3c-0.2 2.6 0.8 3.6 2.6 3.4M58.9 82.7c1.7 1.3 3.7 0.9 4.6-0.8M65.9 79.5c0 2.7 1 3.5 2.9 3.2M71 82.6c1.8 1.2 3.6 0.8 4.4-0.9M78 79.4c0.2 2.6 1.2 3.4 3 3M82.6 82.4c1.5 1.3 3.1 1 4-0.6" />
            <path d="M38 84.9h9M52 84.7h8.6M67.6 84.5h8.4" strokeWidth="0.55" />
          </g>

          <g fill="none" stroke="#5C9BC6" strokeWidth="0.5">
            {WAVES.map((w) => (
              <path key={w.key} d={w.d} />
            ))}
          </g>
        </g>

        <g
          stroke="#3A2A33"
          strokeWidth="1.15"
          strokeLinecap="round"
          opacity="0.88"
        >
          {X_MARKS.map((m) => (
            <g key={m.key} transform={m.transform}>
              <line x1="-3" y1="-2.4" x2="3" y2="2.4" />
              <line x1="-2.2" y1="2.8" x2="2.2" y2="-2.8" />
            </g>
          ))}
        </g>

        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <g transform="translate(-3.3 3.5)">
            <g transform={WORD_TRANSFORM}>
              <g stroke={SHADOW_INK} strokeWidth={OUTLINE_WEIGHT}>
                {strokes.map((d) => (
                  <path key={`back-${d}`} d={d} />
                ))}
              </g>
            </g>
          </g>
          {EXTRUDE_STEPS.map((s) => (
            <g key={s.key} transform={s.transform}>
              <g transform={WORD_TRANSFORM}>
                <g stroke={EXTRUDE_INK} strokeWidth={FACE_WEIGHT}>
                  {strokes.map((d) => (
                    <path key={`${s.key}-${d}`} d={d} />
                  ))}
                </g>
              </g>
            </g>
          ))}

          <g transform={WORD_TRANSFORM}>
            <g stroke={SHADOW_INK} strokeWidth={OUTLINE_WEIGHT}>
              {strokes.map((d) => (
                <path key={`edge-${d}`} d={d} />
              ))}
            </g>
            <g stroke={faceFill} strokeWidth={FACE_WEIGHT}>
              {strokes.map((d) => (
                <path key={`face-${d}`} d={d} />
              ))}
            </g>
          </g>
        </g>

        <circle cx={CX} cy={CY} r={R} fill="url(#bise-holo-vignette)" />
      </g>

      <circle
        cx={CX}
        cy={CY}
        r={R - 0.6}
        fill="none"
        stroke="url(#bise-holo-rim)"
        strokeWidth="1.2"
      />
      <circle
        cx={CX}
        cy={CY}
        r={R - 2.6}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="0.6"
        opacity="0.4"
      />
    </svg>
  );
}
