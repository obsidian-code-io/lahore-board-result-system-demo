/**
 * Code 128-B barcode, encoded and drawn from scratch — no runtime dependency.
 *
 * A Code 128 symbol is a run of 11-module characters: START B, one character per
 * payload byte, a modulo-103 checksum character, then the 13-module STOP. Every
 * character is six alternating element widths (bar, space, bar, space, bar, space)
 * in the range 1..4 that sum to 11, with an even number of modules in the bars.
 * Walking those widths left to right and inking every even-indexed element is the
 * entire renderer — the SVG below is a direct transcription of the module stream,
 * so the strip is a genuinely scannable symbol, not a decorative approximation.
 */

/**
 * The 107 Code 128 symbol characters as element widths; array index = symbol value.
 * Values 0..102 are data, 103..105 are START A/B/C, 106 is STOP (7 elements, 13 modules).
 *
 * Verified against the standard: all 107 entries are unique; the 106 non-STOP entries
 * are exactly the structurally valid 11-module even-parity words minus the two the
 * standard reserves ("211133" and "233111", the latter being the STOP prefix).
 */
const CODE128_PATTERNS = [
  "212222", "222122", "222221", "121223", "121322", "131222", "122213", "122312",
  "132212", "221213", "221312", "231212", "112232", "122132", "122231", "113222",
  "123122", "123221", "223211", "221132", "221231", "213212", "223112", "312131",
  "311222", "321122", "321221", "312212", "322112", "322211", "212123", "212321",
  "232121", "111323", "131123", "131321", "112313", "132113", "132311", "211313",
  "231113", "231311", "112133", "112331", "132131", "113123", "113321", "133121",
  "313121", "211331", "231131", "213113", "213311", "213131", "311123", "311321",
  "331121", "312113", "312311", "332111", "314111", "221411", "431111", "111224",
  "111422", "121124", "121421", "141122", "141221", "112214", "112412", "122114",
  "122411", "142112", "142211", "241211", "221114", "413111", "241112", "134111",
  "111242", "121142", "121241", "114212", "124112", "124211", "411212", "421112",
  "421211", "212141", "214121", "412121", "111143", "111341", "131141", "114113",
  "114311", "411113", "411311", "113141", "114131", "311141", "411131", "211412",
  "211214", "211232", "2331112",
];

const START_B = 104;
const STOP = 106;
const CHECKSUM_MODULUS = 103;

/** Code B is the printable-ASCII set: 32..126 maps onto symbol values 0..94. */
const CODE_B_MIN = 32;
const CODE_B_MAX = 126;

/**
 * Anything outside Code B is rendered as "?" rather than throwing. A result card must
 * still print if a record carries a stray byte; a visibly wrong digit beats a blank page.
 */
const SUBSTITUTE = "?".charCodeAt(0) - CODE_B_MIN;

/**
 * The standard's minimum quiet zone is 10 modules on each side. Scanners need it, and
 * at this density it reads as the thin white margin the reference strip has.
 */
const QUIET_ZONE_MODULES = 10;

type Bar = { x: number; width: number };

/**
 * Pure module maths: payload string -> inked bars measured in modules.
 * `totalModules` is the full symbol width including both quiet zones, and becomes the
 * SVG viewBox width so the caller's `width`/`height` scale it without any px rounding.
 */
function encodeCode128B(value: string): { bars: Bar[]; totalModules: number } {
  const data = Array.from(value, (character) => {
    const code = character.charCodeAt(0);
    return code >= CODE_B_MIN && code <= CODE_B_MAX ? code - CODE_B_MIN : SUBSTITUTE;
  });

  // Weighted checksum: START B plus each value times its 1-based position.
  const checksum =
    data.reduce((sum, symbol, index) => sum + symbol * (index + 1), START_B) %
    CHECKSUM_MODULUS;

  const symbols = [START_B, ...data, checksum, STOP];

  const bars: Bar[] = [];
  let x = QUIET_ZONE_MODULES;

  for (const symbol of symbols) {
    const pattern = CODE128_PATTERNS[symbol];
    for (let element = 0; element < pattern.length; element += 1) {
      const width = Number(pattern[element]);
      // Every character starts with a bar, so even elements are ink and odd are paper.
      if (element % 2 === 0) bars.push({ x, width });
      x += width;
    }
  }

  return { bars, totalModules: x + QUIET_ZONE_MODULES };
}

export function Barcode({
  value,
  width,
  height,
  className,
}: {
  value: string;
  width: number;
  height: number;
  className?: string;
}) {
  const { bars, totalModules } = encodeCode128B(value);

  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox={`0 0 ${totalModules} 100`}
      // The reference strip is stretched to fill its box; module widths stay proportional
      // horizontally and the bar height is whatever the caller asks for.
      preserveAspectRatio="none"
      shapeRendering="crispEdges"
      role="img"
      aria-label={value ? `Barcode: ${value}` : "Barcode"}
      style={{ display: "block" }}
    >
      <rect x={0} y={0} width={totalModules} height={100} fill="#ffffff" />
      {bars.map((bar) => (
        <rect key={bar.x} x={bar.x} y={0} width={bar.width} height={100} fill="#000000" />
      ))}
    </svg>
  );
}
