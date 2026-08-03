/**
 * The blue wave in the sheet's bottom-left corner, supplied as artwork rather than
 * drawn in code. Placed as-is: no filter, no tint, no recolouring.
 */

/** Natural size of public/footer.png. */
const NATURAL_WIDTH = 512;
const NATURAL_HEIGHT = 297;

export function FooterWave({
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
      src="/footer.png"
      alt=""
      aria-hidden="true"
      width={width}
      height={height}
      className={className}
      style={{ display: "block", width, height }}
    />
  );
}
