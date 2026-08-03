/**
 * The guilloche rosette, supplied as artwork rather than drawn in code.
 *
 * The asset is 242x237 (not square) with its own alpha — max 156, so it already reads
 * as a soft watermark and needs no extra fading. It is placed as-is: no filter, no
 * tint, no recolouring.
 */

/** Natural size of public/shape final.png. */
const NATURAL_WIDTH = 242;
const NATURAL_HEIGHT = 237;

export function Rosette({
  width,
  className,
}: {
  /** Rendered width; height follows the artwork's own aspect ratio. */
  width: number;
  className?: string;
}) {
  const height = Math.round((width * NATURAL_HEIGHT) / NATURAL_WIDTH);

  return (
    // eslint-disable-next-line @next/next/no-img-element -- fixed-size print artwork, not a responsive image
    <img
      // The filename contains a space, which must be encoded to survive as a URL.
      src="/shape%20final.png"
      alt=""
      aria-hidden="true"
      width={width}
      height={height}
      className={className}
      style={{ display: "block", width, height }}
    />
  );
}
