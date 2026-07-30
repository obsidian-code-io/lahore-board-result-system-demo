/**
 * Holographic "Pass" security sticker for the left rail.
 *
 * The reference sticker is a true CIRCLE. Fitting the disc edge in
 * `docs/with QR Code.jpg.jpeg` gives centre (114.5, 318.4) r 72.9 reference px,
 * i.e. 107 card px across — hence the default `size`. Everything below is authored
 * in a 120-unit viewBox where the disc is exactly r 60, so the rendered disc
 * diameter equals `size` and nothing overflows.
 *
 * Layers, bottom to top:
 *   1. iridescent film — a diagonal rainbow base plus eight soft hue blobs whose
 *      placement follows the hues sampled around the reference disc (mint/ice at
 *      3 o'clock, rose at 5, peach at 6, mint at 8, pale yellow at 9, rose at 10,
 *      ice at 12, peach at 1), then a specular bloom and an edge vignette
 *   2. a pale-blue crest watermark — shield outline, sunburst, banner, a line of
 *      Urdu-looking script and wavy guilloche fill, all at low opacity
 *   3. a ring of 30 "X" security marks. Measured from the reference by blob
 *      detection: radius 0.882r, spacing exactly 12deg starting at 6deg. Each X is
 *      rotated tangentially, and its two arms differ in length so the rotation reads
 *   4. "Pass" — heavy, slightly italic letterforms drawn as centre-line strokes so a
 *      dark-bronze outline and a stepped extruded copy can be produced from the same
 *      geometry with no seams. Gold gradient face, extrusion offset down-left
 *   5. a thin brushed-metal rim with an inner hairline
 *
 * Server Component: every gradient / clip id is hard-coded, and every derived
 * number is computed once at module scope from closed-form trigonometry.
 */

const VIEW = 120;
const CX = 60;
const CY = 60;
const R = 60;

const RAD = Math.PI / 180;
const round = (n: number) => Number(n.toFixed(3));

/* ------------------------------------------------------------------ *
 * 3 — the ring of X marks
 * ------------------------------------------------------------------ */

const X_COUNT = 30;
const X_RING_R = R * 0.882;
const X_START_DEG = 6;
const X_STEP_DEG = 360 / X_COUNT;

const X_MARKS = Array.from({ length: X_COUNT }, (_, i) => {
  const deg = X_START_DEG + i * X_STEP_DEG;
  const a = deg * RAD;
  return {
    key: `x${deg}`,
    /* +90 puts one arm along the radius, so the mark sits tangentially. */
    transform: `translate(${round(CX + X_RING_R * Math.cos(a))} ${round(
      CY + X_RING_R * Math.sin(a),
    )}) rotate(${round(deg + 90)})`,
  };
});

/* ------------------------------------------------------------------ *
 * 2 — crest watermark
 * ------------------------------------------------------------------ */

const SHIELD_PATH =
  "M60 21C50.5 21 44.2 24.6 40.4 30H26.6L21.2 36.2V62.4C21.2 78.6 35.8 92.6 60 102.4" +
  "C84.2 92.6 98.8 78.6 98.8 62.4V36.2L93.4 30H79.6C75.8 24.6 69.5 21 60 21Z";

/** Sunburst fanning upward from just above the shield's waist. */
const RAY_ORIGIN = { x: 60, y: 53.5 };
const RAY_COUNT = 25;
const RAY_SPREAD = 74; // degrees either side of straight up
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

/** Tick marks inside the banner, the way engraved ribbons are hatched. */
const BANNER_TICKS = Array.from({ length: 21 }, (_, i) => {
  const x = round(27.5 + i * 3.25);
  return { key: `tick${i}`, x };
});

/**
 * Six guilloche waves filling the lower shield. Each is a chain of identical
 * quadratic humps, so the whole line is one compact, fully deterministic `d`.
 */
const WAVES = Array.from({ length: 6 }, (_, i) => {
  const y = 84.4 + i * 2.35;
  const half = 27 - i * 3.4;
  const humps = Math.max(4, Math.round(half / 2.4));
  const step = round((2 * half) / (humps * 2));
  let d = `M${round(60 - half)} ${round(y)}q${step} -1.6 ${round(step * 2)} 0`;
  for (let k = 1; k < humps; k += 1) d += `t${round(step * 2)} 0`;
  return { key: `wave${i}`, d };
});

/* ------------------------------------------------------------------ *
 * 4 — "Pass"
 * ------------------------------------------------------------------ */

/**
 * Centre-line skeletons in a local space: baseline y = 0, cap height 100,
 * x-height 76, stroke weight 21 (the face weight measured off the reference is
 * 0.23 cap). The bends of `s` and the bowl of `a` are spaced so that, once the
 * 21-unit stroke is applied, their apertures and counters stay open.
 * Advances are loose — ~0.17 cap of air between glyphs, as in the reference —
 * and the four glyphs span 0 -> 285.5 in x.
 */
const WORD_STROKES = [
  // P — stem, then bowl
  "M10.5 -89.5V-10.5",
  "M10.5 -89.5H32C46 -89.5 54 -81 54 -70.5C54 -60 46 -51.5 32 -51.5H10.5",
  // a — stem, bowl, arch
  "M129 -65V-11",
  "M129 -30C129 -18 121 -11 110 -11C99 -11 92 -19 92 -30C92 -41 101 -46 114 -48L129 -50",
  "M94 -50C96 -61 104 -65 114 -65C125 -65 129 -60 129 -54",
  // s
  "M202 -51C199 -60 193 -65 183 -65C173 -65 166 -60 166 -52C166 -45 171 -41 183 -38" +
    "C195 -35 202 -32 202 -25C202 -17 195 -11 184 -11C174 -11 168 -16 166 -24",
  // s
  "M275 -51C272 -60 266 -65 256 -65C246 -65 239 -60 239 -52C239 -45 244 -41 256 -38" +
    "C268 -35 275 -32 275 -25C275 -17 268 -11 257 -11C247 -11 241 -16 239 -24",
];

/** 285.5 local units -> 104 view units (0.867 of the disc), cap height 36.4. */
const WORD_SCALE = 0.364;
const WORD_BASELINE = 79.8;
const WORD_TRANSFORM =
  `translate(${CX} ${WORD_BASELINE}) rotate(-3.8) translate(-53.5 0) ` +
  `scale(${WORD_SCALE}) skewX(-6)`;

const FACE_WEIGHT = 21;
const OUTLINE_WEIGHT = 24;

/** Extrusion steps, in view units, running down-left exactly as in the reference. */
const EXTRUDE_STEPS = [3, 2.4, 1.8, 1.2, 0.6].map((t) => ({
  key: `ex${t}`,
  transform: `translate(${round(-t)} ${round(t * 1.07)})`,
}));

/* ------------------------------------------------------------------ */

export function PassHologram({
  size = 107,
  className,
}: {
  size?: number;
  className?: string;
}) {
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
        {/* Base interference film: rose -> peach -> pale yellow -> mint -> ice -> lilac */}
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

        {/* Hue blobs. Each fades to fully transparent so they layer like real foil. */}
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

        {/* Specular bloom, up and left of centre */}
        <radialGradient id="bise-holo-sheen" cx="0.34" cy="0.27" r="0.56">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.4" />
          <stop offset="0.55" stopColor="#FFFFFF" stopOpacity="0.1" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>

        {/* Edge vignette so the film curves away at the rim */}
        <radialGradient id="bise-holo-vignette" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0.74" stopColor="#6B7FA3" stopOpacity="0" />
          <stop offset="0.93" stopColor="#6B7FA3" stopOpacity="0.1" />
          <stop offset="1" stopColor="#4E608B" stopOpacity="0.26" />
        </radialGradient>

        {/* Brushed metal rim */}
        <linearGradient id="bise-holo-rim" x1="0.08" y1="0" x2="0.92" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.2" stopColor="#C2C7D6" />
          <stop offset="0.4" stopColor="#8B92A6" />
          <stop offset="0.56" stopColor="#EFF2F8" />
          <stop offset="0.74" stopColor="#98A0B4" />
          <stop offset="0.9" stopColor="#DCE1EB" />
          <stop offset="1" stopColor="#A3AABC" />
        </linearGradient>

        {/*
         * Gold face. userSpaceOnUse in the word's local space so all seven strokes
         * share one ramp: ivory highlight on the cap line falling to --gold-lo at
         * the baseline, which is how the reference letters read.
         */}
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

        <clipPath id="bise-holo-clip">
          <circle cx={CX} cy={CY} r={R} />
        </clipPath>
      </defs>

      <g clipPath="url(#bise-holo-clip)">
        {/* 1 — iridescent film */}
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

        {/* 2 — crest watermark */}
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

          {/* banner */}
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

          {/* Urdu-looking script line under the banner */}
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

          {/* wavy guilloche fill */}
          <g fill="none" stroke="#5C9BC6" strokeWidth="0.5">
            {WAVES.map((w) => (
              <path key={w.key} d={w.d} />
            ))}
          </g>
        </g>

        {/* 3 — X security ring */}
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

        {/* 4 — "Pass" */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* extruded block: outlined back face, then the stepped side wall */}
          <g transform="translate(-3.3 3.5)">
            <g transform={WORD_TRANSFORM}>
              <g stroke="#4A3818" strokeWidth={OUTLINE_WEIGHT}>
                {WORD_STROKES.map((d) => (
                  <path key={`back-${d}`} d={d} />
                ))}
              </g>
            </g>
          </g>
          {EXTRUDE_STEPS.map((s) => (
            <g key={s.key} transform={s.transform}>
              <g transform={WORD_TRANSFORM}>
                <g stroke="#95784A" strokeWidth={FACE_WEIGHT}>
                  {WORD_STROKES.map((d) => (
                    <path key={`${s.key}-${d}`} d={d} />
                  ))}
                </g>
              </g>
            </g>
          ))}

          {/* front face: dark-bronze outline behind, gold face on top */}
          <g transform={WORD_TRANSFORM}>
            <g stroke="#4A3818" strokeWidth={OUTLINE_WEIGHT}>
              {WORD_STROKES.map((d) => (
                <path key={`edge-${d}`} d={d} />
              ))}
            </g>
            <g stroke="url(#bise-holo-gold)" strokeWidth={FACE_WEIGHT}>
              {WORD_STROKES.map((d) => (
                <path key={`face-${d}`} d={d} />
              ))}
            </g>
          </g>
        </g>

        <circle cx={CX} cy={CY} r={R} fill="url(#bise-holo-vignette)" />
      </g>

      {/* 5 — metallic rim + inner hairline */}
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
